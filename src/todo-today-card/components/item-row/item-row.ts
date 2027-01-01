import { LitElement, html, nothing, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import { isoDay } from "../../../shared/utils";
import { getTranslation, type Translation } from "../../translations";
import type { ItemActions, ListedItem } from "../../types";
import "../due-buttons/due-buttons";
import css from "./item-row.css?inline";

/** One item: checkbox, text and due buttons */
@customElement("todo-today-item-row")
export class ItemRow extends LitElement {
  static styles = unsafeCSS(css);

  @property({ attribute: false }) translation = getTranslation();
  @property({ attribute: false }) item!: ListedItem;
  @property({ attribute: false }) actions?: ItemActions;
  @property({ type: Boolean }) showListName = false;

  render() {
    const { item } = this;
    const { canUpdate, canSetDue } = item.list;
    return html`
      <input
        type="checkbox"
        title=${this.translation.texts.complete}
        .checked=${live(false)}
        ?disabled=${!canUpdate}
        @change=${() => this.actions?.complete(item)}
      />
      <div class="text">
        <div>${item.summary}</div>
        <div class="details">${this.details()}</div>
      </div>
      ${canUpdate && canSetDue
        ? html`
            <todo-today-due-buttons
              .translation=${this.translation}
              .day=${item.day}
              .onSelect=${(day: string | null) => this.actions?.setDue(item, day)}
            ></todo-today-due-buttons>
          `
        : nothing}
    `;
  }

  /** Second line: list and due date */
  private details() {
    const { list, day } = this.item;
    const listName = this.showListName ? list.name : nothing;
    if (!day) return listName;

    const separator = this.showListName ? " · " : nothing;
    const label = dayLabel(day, this.translation);
    return day < isoDay()
      ? html`${listName}${separator}<span class="late">${this.translation.texts.overdue(label)}</span>`
      : html`${listName}${separator}${label}`;
  }
}

function dayLabel(day: string, { language, texts }: Translation): string {
  if (day === isoDay()) return texts.today;
  if (day === isoDay(1)) return texts.tomorrow;
  return new Date(`${day}T00:00`).toLocaleDateString(language, { weekday: "short", day: "numeric", month: "numeric" });
}
