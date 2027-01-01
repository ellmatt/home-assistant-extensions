import { el } from "../../../shared/utils";
import type { TodoList } from "../../types";

/** Input for a new item, with a select for the list. Keeps the typed text while the card refreshes. */
export class AddItemForm {
  private input = el("input", { type: "text", placeholder: "Neue Aufgabe" });
  private select = el("select", { title: "Liste" });
  readonly element = el(
    "form",
    { className: "add-item" },
    this.input,
    this.select,
    el("button", { type: "submit", textContent: "+" }),
  );

  /** onAdd returns true when the item was saved */
  constructor(private onAdd: (listId: string, text: string) => Promise<boolean>) {
    this.element.addEventListener("submit", (e) => {
      e.preventDefault();
      void this.submit();
    });
  }

  /** Hidden when there is no list to add to */
  setLists(lists: TodoList[]): void {
    const selected = this.select.value;
    this.select.replaceChildren(...lists.map(({ id, name }) => el("option", { value: id, textContent: name })));
    if (lists.some(({ id }) => id === selected)) this.select.value = selected;
    this.element.hidden = !lists.length;
  }

  private async submit(): Promise<void> {
    const text = this.input.value.trim();
    const listId = this.select.value;
    if (!text || !listId) return;
    if (await this.onAdd(listId, text)) this.input.value = "";
  }
}
