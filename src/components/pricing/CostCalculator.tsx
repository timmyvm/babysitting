"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Choice, Field, Input, SegmentedControl, Select } from "@/components/ui/Form";
import {
  aud,
  effectiveRate,
  gstLine,
  isDateNightClubFull,
  noFeesLine,
  plans,
  pricing,
  travelFeeApplies,
} from "@/data/pricing";
import { calculateQuote, comparePlans, parseTime, type QuoteInput } from "@/lib/calculator";
import { formatTime, halfHourTimes } from "@/lib/format";
import { cn } from "@/lib/cn";

type View = "booking" | "plans";

/**
 * Interactive pricing calculator (pricing.md §7). Two views:
 * - "One booking": itemised total for a date, time and extras.
 * - "Which plan suits us?": annual cost of paying as you go vs plans.
 * All numbers come from src/data/pricing.ts via src/lib/calculator.ts.
 */
export function CostCalculator() {
  const [view, setView] = useState<View>("booking");

  return (
    <div className="rounded-[1.75rem] bg-surface p-5 shadow-raised sm:p-8">
      <SegmentedControl<View>
        name="calculator-view"
        legend="Calculator"
        hideLegend
        value={view}
        onChange={setView}
        options={[
          { value: "booking", label: "One booking" },
          { value: "plans", label: "Which plan suits us?" },
        ]}
        className="max-w-md"
      />
      <div className="mt-6">{view === "booking" ? <BookingCalculator /> : <PlanComparer />}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

const initialBooking: QuoteInput = {
  date: "",
  start: "19:00",
  end: "23:00",
  children: 2,
  secondFamily: false,
  setting: "home",
  shortNotice: false,
  member: false,
  foundingFirstBooking: false,
  outsideArea: false,
};

function BookingCalculator() {
  const id = useId();
  const [input, setInput] = useState<QuoteInput>(initialBooking);
  const quote = useMemo(() => calculateQuote(input), [input]);
  const set = <K extends keyof QuoteInput>(key: K, value: QuoteInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }));

  const crossesMidnight = (parseTime(input.end) ?? 0) <= (parseTime(input.start) ?? 0);
  const bookHref = useMemo(() => {
    const params = new URLSearchParams({ type: "booking" });
    if (input.setting === "hotel") params.set("service", "hotel_babysitting");
    if (input.date) params.set("date", input.date);
    params.set("start", input.start);
    if (quote.ok) params.set("hours", String(quote.actualHours));
    params.set("children", String(input.children));
    if (input.foundingFirstBooking && pricing.foundingOffer.active) params.set("offer", "founding");
    return `/book?${params.toString()}`;
  }, [input, quote]);

  const monthly = plans.dnc_monthly;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-label="Booking details">
        <Field
          id={`${id}-date`}
          label="Date"
          optional
          hint="Picks up Victorian public holidays, Christmas Day and New Year's Eve."
        >
          <Input
            id={`${id}-date`}
            type="date"
            value={input.date}
            onChange={(e) => set("date", e.target.value)}
            aria-describedby={`${id}-date-hint`}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={`${id}-start`} label="Start">
            <Select id={`${id}-start`} value={input.start} onChange={(e) => set("start", e.target.value)}>
              {halfHourTimes.map((t) => (
                <option key={t} value={t}>
                  {formatTime(t)}
                </option>
              ))}
            </Select>
          </Field>
          <Field
            id={`${id}-end`}
            label="Finish"
            hint={crossesMidnight ? "Finishes the next day, after midnight." : undefined}
          >
            <Select
              id={`${id}-end`}
              value={input.end}
              onChange={(e) => set("end", e.target.value)}
              aria-describedby={crossesMidnight ? `${id}-end-hint` : undefined}
            >
              {halfHourTimes.map((t) => (
                <option key={t} value={t}>
                  {formatTime(t)}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <SegmentedControl<string>
          name={`${id}-children`}
          legend="Children"
          value={String(input.children)}
          onChange={(v) => set("children", Number(v))}
          options={Array.from({ length: pricing.maxChildren }, (_, i) => ({
            value: String(i + 1),
            label: String(i + 1),
          }))}
        />

        <SegmentedControl<QuoteInput["setting"]>
          name={`${id}-setting`}
          legend="Where"
          value={input.setting}
          onChange={(v) => set("setting", v)}
          options={[
            { value: "home", label: "Your home" },
            { value: "hotel", label: "Hotel or holiday rental" },
          ]}
        />

        <fieldset>
          <legend className="mb-1 text-callout font-semibold text-label">Anything else?</legend>
          <div className="divide-y divide-separator">
            <Choice
              label="A second family's children are joining"
              hint={`+${aud(pricing.extraFamilyPerHour)}/hr`}
              checked={input.secondFamily}
              onChange={(e) => set("secondFamily", e.target.checked)}
            />
            <Choice
              label={`Booking less than ${pricing.shortNoticeHours} hours ahead`}
              hint={`+${aud(pricing.shortNoticeFee)}, free for Date Night Club members`}
              checked={input.shortNotice}
              onChange={(e) => set("shortNotice", e.target.checked)}
            />
            <Choice
              label="We're Date Night Club members"
              checked={input.member}
              onChange={(e) => set("member", e.target.checked)}
            />
            {pricing.foundingOffer.active ? (
              <Choice
                label="This is our Founding Family first booking"
                hint={`${aud(pricing.foundingOffer.discount)} off a first booking of ${pricing.foundingOffer.minHours}+ hours (not hotel, public holiday or peak rates)`}
                checked={input.foundingFirstBooking}
                onChange={(e) => set("foundingFirstBooking", e.target.checked)}
              />
            ) : null}
            {travelFeeApplies ? (
              <Choice
                label={`We're more than about ${pricing.serviceArea.freeRadiusKm} km from ${pricing.serviceArea.baseSuburb}`}
                hint={`+${aud(pricing.travelFeeOutsideArea)} per booking`}
                checked={input.outsideArea}
                onChange={(e) => set("outsideArea", e.target.checked)}
              />
            ) : null}
          </div>
        </fieldset>
      </form>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-card bg-canvas-alt p-6 sm:p-7">
          <h3 className="text-title-3 font-semibold text-label">Your estimate</h3>
          {quote.ok ? (
            <>
              <dl className="mt-5 space-y-3 text-callout">
                {quote.lines.map((line) => (
                  <div key={line.label} className="flex justify-between gap-4">
                    <dt>
                      <span className="text-label">{line.label}</span>
                      {line.detail ? (
                        <span className="block text-footnote text-label-tertiary">{line.detail}</span>
                      ) : null}
                    </dt>
                    <dd
                      className={cn(
                        "font-medium tabular-nums",
                        line.amount < 0 ? "text-success" : "text-label",
                      )}
                    >
                      {line.amount < 0 ? `−${aud(-line.amount)}` : aud(line.amount)}
                    </dd>
                  </div>
                ))}
              </dl>
              <div
                className="mt-5 flex items-baseline justify-between gap-4 border-t border-separator pt-5"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="font-semibold text-label">Total</p>
                <p className="text-title-1 font-semibold tracking-tight text-label tabular-nums">
                  {aud(quote.total)}
                </p>
              </div>
              <p className="mt-1 text-right text-footnote text-label-secondary">
                {quote.billableHours} hrs · effectively {aud(quote.effectiveHourly)}/hr
              </p>

              {quote.specialDays.length ? (
                <p className="mt-4 flex gap-2 text-footnote text-notice">
                  <Icon name="calendar" className="size-4 shrink-0" />
                  Includes {quote.specialDays.join(" and ")}.
                </p>
              ) : null}
              {quote.billableHours > quote.actualHours ? (
                <p className="mt-2 text-footnote text-label-secondary">
                  Bookings have a {quote.minimumHours}-hour minimum, so I&apos;ve rounded up.
                </p>
              ) : null}
              {quote.notes.map((note) => (
                <p key={note} className="mt-2 text-footnote text-label-secondary">
                  {note}
                </p>
              ))}

              <p className="mt-5 text-footnote font-medium text-label">
                {noFeesLine} {gstLine}
              </p>

              {!input.member && !isDateNightClubFull ? (
                <p className="mt-4 rounded-tile bg-accent-soft p-4 text-footnote text-label">
                  <strong className="font-semibold">Going out monthly?</strong> {monthly.name} is{" "}
                  {aud(monthly.price)} for {monthly.hours} hours (
                  {aud(effectiveRate(monthly.price, monthly.hours))}/hr) plus priority on Friday and Saturday
                  nights.{" "}
                  <Link href="/pricing#plans" className="font-semibold text-accent-text underline underline-offset-2">
                    See the Date Night Club
                  </Link>
                </p>
              ) : null}

              <ButtonLink href={bookHref} className="mt-6 w-full" size="lg">
                Request this booking
              </ButtonLink>
              <p className="mt-3 text-center text-footnote text-label-tertiary">
                An estimate. I&apos;ll confirm the total before you book.
              </p>
            </>
          ) : (
            <p className="mt-4 text-callout text-danger" role="status">
              {quote.error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

function PlanComparer() {
  const id = useId();
  const [needs, setNeeds] = useState({
    nightsPerMonth: 2,
    hoursPerNight: 4,
    afternoonsPerWeek: 0,
    holidayDaysPerYear: 0,
  });
  const comparison = useMemo(
    () => comparePlans(needs, { dateNightClubOpen: !isDateNightClubFull }),
    [needs],
  );
  const set = (key: keyof typeof needs, value: number) => setNeeds((prev) => ({ ...prev, [key]: value }));

  const fields: { key: keyof typeof needs; label: string; options: number[]; unit: string }[] = [
    { key: "nightsPerMonth", label: "Nights out a month", options: range(0, 8), unit: "" },
    { key: "hoursPerNight", label: "Hours each night", options: range(pricing.minimumHours.standard, 8), unit: " hrs" },
    {
      key: "afternoonsPerWeek",
      label: "After-school afternoons a week",
      options: range(0, plans.after_school.maxAfternoons),
      unit: "",
    },
    { key: "holidayDaysPerYear", label: "Full school-holiday days a year", options: range(0, 30), unit: "" },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
      <form className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1" onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <Field key={f.key} id={`${id}-${f.key}`} label={f.label}>
            <Select
              id={`${id}-${f.key}`}
              value={needs[f.key]}
              onChange={(e) => set(f.key, Number(e.target.value))}
            >
              {f.options.map((n) => (
                <option key={n} value={n}>
                  {n}
                  {f.unit}
                </option>
              ))}
            </Select>
          </Field>
        ))}
      </form>

      <div aria-live="polite">
        {comparison.rows.length === 0 ? (
          <p className="rounded-card bg-canvas-alt p-6 text-callout text-label-secondary">
            Choose how often you need a sitter to compare the options.
          </p>
        ) : (
          <div className="space-y-4">
            {comparison.rows.map((row) => (
              <div key={row.need} className="rounded-card bg-canvas-alt p-5 sm:p-6">
                <h3 className="text-callout font-semibold text-label">{row.need}</h3>
                <ul className="mt-3 space-y-2">
                  {row.options.map((option, i) => (
                    <li
                      key={option.name}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-tile px-4 py-3 text-callout",
                        i === row.cheapest ? "bg-surface shadow-card" : "",
                      )}
                    >
                      <span className="text-label">
                        {option.name}
                        {option.note ? (
                          <span className="block text-footnote text-label-tertiary">{option.note}</span>
                        ) : null}
                      </span>
                      <span className="flex items-center gap-2">
                        {i === row.cheapest && row.options.length > 1 ? <Badge tone="accent">Lowest</Badge> : null}
                        <span className="font-semibold text-label tabular-nums">{aud(option.annual)}/yr</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-callout text-label">
              Pay as you go: about <strong>{aud(comparison.payAsYouGoTotal)}</strong> a year. With the lowest-cost
              option for each: about <strong>{aud(comparison.bestTotal)}</strong>.
            </p>
            <p className="text-footnote text-label-tertiary">
              Estimates only, at standard rates. Assumes about {pricing.termWeeksPerYear} school-term weeks a year.
              Date Night Club hours roll over one month only, and Hour Packs are valid {plans.pack_10.validMonths}{" "}
              months.{isDateNightClubFull ? " Date Night Club memberships are full, so they're not shown." : ""}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
