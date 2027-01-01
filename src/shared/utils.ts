/** Day as "YYYY-MM-DD", offset 1 = one day later */
export function isoDay(offset = 0, base = new Date()): string {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Due day without time */
export function dueDay(due?: string | null): string | null {
  if (!due) return null;
  return due.includes("T") ? isoDay(0, new Date(due)) : due;
}

export function errorText(e: unknown): string {
  return e && typeof e === "object" && "message" in e ? String(e.message) : String(e);
}
