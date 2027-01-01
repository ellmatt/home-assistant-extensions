import { registerCard, type DashboardCard, type HomeAssistant } from "../shared/home-assistant";
import { el, isoDay } from "../shared/utils";
import { AddItemForm } from "./components/add-item-form/add-item-form";
import { groupedItemList, itemList } from "./components/item-list/item-list";
import { styles } from "./styles";
import { TodoStore } from "./todo-store";
import type { CardConfig, ItemActions, View } from "./types";

const VIEWS: Record<View, string> = { today: "Heute", tomorrow: "Morgen", all: "Alle" };

/** Connects Home Assistant, the data (TodoStore) and the components. */
class TodoTodayCard extends HTMLElement implements DashboardCard<CardConfig> {
  private config?: CardConfig;
  private view: View = "all";
  private ha?: HomeAssistant;
  private day = isoDay();
  private timer?: number;

  private store = new TodoStore(
    () => this.render(),
    (text) => this.showError(text),
  );
  private actions: ItemActions = {
    complete: (item) => void this.store.complete(item),
    setDue: (item, day) => void this.store.setDue(item, day),
  };

  private titleEl = el("h2");
  private listEl = el("div");
  private form = new AddItemForm((listId, text) => this.store.add(listId, text, this.newItemDay()));
  private errorEl = el("div", { className: "error", hidden: true });

  constructor() {
    super();
    const card = document.createElement("ha-card");
    card.append(el("div", { className: "wrap" }, this.titleEl, this.listEl, this.form.element, this.errorEl));
    this.attachShadow({ mode: "open" }).append(el("style", { textContent: styles }), card);
  }

  // --- Called by Home Assistant ---

  static getStubConfig(): Partial<CardConfig> {
    return { view: "all" };
  }

  getCardSize(): number {
    return 6;
  }

  setConfig(config: CardConfig): void {
    if (config.entities && !Array.isArray(config.entities)) throw new Error("entities muss eine Liste sein");
    if (config.view && !Object.hasOwn(VIEWS, config.view)) throw new Error("view muss today, tomorrow oder all sein");
    this.config = config;
    this.view = config.view ?? "all";
    this.sync();
    this.render();
  }

  set hass(hass: HomeAssistant) {
    this.ha = hass;
    this.sync();
  }

  // --- Called by the browser when the card is shown or removed ---

  connectedCallback(): void {
    this.sync();
    this.day = isoDay();
    // Refresh after midnight
    this.timer = window.setInterval(() => {
      if (this.day === isoDay()) return;
      this.day = isoDay();
      this.render();
    }, 60_000);
  }

  disconnectedCallback(): void {
    window.clearInterval(this.timer);
    this.store.stop();
  }

  // --- Internal ---

  private sync(): void {
    if (this.ha && this.config && this.isConnected) this.store.sync(this.ha, this.config.entities);
  }

  private render(): void {
    const items = this.store
      .openItems()
      .filter((item) => this.inView(item.day))
      .sort((a, b) => (a.day ?? "9999").localeCompare(b.day ?? "9999"));

    this.titleEl.textContent = `${this.config?.title || VIEWS[this.view]} (${items.length})`;
    this.listEl.replaceChildren(
      this.view === "all"
        ? groupedItemList(this.store.lists, items, this.actions)
        : itemList(items, this.actions),
    );
    // Today and tomorrow need a list that can store a due date
    this.form.setLists(this.store.lists.filter((list) => list.canCreate && (this.view === "all" || list.canSetDue)));
  }

  private inView(day: string | null): boolean {
    if (this.view === "all") return true;
    if (!day) return false;
    return this.view === "today" ? day <= isoDay() : day === isoDay(1);
  }

  /** New items get the date of the view they are added in */
  private newItemDay(): string | null {
    if (this.view === "all") return null;
    return this.view === "today" ? isoDay() : isoDay(1);
  }

  private showError(text: string): void {
    this.errorEl.textContent = text;
    this.errorEl.hidden = !text;
  }
}

registerCard("todo-today-card", TodoTodayCard, {
  name: "Todo Today",
  description: "Alle To-do-Listen zusammen, mit Heute/Morgen-Knöpfen",
});
