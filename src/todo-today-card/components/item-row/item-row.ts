import { el, isoDay } from "../../../shared/utils";
import type { ItemActions, ListedItem } from "../../types";
import { dueButtons } from "../due-buttons/due-buttons";

/** One item: checkbox, text and due buttons */
export function itemRow(item: ListedItem, showListName: boolean, actions: ItemActions): HTMLElement {
  const { canUpdate, canSetDue } = item.list;
  const check = el("input", { type: "checkbox", title: "Erledigt", disabled: !canUpdate });
  check.onchange = () => actions.complete(item);

  const text = el("div", { className: "text" }, el("div", { textContent: item.summary }), details(item, showListName));
  const row = el("div", { className: "row" }, check, text);
  if (canUpdate && canSetDue) row.append(dueButtons(item.day, (day) => actions.setDue(item, day)));
  return row;
}

/** Second line: list and due date */
function details({ list, day }: ListedItem, showListName: boolean): HTMLElement {
  const line = el("div", { className: "details" });
  if (showListName) line.append(list.name, day ? " · " : "");
  if (day) {
    const late = day < isoDay();
    const label = dayLabel(day);
    line.append(el("span", { className: late ? "late" : "", textContent: late ? `überfällig (${label})` : label }));
  }
  return line;
}

function dayLabel(day: string): string {
  if (day === isoDay()) return "heute";
  if (day === isoDay(1)) return "morgen";
  return new Date(`${day}T00:00`).toLocaleDateString("de", { weekday: "short", day: "numeric", month: "numeric" });
}
