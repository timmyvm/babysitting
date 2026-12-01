/**
 * Victorian school calendar: the single source for term and holiday dates on
 * the site (/services/school-holidays, the 2027 planner guide, llms.txt).
 *
 * Source: vic.gov.au "School term dates and holidays in Victoria" (government
 * schools), checked on `checkedOn`. Holidays are DERIVED from the term dates
 * so the two can never drift.
 *
 * TODO(launch): re-check every September and add the next year's terms.
 */
import { pricing, type PublicHoliday } from "@/data/pricing";

export interface SchoolTerm {
  year: number;
  term: 1 | 2 | 3 | 4;
  /** First day of term (ISO). */
  start: string;
  /** First day for students, when it differs from `start` (Term 1). */
  studentsStart?: string;
  /** Last day of term (ISO). */
  end: string;
}

export interface SchoolBreak {
  id: string;
  name: string;
  /** First day of the break (ISO), the day after term ends. */
  from: string;
  /** Last day of the break (ISO), the day before students return. */
  to: string;
  /** End date not yet confirmed. */
  tbc?: boolean;
}

export const schoolCalendar = {
  checkedOn: "2026-12-01",
  sourceUrl: "https://www.vic.gov.au/school-term-dates-and-holidays-victoria",
  sourceLabel: "vic.gov.au",
  note: "Dates are for Victorian government schools. Catholic and independent schools may differ, so check with your school.",
  /** The calendar year the planner focuses on. */
  focusYear: 2027,
  /** Last day of the previous year's Term 4, so the summer break can be derived. */
  previousTermEnd: "2026-12-18",
  terms: [
    { year: 2027, term: 1, start: "2027-01-27", studentsStart: "2027-01-28", end: "2027-03-25" },
    { year: 2027, term: 2, start: "2027-04-12", end: "2027-06-25" },
    { year: 2027, term: 3, start: "2027-07-12", end: "2027-09-17" },
    { year: 2027, term: 4, start: "2027-10-04", end: "2027-12-17" },
  ] satisfies SchoolTerm[],
  // TODO(launch): confirm 2028 Term 1 on vic.gov.au and drop `tbc`.
  nextYearStudentsStart: { date: "2028-01-28", tbc: true },
} as const;

/* -------------------------------------------------------------------------- */
/* Date helpers (UTC, ISO strings, so nothing shifts across time zones)        */
/* -------------------------------------------------------------------------- */

function toUtc(iso: string): Date {
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`);
}

function toIso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function shiftDays(iso: string, days: number): string {
  const d = toUtc(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return toIso(d);
}

function eachDay(from: string, to: string): string[] {
  const days: string[] = [];
  for (let d = from; d <= to; d = shiftDays(d, 1)) days.push(d);
  return days;
}

function isWeekday(iso: string): boolean {
  const day = toUtc(iso).getUTCDay();
  return day !== 0 && day !== 6;
}

/* -------------------------------------------------------------------------- */
/* Derived holidays                                                            */
/* -------------------------------------------------------------------------- */

const seasonFor = (term: number) =>
  term === 4 ? "Summer" : term === 1 ? "Autumn" : term === 2 ? "Winter" : "Spring";

/** The breaks around and between the focus year's terms. */
export const schoolBreaks: SchoolBreak[] = (() => {
  const { terms, previousTermEnd, nextYearStudentsStart } = schoolCalendar;
  const ends = [previousTermEnd, ...terms.map((t) => t.end)];
  const returns: { date: string; tbc?: boolean }[] = [
    ...terms.map((t: SchoolTerm) => ({ date: t.studentsStart ?? t.start })),
    nextYearStudentsStart,
  ];
  return ends.map((end, i) => {
    const season = seasonFor(i === 0 ? 4 : terms[i - 1].term);
    const fromYear = Number(end.slice(0, 4));
    const label = season === "Summer" ? `${fromYear}–${String(fromYear + 1).slice(2)}` : String(fromYear);
    return {
      id: `${season.toLowerCase()}-${fromYear}`,
      name: `${season} holidays ${label}`,
      from: shiftDays(end, 1),
      to: shiftDays(returns[i].date, -1),
      ...(returns[i].tbc ? { tbc: true } : {}),
    };
  });
})();

export interface BreakStats {
  weekdays: number;
  publicHolidays: PublicHoliday[];
  /** Weekdays that aren't public holidays: the days most working parents need covered. */
  workingDays: number;
}

/** Weekdays and (weekday) public holidays inside a break, from the pricing config. */
export function breakStats(b: SchoolBreak): BreakStats {
  const weekdays = eachDay(b.from, b.to).filter(isWeekday);
  const holidays = pricing.publicHolidays.filter(
    (h) => h.date >= b.from && h.date <= b.to && isWeekday(h.date),
  ) as PublicHoliday[];
  return { weekdays: weekdays.length, publicHolidays: holidays, workingDays: weekdays.length - holidays.length };
}

/** Breaks that touch the focus year (for the 2027 tables). */
export const focusYearBreaks = schoolBreaks.filter(
  (b) => b.from.startsWith(String(schoolCalendar.focusYear)) || b.to.startsWith(String(schoolCalendar.focusYear)),
);

export const focusYearTerms: readonly SchoolTerm[] = schoolCalendar.terms;

/** Weekdays between two dates (inclusive) that aren't public holidays in the pricing config. */
export function workingDaysBetween(from: string, to: string): number {
  const holidays = new Set(pricing.publicHolidays.map((h) => h.date));
  return eachDay(from, to).filter((d) => isWeekday(d) && !holidays.has(d)).length;
}

export interface PlannerDay {
  date: string;
  /** false: a school day (outside the break). */
  inBreak: boolean;
  publicHoliday?: PublicHoliday;
}

/** Monday-to-Friday rows covering a break, for the printable planner. */
export function weeksOfBreak(b: SchoolBreak): PlannerDay[][] {
  const start = toUtc(b.from);
  const monday = shiftDays(b.from, -((start.getUTCDay() + 6) % 7));
  const weeks: PlannerDay[][] = [];
  for (let wk = monday; wk <= b.to; wk = shiftDays(wk, 7)) {
    const days = [0, 1, 2, 3, 4].map((i) => {
      const date = shiftDays(wk, i);
      const holiday = pricing.publicHolidays.find((h) => h.date === date) as PublicHoliday | undefined;
      return { date, inBreak: date >= b.from && date <= b.to, ...(holiday ? { publicHoliday: holiday } : {}) };
    });
    if (days.some((d) => d.inBreak)) weeks.push(days);
  }
  return weeks;
}
