/**
 * Date and time formatting (en-AU). Dates are ISO "YYYY-MM-DD" strings and
 * are formatted in UTC so they never shift a day across time zones.
 */

const monthYear = new Intl.DateTimeFormat("en-AU", { month: "short", year: "numeric", timeZone: "UTC" });
const monthYearLong = new Intl.DateTimeFormat("en-AU", { month: "long", year: "numeric", timeZone: "UTC" });
const longDate = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const weekdayDate = new Intl.DateTimeFormat("en-AU", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function toDate(iso: string): Date | null {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** "2031-12-01" → "Dec 2031" */
export function formatMonthYear(iso?: string): string | undefined {
  const d = iso ? toDate(iso) : null;
  return d ? monthYear.format(d) : undefined;
}

/** "2026-12-01" → "December 2026" (for prose). */
export function formatMonthYearLong(iso: string): string {
  const d = toDate(iso);
  return d ? monthYearLong.format(d) : iso;
}

/** "2027-03-31" → "31 March 2027" */
export function formatLongDate(iso: string): string {
  const d = toDate(iso);
  return d ? longDate.format(d) : iso;
}

/** "2027-01-26" → "Tue 26 Jan" */
export function formatWeekdayDate(iso: string): string {
  const d = toDate(iso);
  return d ? weekdayDate.format(d) : iso;
}

/** "19:00" → "7:00 pm", "00:30" → "12:30 am", "24:00" → "midnight" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  if (h === 24 || (h === 0 && m === 0)) return "midnight";
  if (h === 12 && m === 0) return "midday";
  const suffix = h < 12 ? "am" : "pm";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Every 30 minutes from 00:00 to 23:30, for time selects. */
export const halfHourTimes: string[] = Array.from({ length: 48 }, (_, i) => {
  const h = Math.floor(i / 2);
  const m = i % 2 === 0 ? "00" : "30";
  return `${String(h).padStart(2, "0")}:${m}`;
});

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** 2 → "two" (en-AU style for small numbers in prose); larger numbers stay as digits. */
export function numberWord(n: number): string {
  return Number.isInteger(n) && n >= 0 && n < words.length ? words[n] : String(n);
}
