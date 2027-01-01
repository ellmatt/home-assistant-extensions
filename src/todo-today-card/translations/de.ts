import type { Texts } from "./en";

export const de: Texts = {
  views: { today: "Heute", tomorrow: "Morgen", all: "Alle" },
  empty: "Nichts offen 🎉",
  error: "Fehler",

  newItem: "Neue Aufgabe",
  list: "Liste",
  complete: "Erledigt",

  dueToday: "Heute fällig",
  dueTomorrow: "Morgen fällig",
  otherDate: "Anderes Datum",
  removeDate: "Datum entfernen",

  today: "heute",
  tomorrow: "morgen",
  overdue: (day) => `überfällig (${day})`,
};
