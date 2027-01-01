import { el } from "../../../shared/utils";
import type { ItemActions, ListedItem, TodoList } from "../../types";
import { itemRow } from "../item-row/item-row";

/** All items in one list */
export function itemList(items: ListedItem[], actions: ItemActions): HTMLElement {
  if (!items.length) return emptyMessage();
  return el("div", {}, ...items.map((item) => itemRow(item, true, actions)));
}

/** Items grouped by to-do list, empty lists are left out */
export function groupedItemList(lists: TodoList[], items: ListedItem[], actions: ItemActions): HTMLElement {
  if (!items.length) return emptyMessage();
  const groups = lists.flatMap((list) => {
    const rows = items.filter((item) => item.list.id === list.id).map((item) => itemRow(item, false, actions));
    return rows.length ? [el("section", {}, el("h3", { textContent: list.name }), ...rows)] : [];
  });
  return el("div", {}, ...groups);
}

function emptyMessage(): HTMLElement {
  return el("div", { className: "empty", textContent: "Nichts offen 🎉" });
}
