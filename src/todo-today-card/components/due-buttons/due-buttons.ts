import { el, haIcon, isoDay } from "../../../shared/utils";

type SetDue = (day: string | null) => void;

/** Buttons for today, tomorrow and any other date */
export function dueButtons(current: string | null, setDue: SetDue): HTMLElement {
  return el(
    "div",
    { className: "due-buttons" },
    dayButton("mdi:white-balance-sunny", "Heute fällig", isoDay(), current, setDue),
    dayButton("mdi:arrow-right", "Morgen fällig", isoDay(1), current, setDue),
    dateButton(current, setDue),
  );
}

/** Sets the day, or removes it when it is already set */
function dayButton(icon: string, title: string, day: string, current: string | null, setDue: SetDue): HTMLElement {
  const on = current === day;
  const button = el(
    "button",
    { type: "button", className: className(on), title: on ? "Datum entfernen" : title },
    haIcon(icon),
  );
  button.onclick = () => setDue(on ? null : day);
  return button;
}

/** Calendar icon with an invisible date input on top */
function dateButton(current: string | null, setDue: SetDue): HTMLElement {
  const input = el("input", { type: "date", value: current ?? "", title: "Anderes Datum" });
  input.onclick = () => {
    try {
      input.showPicker();
    } catch {
      // The browser opens the picker itself
    }
  };
  input.onchange = () => setDue(input.value || null);

  const on = current !== null && current !== isoDay() && current !== isoDay(1);
  return el("div", { className: className(on) }, haIcon("mdi:calendar"), input);
}

function className(on: boolean): string {
  return on ? "due-button on" : "due-button";
}
