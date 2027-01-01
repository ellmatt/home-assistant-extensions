import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { getTranslation } from "../../translations";
import type { TodoList } from "../../types";
import css from "./add-item-form.css?inline";

/** Input for a new item, with a select for the list */
@customElement("todo-today-add-item-form")
export class AddItemForm extends LitElement {
  static styles = unsafeCSS(css);

  @property({ attribute: false }) translation = getTranslation();
  @property({ attribute: false }) lists: TodoList[] = [];
  /** Returns true when the item was saved */
  @property({ attribute: false }) onAdd?: (listId: string, text: string) => Promise<boolean>;

  @state() private selectedId = "";
  @query("input") private input!: HTMLInputElement;

  render() {
    if (!this.lists.length) return nothing;
    const listId = this.listId();
    const { texts } = this.translation;
    return html`
      <form @submit=${this.submit}>
        <input type="text" placeholder=${texts.newItem} />
        <select title=${texts.list} @change=${this.selectList}>
          ${this.lists.map(({ id, name }) => html`<option .value=${id} .selected=${id === listId}>${name}</option>`)}
        </select>
        <button type="submit">+</button>
      </form>
    `;
  }

  /** The selected list, or the first one when it is no longer available */
  private listId(): string {
    return this.lists.some(({ id }) => id === this.selectedId) ? this.selectedId : this.lists[0].id;
  }

  private selectList(e: Event): void {
    this.selectedId = (e.target as HTMLSelectElement).value;
  }

  private async submit(e: Event): Promise<void> {
    e.preventDefault();
    const { input } = this;
    const text = input.value.trim();
    if (text && (await this.onAdd?.(this.listId(), text))) input.value = "";
  }
}
