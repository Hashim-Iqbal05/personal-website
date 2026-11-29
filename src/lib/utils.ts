/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Formats an ISO-style date string ("2025-04", "2024-08-31", "2024") for display
 * without touching the Date object, so output is identical on server and client.
 */
export function formatDate(value: string, opts: { short?: boolean } = {}) {
  const [y, m, d] = value.split("-");
  if (!m) return y;
  const month = MONTHS[Number(m) - 1] ?? "";
  const monthLabel = opts.short ? month.slice(0, 3) : month;
  if (!d) return `${monthLabel} ${y}`;
  return `${Number(d)} ${monthLabel} ${y}`;
}

/**
 * Formats a month range: ("2024-05", "2024-06") → "May – June 2024";
 * across years → "Dec 2024 – Jan 2025".
 */
export function formatMonthRange(start: string, end: string) {
  const [sy] = start.split("-");
  const [ey] = end.split("-");
  if (sy === ey) return `${formatDate(start).split(" ")[0]} – ${formatDate(end)}`;
  return `${formatDate(start, { short: true })} – ${formatDate(end, { short: true })}`;
}

/** Two-digit index label: 1 → "01". */
export function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** True for absolute links that should open in a new tab. */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
