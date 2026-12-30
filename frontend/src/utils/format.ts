// Display formatting helpers. Keep raw data as numbers (cents, seconds) and
// only turn it into strings at the edge, when rendering.

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** 2999 → "$29.99" */
export function formatPrice(cents: number): string {
  return usd.format(cents / 100);
}

/** 252 → "4:12" */
export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

const monthDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const dayOnly = new Intl.DateTimeFormat("en-US", { day: "numeric" });

const fullDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

/** → "Dec 17, 2026", in the phone's time zone */
export function formatDate(date: Date): string {
  return fullDate.format(date);
}

/** Dec 22 + Dec 24 → "Dec 22–24", Dec 31 + Jan 2 → "Dec 31–Jan 2" */
export function formatDateRange(from: Date, to: Date): string {
  const sameMonth = from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear();
  return `${monthDay.format(from)}–${(sameMonth ? dayOnly : monthDay).format(to)}`;
}

/** 2460 → "41 min" */
export function formatTotalLength(totalSeconds: number): string {
  return `${Math.round(totalSeconds / 60)} min`;
}
