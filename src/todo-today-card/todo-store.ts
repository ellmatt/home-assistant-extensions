import type { EntityState, HomeAssistant } from "../shared/home-assistant";
import { dueDay, errorText } from "../shared/utils";
import type { CardConfig, ListedItem, TodoItem, TodoList } from "./types";

/** TodoListEntityFeature in Home Assistant */
const Feature = { create: 1, update: 4, dueDate: 16 } as const;

/** Loads the to-do lists from Home Assistant, keeps them up to date and saves changes. */
export class TodoStore {
  lists: TodoList[] = [];

  private ha?: HomeAssistant;
  private items: Record<string, TodoItem[]> = {};
  private subscriptions: Record<string, Promise<(() => void) | void>> = {};
  private syncKey: string | null = null;

  constructor(
    private onChange: () => void,
    /** Called with an empty text when the last error is resolved */
    private onError: (text: string) => void,
  ) {}

  /** Subscribes to the lists. Does nothing unless lists, names or availability changed. */
  sync(ha: HomeAssistant, entities?: CardConfig["entities"]): void {
    this.ha = ha;
    const wanted = entities ?? Object.keys(ha.states).filter((id) => id.startsWith("todo.")).sort();
    const lists = wanted
      .map((e) => (typeof e === "string" ? e : e.entity))
      .filter((id) => ha.states[id] && ha.states[id].state !== "unavailable")
      .map((id) => toList(id, ha.states[id]));

    const key = JSON.stringify(lists);
    if (key === this.syncKey) return;
    this.syncKey = key;
    this.lists = lists;

    for (const id of Object.keys(this.subscriptions)) {
      if (!lists.some((list) => list.id === id)) this.unsubscribe(id);
    }
    for (const { id } of lists) {
      if (!(id in this.subscriptions)) this.subscribe(ha, id);
    }
    this.onChange();
  }

  stop(): void {
    Object.keys(this.subscriptions).forEach((id) => this.unsubscribe(id));
    this.syncKey = null;
  }

  openItems(): ListedItem[] {
    return this.lists.flatMap((list) =>
      (this.items[list.id] ?? [])
        .filter((item) => item.status === "needs_action")
        .map((item) => ({ ...item, list, day: dueDay(item.due) })),
    );
  }

  /** The actions return true when Home Assistant saved the change. */
  add(listId: string, text: string, day: string | null): Promise<boolean> {
    return this.call("add_item", listId, day ? { item: text, due_date: day } : { item: text });
  }

  complete(item: ListedItem): Promise<boolean> {
    return this.call("update_item", item.list.id, { item: item.uid, status: "completed" });
  }

  setDue(item: ListedItem, day: string | null): Promise<boolean> {
    return this.call("update_item", item.list.id, { item: item.uid, due_date: day });
  }

  private subscribe(ha: HomeAssistant, id: string): void {
    this.subscriptions[id] = ha.connection
      .subscribeMessage<{ items?: TodoItem[] }>(
        (message) => {
          this.items[id] = message.items ?? [];
          this.onChange();
        },
        { type: "todo/item/subscribe", entity_id: id },
      )
      .catch((e: unknown) => this.onError(`${id}: ${errorText(e)}`));
  }

  private unsubscribe(id: string): void {
    this.subscriptions[id].then((stop) => stop?.()).catch(() => {});
    delete this.subscriptions[id];
    delete this.items[id];
  }

  private async call(service: string, listId: string, data: Record<string, unknown>): Promise<boolean> {
    if (!this.ha) return false;
    try {
      this.onError("");
      await this.ha.callService("todo", service, data, { entity_id: listId });
      return true;
    } catch (e) {
      this.onError(`Fehler: ${errorText(e)}`);
      this.onChange(); // resets a ticked checkbox
      return false;
    }
  }
}

function toList(id: string, { attributes }: EntityState): TodoList {
  const features = attributes.supported_features ?? 0;
  return {
    id,
    name: attributes.friendly_name ?? id,
    canCreate: (features & Feature.create) !== 0,
    canUpdate: (features & Feature.update) !== 0,
    canSetDue: (features & Feature.dueDate) !== 0,
  };
}
