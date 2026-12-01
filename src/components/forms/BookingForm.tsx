"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Choice, Field, Input, Select, describedBy } from "@/components/ui/Form";
import { aud, foundingOfferLine, minimumHours, perHour, plans, pricing, type PlanId } from "@/data/pricing";
import { track } from "@/lib/analytics";
import {
  BOOKING_HOURS,
  meetingPlaceOptions,
  minderOptions,
  planOptions,
  preferredNightOptions,
  serviceDefaults,
  serviceOptions,
  tripRegionOptions,
  weekdayOptions,
  type OfferValue,
  type RequestType,
  type ServiceValue,
  type Weekday,
} from "@/lib/booking-options";
import { estimateRequest } from "@/lib/estimate";
import { formatTime, halfHourTimes } from "@/lib/format";
import { location, offers, serviceAreaLine } from "@/site.config";
import {
  ChildrenAges,
  ConsentField,
  ContactFields,
  FormStatus,
  Honeypot,
  HowHeardField,
  NotesField,
  preferredContactFrom,
  str,
  toChildAges,
  useRequestSubmit,
  type AgeRow,
} from "./shared";

export type BookingType = Exclude<RequestType, "waitlist">;

export interface BookingInitial {
  type: BookingType;
  service?: ServiceValue;
  plan?: PlanId;
  date?: string;
  start?: string;
  hours?: number;
  children?: number;
  offer?: OfferValue;
}

/** Plans worth offering for each service in a booking request. */
const planChoices: Partial<Record<ServiceValue, PlanId[]>> = {
  holiday_cover: ["week_away", "fortnight_away", "trip_ready", "pack_10", "pack_20", "pack_40"],
  school_holidays: ["holiday_day", "holiday_week", "casual"],
};

const membershipPlans: PlanId[] = [
  "dnc_monthly",
  "dnc_fortnightly",
  "after_school",
  "pack_10",
  "pack_20",
  "pack_40",
  "gift_date_night",
];

const labelFor = (id: PlanId) => planOptions.find((o) => o.value === id)?.label ?? id;

/** Today in Melbourne (YYYY-MM-DD), for date pickers' min. */
function melbourneToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: location.timeZone }).format(new Date());
}

/** Start and hours that suit the service and plan (e.g. a Holiday Day is 8:30am for 8 hours). */
function defaultsFor(service: ServiceValue | "", plan: PlanId | ""): { start: string; hours: number } {
  if (plan === "holiday_day") return { start: "08:30", hours: plans.holiday_day.hours };
  if (plan === "hotel") return serviceDefaults.hotel_babysitting;
  return serviceDefaults[service || "not_sure"];
}

const ALL_WEEKDAYS: Weekday[] = weekdayOptions.map((d) => d.value);

/** Mon–Fri checkboxes (stored as details.days). */
function WeekdayPicker({
  legend,
  value,
  onChange,
  hint,
}: {
  legend: string;
  value: Weekday[];
  onChange: (days: Weekday[]) => void;
  hint?: string;
}) {
  return (
    <fieldset>
      <legend className="text-callout font-semibold text-label">{legend}</legend>
      {hint ? <p className="mt-1 text-footnote text-label-tertiary">{hint}</p> : null}
      <div className="mt-2 flex flex-wrap gap-x-5">
        {weekdayOptions.map((d) => (
          <Choice
            key={d.value}
            name="days"
            value={d.value}
            label={d.label}
            checked={value.includes(d.value)}
            onChange={(e) =>
              onChange(
                e.target.checked
                  ? ALL_WEEKDAYS.filter((w) => w === d.value || value.includes(w))
                  : value.filter((w) => w !== d.value),
              )
            }
          />
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Booking, meet-and-greet and membership requests. Posts to /api/booking.
 * Children's ages only, never names or medical details.
 */
export function BookingForm({ type, initial }: { type: BookingType; initial: BookingInitial }) {
  const id = useId();
  const router = useRouter();
  const { status, errors, message, submit, summaryRef, lastPayload } = useRequestSubmit();
  const today = useMemo(() => melbourneToday(), []);

  const initialService = initial.service ?? (type === "meet_and_greet" ? "not_sure" : "");
  const initialPlan = initial.plan ?? "";
  const initialDefaults = defaultsFor(initialService, initialPlan);

  const [service, setService] = useState<ServiceValue | "">(initialService);
  const [plan, setPlan] = useState<PlanId | "">(initialPlan);
  const [date, setDate] = useState(initial.date ?? "");
  const [start, setStart] = useState(initial.start ?? initialDefaults.start);
  const [hours, setHours] = useState<number>(
    BOOKING_HOURS.includes(initial.hours as (typeof BOOKING_HOURS)[number]) ? (initial.hours as number) : initialDefaults.hours,
  );
  const [days, setDays] = useState<Weekday[]>(plan === "after_school" ? [] : ALL_WEEKDAYS);
  const [trial, setTrial] = useState(false);
  const [ages, setAges] = useState<AgeRow[]>(() =>
    Array.from({ length: Math.min(Math.max(initial.children ?? 1, 1), 4) }, () => ({ years: "", months: 0 })),
  );
  const offer = initial.offer && pricing.foundingOffer.active ? initial.offer : undefined;

  const isTrip = type === "booking" && service === "holiday_cover";
  const isHotel = service === "hotel_babysitting";
  const isHolidayWeek = type === "booking" && plan === "holiday_week";
  const bookingPlanChoices = service ? planChoices[service] : undefined;
  const showBookingPlan =
    type === "booking" && (Boolean(bookingPlanChoices) || (initial.plan && initial.plan !== "hotel"));
  const planList = type === "membership" ? membershipPlans : (bookingPlanChoices ?? (initial.plan ? [initial.plan] : []));
  const minHours = isHotel ? minimumHours.hotel : minimumHours.standard;
  const areaLine = serviceAreaLine();

  function changeService(next: ServiceValue | "") {
    setService(next);
    const nextChoices = next ? planChoices[next] : undefined;
    const nextPlan = plan && nextChoices?.includes(plan) ? plan : "";
    setPlan(nextPlan);
    const d = defaultsFor(next, nextPlan);
    setStart(d.start);
    setHours(d.hours);
  }

  function changePlan(next: PlanId | "") {
    setPlan(next);
    if (next === "holiday_day") {
      setStart("08:30");
      setHours(plans.holiday_day.hours);
    }
    if (next === "after_school") setDays([]);
  }

  const childCount = Math.max(1, toChildAges(ages).length || ages.length);
  const estimate = useMemo(() => {
    if (type === "meet_and_greet") return null;
    if (type === "membership") {
      return plan ? estimateRequest({ request_type: type, plan, children: childCount, days: days.length, offer }) : null;
    }
    if (isTrip && !plan) return null;
    return estimateRequest({
      request_type: type,
      service: service || undefined,
      plan: plan || undefined,
      preferred_date: date || undefined,
      start_time: isTrip ? undefined : start,
      hours: isTrip ? undefined : hours,
      children: childCount,
      offer,
    });
  }, [type, plan, service, date, start, hours, childCount, days.length, offer, isTrip]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {
      request_type: type,
      website: str(fd, "website") ?? "",
      service: service || undefined,
      plan: plan || undefined,
      preferred_date: isHolidayWeek ? undefined : str(fd, "preferred_date"),
      start_time: str(fd, "start_time"),
      hours: type === "booking" && !isTrip && !isHolidayWeek ? hours : undefined,
      week_start: isHolidayWeek ? str(fd, "week_start") : undefined,
      days: (isHolidayWeek || (type === "membership" && plan === "after_school")) && days.length ? days : undefined,
      trip_start: str(fd, "trip_start"),
      trip_end: str(fd, "trip_end"),
      minder: str(fd, "minder"),
      trip_region: str(fd, "trip_region"),
      trial_before_trip: isTrip ? trial : undefined,
      trial_date: isTrip && trial ? str(fd, "trial_date") : undefined,
      meeting_place: str(fd, "meeting_place"),
      school_suburb: str(fd, "school_suburb"),
      preferred_night: str(fd, "preferred_night"),
      gift_for: str(fd, "gift_for"),
      offer,
      children_ages: toChildAges(ages),
      suburb: str(fd, "suburb") ?? "",
      parent_name: str(fd, "parent_name") ?? "",
      email: str(fd, "email") ?? "",
      phone: str(fd, "phone") ?? "",
      preferred_contact: preferredContactFrom(fd),
      how_heard: str(fd, "how_heard"),
      referred_by: str(fd, "how_heard") === "friend_family" ? str(fd, "referred_by") : undefined,
      notes: str(fd, "notes"),
      consent: fd.get("consent") === "on",
    };
    const ok = await submit(payload);
    if (ok) {
      track("booking_request_submit", { request_type: type, service: service || "none" });
      const params = new URLSearchParams({ type });
      if (service) params.set("service", service);
      if (plan) params.set("plan", plan);
      router.push(`/book/thanks?${params.toString()}`);
    }
  }

  const submitLabel =
    type === "meet_and_greet"
      ? offers.meetAndGreet.free
        ? "Request my free video hello"
        : "Request a meet-and-greet"
      : type === "membership"
        ? plan === "gift_date_night"
          ? "Request a gift voucher"
          : "Ask about this plan"
        : isTrip
          ? "Check my trip dates"
          : "Check availability";

  return (
    <form onSubmit={onSubmit} className="relative space-y-7" aria-describedby={`${id}-intro`}>
      <p id={`${id}-intro`} className="sr-only">
        Fields marked with an asterisk are required.
      </p>
      <FormStatus status={status} errors={errors} message={message} summaryRef={summaryRef} lastPayload={lastPayload} />
      <Honeypot />

      {offer === "founding" ? (
        <p className="flex gap-3 rounded-tile bg-accent-soft p-4 text-callout text-label">
          <Icon name="sparkle" className="mt-0.5 size-5 shrink-0 text-accent-text" />
          <span>
            <strong className="font-semibold">Founding Families offer:</strong> {foundingOfferLine}, if places
            remain. I&apos;ll confirm when I reply.
          </span>
        </p>
      ) : null}

      {/* What and when */}
      {type === "booking" ? (
        <>
          <Field id={`${id}-service`} label="What do you need?" required error={errors.service}>
            <Select
              id={`${id}-service`}
              name="service"
              required
              value={service}
              onChange={(e) => changeService(e.target.value as ServiceValue | "")}
              {...describedBy(`${id}-service`, { error: errors.service })}
            >
              <option value="">Choose a service</option>
              {serviceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </Field>

          {showBookingPlan ? (
            <Field id={`${id}-plan`} label="Package" optional error={errors.plan}>
              <Select
                id={`${id}-plan`}
                name="plan"
                value={plan && planList.includes(plan) ? plan : ""}
                onChange={(e) => changePlan(e.target.value as PlanId | "")}
                {...describedBy(`${id}-plan`, { error: errors.plan })}
              >
                <option value="">Not sure yet</option>
                {planList.map((p) => (
                  <option key={p} value={p}>
                    {labelFor(p)}
                  </option>
                ))}
              </Select>
            </Field>
          ) : null}

          {isTrip ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id={`${id}-trip-start`} label="You leave on" required error={errors.trip_start}>
                  <Input
                    id={`${id}-trip-start`}
                    name="trip_start"
                    type="date"
                    required
                    min={today}
                    suppressHydrationWarning
                    {...describedBy(`${id}-trip-start`, { error: errors.trip_start })}
                  />
                </Field>
                <Field id={`${id}-trip-end`} label="You're back on" required error={errors.trip_end}>
                  <Input
                    id={`${id}-trip-end`}
                    name="trip_end"
                    type="date"
                    required
                    min={today}
                    suppressHydrationWarning
                    {...describedBy(`${id}-trip-end`, { error: errors.trip_end })}
                  />
                </Field>
                <Field id={`${id}-minder`} label="Who's minding the kids?" optional>
                  <Select id={`${id}-minder`} name="minder" defaultValue="">
                    <option value="">Choose one</option>
                    {minderOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field id={`${id}-region`} label="Where are you going?" optional>
                  <Select id={`${id}-region`} name="trip_region" defaultValue="">
                    <option value="">Prefer not to say</option>
                    {tripRegionOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="rounded-tile bg-canvas-alt p-4">
                <Choice
                  name="trial_before_trip"
                  label="Also book a date night or trial session before we leave"
                  hint="One paid session while you're still home, so the children and the carers get to know me. The handover can happen in its first 30 minutes."
                  checked={trial}
                  onChange={(e) => setTrial(e.target.checked)}
                />
                {trial ? (
                  <Field id={`${id}-trial-date`} label="A date that suits" optional className="mt-3 sm:max-w-xs">
                    <Input id={`${id}-trial-date`} name="trial_date" type="date" min={today} suppressHydrationWarning />
                  </Field>
                ) : null}
              </div>
            </>
          ) : isHolidayWeek ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id={`${id}-week`} label="Week starting" required error={errors.week_start} hint="The Monday of the week you need.">
                  <Input
                    id={`${id}-week`}
                    name="week_start"
                    type="date"
                    required
                    min={today}
                    defaultValue={initial.date}
                    suppressHydrationWarning
                    {...describedBy(`${id}-week`, { hint: true, error: errors.week_start })}
                  />
                </Field>
                <Field id={`${id}-start`} label="Start time each day" optional>
                  <Select id={`${id}-start`} name="start_time" value={start} onChange={(e) => setStart(e.target.value)}>
                    {halfHourTimes.map((t) => (
                      <option key={t} value={t}>
                        {formatTime(t)}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <WeekdayPicker
                legend="Days needed"
                hint={`A Holiday Week is ${plans.holiday_week.days} full days. Fewer days? Untick them and I'll price Holiday Days instead.`}
                value={days}
                onChange={setDays}
              />
            </>
          ) : (
            <div className="grid gap-5 sm:grid-cols-3">
              <Field id={`${id}-date`} label="Date" required error={errors.preferred_date}>
                <Input
                  id={`${id}-date`}
                  name="preferred_date"
                  type="date"
                  required
                  min={today}
                  suppressHydrationWarning
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  {...describedBy(`${id}-date`, { error: errors.preferred_date })}
                />
              </Field>
              <Field id={`${id}-start`} label="Start time" required error={errors.start_time}>
                <Select
                  id={`${id}-start`}
                  name="start_time"
                  required
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  {...describedBy(`${id}-start`, { error: errors.start_time })}
                >
                  {halfHourTimes.map((t) => (
                    <option key={t} value={t}>
                      {formatTime(t)}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field
                id={`${id}-hours`}
                label="Hours"
                required
                error={errors.hours}
                hint={`${minHours}-hour minimum${isHotel ? "" : ` (${pricing.weekendEvening.minHours} on Fri and Sat evenings)`}`}
              >
                <Select
                  id={`${id}-hours`}
                  name="hours"
                  required
                  value={String(hours)}
                  onChange={(e) => setHours(Number(e.target.value))}
                  {...describedBy(`${id}-hours`, { hint: true, error: errors.hours })}
                >
                  {BOOKING_HOURS.map((h) => (
                    <option key={h} value={h}>
                      {h} hours
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          )}
        </>
      ) : null}

      {type === "meet_and_greet" ? (
        <>
          <fieldset>
            <legend className="text-callout font-semibold text-label">How would you like to meet?</legend>
            <div className="mt-2 grid gap-1">
              {meetingPlaceOptions.map((o, i) => (
                <Choice key={o.value} type="radio" name="meeting_place" value={o.value} label={o.label} defaultChecked={i === 0} />
              ))}
            </div>
          </fieldset>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${id}-service`} label="What would it be for?" optional>
              <Select
                id={`${id}-service`}
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value as ServiceValue | "")}
              >
                {serviceOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field id={`${id}-date`} label="A day that suits you" optional>
              <Input
                id={`${id}-date`}
                name="preferred_date"
                type="date"
                min={today}
                suppressHydrationWarning
                defaultValue={initial.date}
              />
            </Field>
          </div>
        </>
      ) : null}

      {type === "membership" ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${id}-plan`} label="Which plan?" required error={errors.plan}>
              <Select
                id={`${id}-plan`}
                name="plan"
                required
                value={plan && planList.includes(plan) ? plan : ""}
                onChange={(e) => changePlan(e.target.value as PlanId | "")}
                {...describedBy(`${id}-plan`, { error: errors.plan })}
              >
                <option value="">Choose a plan</option>
                {planList.map((p) => (
                  <option key={p} value={p}>
                    {labelFor(p)}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              id={`${id}-date`}
              label={plan === "gift_date_night" ? "When would you like the voucher?" : "When would you like to start?"}
              optional
            >
              <Input
                id={`${id}-date`}
                name="preferred_date"
                type="date"
                min={today}
                suppressHydrationWarning
                defaultValue={initial.date}
              />
            </Field>
          </div>
          {plan === "after_school" ? (
            <>
              <WeekdayPicker
                legend="Which afternoons?"
                hint={`${plans.after_school.minAfternoons} to ${plans.after_school.maxAfternoons} afternoons a week, term time.`}
                value={days}
                onChange={setDays}
              />
              <Field id={`${id}-school`} label="School or kinder suburb" optional hint="So I can check the pick-up works on foot or by public transport.">
                <Input id={`${id}-school`} name="school_suburb" maxLength={100} aria-describedby={`${id}-school-hint`} />
              </Field>
            </>
          ) : null}
          {plan === "dnc_monthly" || plan === "dnc_fortnightly" ? (
            <fieldset>
              <legend className="text-callout font-semibold text-label">
                Which night usually suits? <span className="font-normal text-label-tertiary">(optional)</span>
              </legend>
              <div className="mt-2 flex flex-wrap gap-x-6">
                {preferredNightOptions.map((o) => (
                  <Choice key={o.value} type="radio" name="preferred_night" value={o.value} label={o.label} />
                ))}
              </div>
            </fieldset>
          ) : null}
          {plan === "gift_date_night" ? (
            <Field id={`${id}-gift`} label="Who's it for?" optional hint="First names or a family name is plenty.">
              <Input id={`${id}-gift`} name="gift_for" maxLength={100} aria-describedby={`${id}-gift-hint`} />
            </Field>
          ) : null}
        </>
      ) : null}

      {isHotel && type === "booking" ? (
        <p className="rounded-tile bg-accent-soft p-4 text-footnote text-label">
          Hotel bookings are {perHour(plans.hotel.ratePerHour)} with a {plans.hotel.minHours}-hour minimum. Central
          Melbourne travel and up to {aud(pricing.hotelParkingIncludedUpTo)} of parking are included. Please don&apos;t
          send your room number until we&apos;ve confirmed.
        </p>
      ) : null}

      <ChildrenAges idPrefix={id} rows={ages} onChange={setAges} error={errors.children_ages} />

      {estimate ? (
        <div
          className="rounded-tile border border-separator bg-canvas-alt p-4 text-callout"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="font-semibold text-label">Your estimate</span>
            <span className="text-title-3 font-semibold text-label tabular-nums">
              {aud(estimate.total)}
              {estimate.per ? <span className="text-callout font-normal text-label-secondary"> {estimate.per}</span> : null}
            </span>
          </p>
          <p className="mt-1 text-footnote text-label-secondary">{estimate.summary}</p>
          {estimate.notes.map((n) => (
            <p key={n} className="mt-1 text-footnote text-label-secondary">
              {n}
            </p>
          ))}
          <p className="mt-1 text-footnote text-label-tertiary">
            Free cancellation {pricing.cancellation.freeNoticeHours}+ hours ahead. I&apos;ll confirm the total before
            anything is booked.
          </p>
        </div>
      ) : null}

      <Field
        id={`${id}-suburb`}
        label={isHotel ? "Hotel or area" : "Suburb"}
        required
        error={errors.suburb}
        hint={isHotel ? "The hotel name or area is plenty. No room numbers, please." : areaLine ? `${areaLine}. Somewhere else? Ask anyway.` : undefined}
      >
        <Input
          id={`${id}-suburb`}
          name="suburb"
          required
          minLength={2}
          maxLength={100}
          autoComplete={isHotel ? "off" : "address-level2"}
          {...describedBy(`${id}-suburb`, { hint: isHotel || Boolean(areaLine), error: errors.suburb })}
        />
      </Field>

      <ContactFields idPrefix={id} errors={errors} />
      <NotesField idPrefix={id} />
      <HowHeardField idPrefix={id} />

      <ConsentField idPrefix={id} error={errors.consent}>
        I agree to Melody using these details to reply to my request and arrange care. They&apos;re never shared or
        used for marketing.
      </ConsentField>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : submitLabel}
        </Button>
        <p className="text-footnote text-label-tertiary">
          Nothing is booked or charged until we&apos;ve both confirmed.
        </p>
      </div>
    </form>
  );
}
