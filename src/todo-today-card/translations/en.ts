export const en = {
  views: { today: "Today", tomorrow: "Tomorrow", all: "All" },
  empty: "Nothing to do 🎉",
  error: "Error",

  newItem: "New item",
  list: "List",
  complete: "Complete",

  dueToday: "Due today",
  dueTomorrow: "Due tomorrow",
  otherDate: "Other date",
  removeDate: "Remove date",

  today: "today",
  tomorrow: "tomorrow",
  overdue: (day: string) => `overdue (${day})`,
};

/** Every language needs the same texts as English */
export type Texts = typeof en;
