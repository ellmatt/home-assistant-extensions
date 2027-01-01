import { LitElement, html, nothing, unsafeCSS } from "lit";
import { state } from "lit/decorators.js";
import { registerCard, type DashboardCard, type HomeAssistant } from "../shared/home-assistant";
import { isoDay } from "../shared/utils";
import "./components/add-item-form/add-item-form";
import "./components/item-list/item-list";
import { TodoStore } from "./todo-store";
import css from "./todo-today-card.css?inline";
import { getTranslation } from "./translations";
import type { CardConfig, ItemActions, ListedItem, View } from "./types";

const VIEWS: View[] = ["today", "tomorrow", "all"];

/** Connects Home Assistant, the data (TodoStore) and the components. */
class TodoTodayCard extends LitElement implements DashboardCard<CardConfig> {
  static styles = unsafeCSS(css);

  @state() private config?: CardConfig;
  @state() private translation = getTranslation();
  @state() private error = "";
  /** Current day, a change after midnight renders the card again */
  @state() private today = isoDay();

  private ha?: HomeAssistant;
  private timer?: number;

  private store = new TodoStore(
    () => this.requestUpdate(),
    (text) => (this.error = text),
  );
  private actions: ItemActions = {
    complete: (item) => void this.store.complete(item),
    setDue: (item, day) => void this.store.setDue(item, day),
  };

  // --- Called by Home Assistant ---

  static getStubConfig(): Partial<CardConfig> {
    return { view: "all" };
  }

  getCardSize(): number {
    return 6;
  }

  setConfig(config: CardConfig): void {
    if (config.entities && !Array.isArray(config.entities)) throw new Error("entities must be a list");
    if (config.view && !VIEWS.includes(config.view)) throw new Error("view must be today, tomorrow or all");
    this.config = config;
    this.sync();
  }

  set hass(hass: HomeAssistant) {
    if (hass.language !== this.ha?.language) this.translation = getTranslation(hass.language);
    this.ha = hass;
    this.sync();
  }

  // --- Called by the browser when the card is shown or removed ---

  connectedCallback(): void {
    super.connectedCallback();
    this.sync();
    this.today = isoDay();
    this.timer = window.setInterval(() => (this.today = isoDay()), 60_000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this.timer);
    this.store.stop();
  }

  // --- Called by Lit when something changed ---

  render() {
    if (!this.config) return nothing;
    const items = this.visibleItems();
    const { texts } = this.translation;
    return html`
      <ha-card>
        <div class="content">
          <h2>${this.config.title || texts.views[this.view]} (${items.length})</h2>
          <todo-today-item-list
            .translation=${this.translation}
            .items=${items}
            .lists=${this.store.lists}
            .actions=${this.actions}
            .grouped=${this.view === "all"}
          ></todo-today-item-list>
          <todo-today-add-item-form
            .translation=${this.translation}
            .lists=${this.listsForNewItems()}
            .onAdd=${this.addItem}
          ></todo-today-add-item-form>
          ${this.error ? html`<div class="error">${texts.error}: ${this.error}</div>` : nothing}
        </div>
      </ha-card>
    `;
  }

  // --- Internal ---

  private get view(): View {
    return this.config?.view ?? "all";
  }

  private sync(): void {
    if (this.ha && this.config && this.isConnected) this.store.sync(this.ha, this.config.entities);
  }

  private visibleItems(): ListedItem[] {
    return this.store
      .openItems()
      .filter((item) => this.inView(item.day))
      .sort((a, b) => (a.day ?? "9999").localeCompare(b.day ?? "9999"));
  }

  private inView(day: string | null): boolean {
    if (this.view === "all") return true;
    if (!day) return false;
    return this.view === "today" ? day <= this.today : day === isoDay(1);
  }

  /** Today and tomorrow need a list that can store a due date */
  private listsForNewItems() {
    return this.store.lists.filter((list) => list.canCreate && (this.view === "all" || list.canSetDue));
  }

  private addItem = (listId: string, text: string): Promise<boolean> =>
    this.store.add(listId, text, this.newItemDay());

  /** New items get the date of the view they are added in */
  private newItemDay(): string | null {
    if (this.view === "all") return null;
    return this.view === "today" ? isoDay() : isoDay(1);
  }
}

registerCard("todo-today-card", TodoTodayCard, {
  name: "Todo Today",
  description: "All to-do lists together, with buttons for today and tomorrow",
});
