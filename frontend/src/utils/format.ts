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

/** 2460 → "41 min" */
export function formatTotalLength(totalSeconds: number): string {
  return `${Math.round(totalSeconds / 60)} min`;
}
