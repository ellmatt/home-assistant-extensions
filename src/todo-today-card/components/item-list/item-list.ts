import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { getTranslation } from "../../translations";
import type { ItemActions, ListedItem, TodoList } from "../../types";
import "../item-row/item-row";
import css from "./item-list.css?inline";

/** All items, either in one list or grouped by to-do list */
@customElement("todo-today-item-list")
export class ItemList extends LitElement {
  static styles = unsafeCSS(css);

  @property({ attribute: false }) translation = getTranslation();
  @property({ attribute: false }) items: ListedItem[] = [];
  @property({ attribute: false }) lists: TodoList[] = [];
  @property({ attribute: false }) actions?: ItemActions;
  @property({ type: Boolean }) grouped = false;

  render() {
    if (!this.items.length) return html`<div class="empty">${this.translation.texts.empty}</div>`;
    return this.grouped ? this.lists.map((list) => this.group(list)) : this.rows(this.items);
  }

  /** Empty lists are left out */
  private group(list: TodoList) {
    const items = this.items.filter((item) => item.list.id === list.id);
    return items.length ? html`<section><h3>${list.name}</h3>${this.rows(items)}</section>` : nothing;
  }

  private rows(items: ListedItem[]) {
    return repeat(
      items,
      (item) => `${item.list.id}/${item.uid}`,
      (item) => html`
        <todo-today-item-row
          .translation=${this.translation}
          .item=${item}
          .actions=${this.actions}
          .showListName=${!this.grouped}
        ></todo-today-item-row>
      `,
    );
  }
}
