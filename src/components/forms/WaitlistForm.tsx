"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Choice, Field, Input, Select, describedBy } from "@/components/ui/Form";
import { aud, plans } from "@/data/pricing";
import { track } from "@/lib/analytics";
import {
  adultAtHomeOptions,
  budgetBandOptions,
  serviceInterestOptions,
  tripRegionOptions,
} from "@/lib/booking-options";
import { getService, location } from "@/site.config";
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

const holidayCoverHref = `/services/${getService("holiday_cover")?.slug ?? "holiday-cover"}`;

/**
 * Overnight / live-in / travel-nanny waitlist (future-scale.md Appendix A §4).
 * Nothing is booked. Never shows waitlist counts or "spots left".
 * Embed anywhere, e.g. <section id="waitlist"><WaitlistForm /></section>.
 */
export function WaitlistForm() {
  const id = useId();
  const { status, errors, message, submit, summaryRef, lastPayload } = useRequestSubmit();
  const [ages, setAges] = useState<AgeRow[]>([{ years: "", months: 0 }]);
  const [interests, setInterests] = useState<string[]>([]);
  const [datesNotSet, setDatesNotSet] = useState(false);
  const [visiting, setVisiting] = useState(false);
  const [quoteDaytime, setQuoteDaytime] = useState(false);

  useEffect(() => {
    track("waitlist_view");
  }, []);

  const today = useMemo(
    () => new Intl.DateTimeFormat("en-CA", { timeZone: location.timeZone }).format(new Date()),
    [],
  );

  const toggleInterest = (value: string, checked: boolean) =>
    setInterests((prev) => (checked ? [...prev, value] : prev.filter((v) => v !== value)));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nights = str(fd, "nights");
    const ok = await submit({
      request_type: "waitlist",
      website: str(fd, "website") ?? "",
      service_interest: interests,
      service_interest_other: interests.includes("other") ? str(fd, "service_interest_other") : undefined,
      start_date: datesNotSet ? undefined : str(fd, "start_date"),
      end_date: datesNotSet ? undefined : str(fd, "end_date"),
      dates_not_set: datesNotSet,
      nights: nights ? Number(nights) : undefined,
      children_ages: toChildAges(ages),
      visiting_melbourne: visiting,
      suburb: str(fd, "suburb") ?? "",
      adult_at_home: str(fd, "adult_at_home"),
      trip_region: str(fd, "trip_region"),
      budget_band: str(fd, "budget_band"),
      parent_name: str(fd, "parent_name") ?? "",
      email: str(fd, "email") ?? "",
      phone: str(fd, "phone"),
      preferred_contact: preferredContactFrom(fd),
      how_heard: str(fd, "how_heard"),
      referred_by: str(fd, "how_heard") === "friend_family" ? str(fd, "referred_by") : undefined,
      notes: str(fd, "notes"),
      consent: fd.get("consent") === "on",
      marketing_opt_in: fd.get("marketing_opt_in") === "on",
      quote_daytime: !datesNotSet && quoteDaytime,
    });
    if (ok) track("waitlist_submit", { service_interest: interests, quote_daytime: !datesNotSet && quoteDaytime });
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-card bg-accent-soft p-6 sm:p-8">
        <p className="flex items-center gap-2 text-title-3 font-semibold text-label">
          <Icon name="checkCircle" className="size-6 text-accent-text" />
          You&apos;re on the list.
        </p>
        <p className="mt-3 text-body text-label-secondary">
          Overnight and live-in care isn&apos;t available yet and I can&apos;t promise when it will be. You&apos;ll
          hear before anyone else.
          {!datesNotSet && quoteDaytime
            ? " I'll also reply with a quote for daytime help on your dates."
            : " Meanwhile, here's what I can do for your trip:"}
        </p>
        <Link
          href={`${holidayCoverHref}#packages`}
          className="mt-4 inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
        >
          Daytime help while you travel
          <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-7">
      <p className="rounded-tile bg-notice-soft p-4 text-callout text-label">
        <strong className="font-semibold">Not available yet.</strong> I don&apos;t offer overnight or live-in care
        right now. Tell me what you&apos;d need and you&apos;ll be first to hear if it opens. This doesn&apos;t book
        anything.
      </p>
      <FormStatus status={status} errors={errors} message={message} summaryRef={summaryRef} lastPayload={lastPayload} />
      <Honeypot />

      <fieldset aria-describedby={errors.service_interest ? `${id}-interest-error` : undefined}>
        <legend className="text-callout font-semibold text-label">
          What kind of care would you need?
          <span className="text-danger" aria-hidden="true">
            {" "}
            *
          </span>
        </legend>
        <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {serviceInterestOptions.map((o) => (
            <Choice
              key={o.value}
              name="service_interest"
              value={o.value}
              label={o.label}
              checked={interests.includes(o.value)}
              onChange={(e) => toggleInterest(o.value, e.target.checked)}
            />
          ))}
        </div>
        {interests.includes("other") ? (
          <Field id={`${id}-other`} label="Tell me more" optional className="mt-3">
            <Input id={`${id}-other`} name="service_interest_other" maxLength={200} />
          </Field>
        ) : null}
        {errors.service_interest ? (
          <p id={`${id}-interest-error`} className="mt-2 text-footnote font-medium text-danger">
            {errors.service_interest}
          </p>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className="text-callout font-semibold text-label">When?</legend>
        <Choice
          label="I don't have dates yet"
          checked={datesNotSet}
          onChange={(e) => setDatesNotSet(e.target.checked)}
          className="mt-1"
        />
        {!datesNotSet ? (
          <div className="mt-2 grid gap-5 sm:grid-cols-3">
            <Field id={`${id}-start`} label="From" required error={errors.start_date}>
              <Input
                id={`${id}-start`}
                name="start_date"
                type="date"
                required
                min={today}
                suppressHydrationWarning
                {...describedBy(`${id}-start`, { error: errors.start_date })}
              />
            </Field>
            <Field id={`${id}-end`} label="To" optional error={errors.end_date}>
              <Input
                id={`${id}-end`}
                name="end_date"
                type="date"
                min={today}
                suppressHydrationWarning
                {...describedBy(`${id}-end`, { error: errors.end_date })}
              />
            </Field>
            <Field id={`${id}-nights`} label="Nights" optional>
              <Input id={`${id}-nights`} name="nights" type="number" min={1} max={365} inputMode="numeric" />
            </Field>
          </div>
        ) : null}
      </fieldset>

      <ChildrenAges idPrefix={id} rows={ages} onChange={setAges} error={errors.children_ages} max={6} />

      <div className="space-y-3">
        <Choice
          label="We're visiting Melbourne"
          checked={visiting}
          onChange={(e) => setVisiting(e.target.checked)}
        />
        <Field
          id={`${id}-suburb`}
          label={visiting ? "Area or hotel area" : "Suburb or postcode"}
          required
          error={errors.suburb}
          hint={visiting ? "An area is plenty. No room numbers, please." : undefined}
        >
          <Input
            id={`${id}-suburb`}
            name="suburb"
            required
            minLength={2}
            maxLength={100}
            {...describedBy(`${id}-suburb`, { hint: visiting, error: errors.suburb })}
          />
        </Field>
      </div>

      <fieldset>
        <legend className="text-callout font-semibold text-label">
          Will another adult be at home? <span className="font-normal text-label-tertiary">(optional)</span>
        </legend>
        <div className="mt-2 grid gap-x-6 sm:grid-cols-3">
          {adultAtHomeOptions.map((o) => (
            <Choice key={o.value} type="radio" name="adult_at_home" value={o.value} label={o.label} />
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-region`} label="Where are you travelling?" optional>
          <Select id={`${id}-region`} name="trip_region" defaultValue="">
            <option value="">Prefer not to say</option>
            {tripRegionOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field id={`${id}-budget`} label="Budget per night" optional hint="Helps me plan. Not a quote.">
          <Select id={`${id}-budget`} name="budget_band" defaultValue="" aria-describedby={`${id}-budget-hint`}>
            <option value="">Choose one</option>
            {budgetBandOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <ContactFields idPrefix={id} errors={errors} nameLabel="First name" phoneRequired={false} />
      <NotesField idPrefix={id} />
      <HowHeardField idPrefix={id} />

      <div className="space-y-1">
        <ConsentField idPrefix={id} error={errors.consent}>
          I understand overnight and live-in care isn&apos;t available yet and this doesn&apos;t book anything.
          Melody may email me about it. I can ask to be removed any time.
        </ConsentField>
        <Choice name="marketing_opt_in" label="Also send me occasional updates (optional)" />
      </div>

      {!datesNotSet ? (
        <div className="rounded-tile bg-accent-soft p-4">
          <Choice
            name="quote_daytime"
            label="Meanwhile, please quote me daytime help for these dates"
            hint={`Week Away ${aud(plans.week_away.price)} (${plans.week_away.hours} hrs) or Fortnight Away ${aud(plans.fortnight_away.price)} (${plans.fortnight_away.hours} hrs): daytime visits so whoever's minding the children gets a break.`}
            checked={quoteDaytime}
            onChange={(e) => setQuoteDaytime(e.target.checked)}
          />
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Join the waitlist"}
      </Button>
    </form>
  );
}
