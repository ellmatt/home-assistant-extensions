import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import { isoDay } from "../../../shared/utils";
import { getTranslation } from "../../translations";
import css from "./due-buttons.css?inline";

/** Buttons for today, tomorrow and any other date */
@customElement("todo-today-due-buttons")
export class DueButtons extends LitElement {
  static styles = unsafeCSS(css);

  @property({ attribute: false }) translation = getTranslation();
  /** Current due day */
  @property({ attribute: false }) day: string | null = null;
  /** Called with null when the date is removed */
  @property({ attribute: false }) onSelect?: (day: string | null) => void;

  render() {
    const { texts } = this.translation;
    const otherDay = this.day !== null && this.day !== isoDay() && this.day !== isoDay(1);
    return html`
      ${this.dayButton("mdi:white-balance-sunny", texts.dueToday, isoDay())}
      ${this.dayButton("mdi:arrow-right", texts.dueTomorrow, isoDay(1))}
      <div class=${buttonClass(otherDay)}>
        <ha-icon icon="mdi:calendar"></ha-icon>
        <input
          type="date"
          title=${texts.otherDate}
          .value=${live(this.day ?? "")}
          @click=${this.openPicker}
          @change=${this.selectDate}
        />
      </div>
    `;
  }

  /** Sets the day, or removes it when it is already set */
  private dayButton(icon: string, title: string, day: string) {
    const on = this.day === day;
    return html`
      <button
        type="button"
        class=${buttonClass(on)}
        title=${on ? this.translation.texts.removeDate : title}
        @click=${() => this.onSelect?.(on ? null : day)}
      >
        <ha-icon icon=${icon}></ha-icon>
      </button>
    `;
  }

  private openPicker(e: Event): void {
    try {
      (e.target as HTMLInputElement).showPicker();
    } catch {
      // The browser opens the picker itself
    }
  }

  private selectDate(e: Event): void {
    this.onSelect?.((e.target as HTMLInputElement).value || null);
  }
}

function buttonClass(on: boolean): string {
  return on ? "due-button on" : "due-button";
}
