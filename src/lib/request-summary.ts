/**
 * Plain-text summaries of a request, shared by the email to Melody, the
 * parent's acknowledgement and the "send by email instead" fallback. Pure,
 * so it runs in the browser and on the server. Never includes children's
 * names (the form doesn't collect them).
 */
import { aud } from "@/data/pricing";
import type { Estimate } from "@/lib/estimate";
import { planOptions } from "@/lib/booking-options";
import { formatWeekdayDate } from "@/lib/format";
import { getService } from "@/site.config";

export interface SummaryInput {
  request_type: string;
  service?: string | null;
  plan?: string | null;
  preferred_date?: string | null;
  start_time?: string | null;
  hours?: number | null;
  trip_start?: string | null;
  trip_end?: string | null;
  children_ages?: { years: number; months: number }[];
  suburb?: string | null;
  parent_name?: string | null;
  phone?: string | null;
  offer?: string | null;
  notes?: string | null;
}

const typeTag: Record<string, string> = {
  booking: "Booking",
  meet_and_greet: "Meet-and-greet",
  membership: "Plan",
  waitlist: "Waitlist",
};

/** "19:00" → "7pm", "18:30" → "6:30pm" */
export function shortTime(hhmm?: string | null): string {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  if (!Number.isFinite(h)) return "";
  const suffix = h < 12 || h === 24 ? "am" : "pm";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""}${suffix}`;
}

/** [{years: 4}, {years: 1, months: 6}] → "4y, 18m" */
export function agesLabel(ages: { years: number; months: number }[] = []): string {
  return ages.map((a) => (a.years < 2 ? `${a.years * 12 + (a.months ?? 0)}m` : `${a.years}y`)).join(", ");
}

export function serviceLabel(input: SummaryInput): string {
  const plan = input.plan ? planOptions.find((p) => p.value === input.plan)?.label : undefined;
  const service = input.service && input.service !== "not_sure" ? getService(input.service)?.name : undefined;
  if (input.request_type === "waitlist") return "Overnight or live-in care";
  if (input.request_type === "meet_and_greet") return `Meet-and-greet${service ? ` (${service})` : ""}`;
  return plan && service ? `${service}: ${plan}` : (plan ?? service ?? "Babysitting");
}

/** "Sat 19 Dec 7pm, 4h" or "trip Sat 2 Jan to Sat 16 Jan" */
export function whenLabel(input: SummaryInput): string {
  if (input.trip_start) {
    return `trip ${formatWeekdayDate(input.trip_start)}${input.trip_end ? ` to ${formatWeekdayDate(input.trip_end)}` : ""}`;
  }
  if (!input.preferred_date) return "";
  const parts = [formatWeekdayDate(input.preferred_date)];
  if (input.start_time) parts.push(shortTime(input.start_time));
  return `${parts.join(" ")}${input.hours ? `, ${input.hours}h` : ""}`;
}

/** "[Booking · FOUNDING] Date night Sat 19 Dec 7pm, 4h, 2 kids (4y, 6y), Brunswick, est $160" */
export function subjectLine(input: SummaryInput, estimate?: Estimate | null): string {
  const tag = [typeTag[input.request_type] ?? "Request", input.offer === "founding" ? "FOUNDING" : null]
    .filter(Boolean)
    .join(" · ");
  const kids = input.children_ages?.length ?? 0;
  const parts = [
    `${serviceLabel(input)}${whenLabel(input) ? ` ${whenLabel(input)}` : ""}`,
    kids ? `${kids} ${kids === 1 ? "kid" : "kids"} (${agesLabel(input.children_ages)})` : "",
    input.suburb ?? "",
    estimate ? `est ${aud(estimate.total)}${estimate.per ? ` ${estimate.per}` : ""}` : "",
  ].filter(Boolean);
  return `[${tag}] ${parts.join(", ")}`.slice(0, 180);
}

/** A short, retype-nothing summary for email or text. */
export function plainSummary(input: SummaryInput, estimate?: Estimate | null): string {
  const lines = [
    `What: ${serviceLabel(input)}`,
    whenLabel(input) ? `When: ${whenLabel(input)}` : "",
    input.children_ages?.length ? `Children's ages: ${agesLabel(input.children_ages)}` : "",
    input.suburb ? `Suburb: ${input.suburb}` : "",
    estimate ? `Estimate: ${estimate.summary}` : "",
    input.offer === "founding" ? "Founding Families offer: yes, if places remain" : "",
    input.parent_name ? `Name: ${input.parent_name}` : "",
    input.phone ? `Mobile: ${input.phone}` : "",
    input.notes ? `Notes: ${input.notes}` : "",
  ];
  return lines.filter(Boolean).join("\n");
}
