/** Item as delivered by Home Assistant */
export interface TodoItem {
  uid: string;
  summary: string;
  status: "needs_action" | "completed";
  /** "2027-01-31", or with time "2027-01-31T18:00:00+01:00" */
  due?: string | null;
}

/** A to-do list and what it supports */
export interface TodoList {
  id: string;
  name: string;
  canCreate: boolean;
  canUpdate: boolean;
  canSetDue: boolean;
}

/** Item with its list and its due day without time */
export interface ListedItem extends TodoItem {
  list: TodoList;
  day: string | null;
}

/** What the user can do with an item */
export interface ItemActions {
  complete(item: ListedItem): void;
  setDue(item: ListedItem, day: string | null): void;
}

export type View = "today" | "tomorrow" | "all";

/** Settings from the dashboard */
export interface CardConfig {
  type?: string;
  view?: View;
  title?: string;
  entities?: (string | { entity: string })[];
}
