"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Choice, Field, Input, Select, Textarea, describedBy } from "@/components/ui/Form";
import { aud, pricing } from "@/data/pricing";
import { readAttribution } from "@/lib/attribution";
import { howHeardOptions, type BookingResponse, type ChildAge } from "@/lib/booking-options";
import { estimateRequest } from "@/lib/estimate";
import { plainSummary, subjectLine, whenLabel, type SummaryInput } from "@/lib/request-summary";
import { brand, contact } from "@/site.config";

/* -------------------------------------------------------------------------- */
/* Submitting                                                                  */
/* -------------------------------------------------------------------------- */

export type SubmitStatus = "idle" | "submitting" | "success" | "error" | "fallback";

/**
 * Posts a request to /api/booking. Field values stay on screen whatever
 * happens; only a success changes the view.
 */
export function useRequestSubmit() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string>();
  /** The last payload sent, so the fallback can offer it by email or text. */
  const [lastPayload, setLastPayload] = useState<Record<string, unknown>>();
  const summaryRef = useRef<HTMLDivElement>(null);

  async function submit(payload: Record<string, unknown>): Promise<boolean> {
    setLastPayload(payload);
    setStatus("submitting");
    setErrors({});
    setMessage(undefined);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, attribution: readAttribution() }),
      });
      const data = (await res.json().catch(() => ({ ok: false, fallback: true }))) as BookingResponse;
      if (res.ok && data.ok) {
        setStatus("success");
        return true;
      }
      if (!data.ok && data.errors) {
        setErrors(data.errors);
        setStatus("error");
      } else if (!data.ok && data.fallback) {
        setStatus("fallback");
      } else {
        setMessage(!data.ok && data.message ? data.message : "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setStatus("fallback");
    }
    requestAnimationFrame(() => summaryRef.current?.focus());
    return false;
  }

  return { status, errors, message, submit, summaryRef, lastPayload };
}

/* -------------------------------------------------------------------------- */
/* Status messages                                                             */
/* -------------------------------------------------------------------------- */

export function FormStatus({
  status,
  errors,
  message,
  summaryRef,
  lastPayload,
}: {
  status: SubmitStatus;
  errors: Record<string, string>;
  message?: string;
  summaryRef: RefObject<HTMLDivElement | null>;
  lastPayload?: Record<string, unknown>;
}) {
  const errorList = Object.values(errors);
  if (status === "fallback") {
    return (
      <div ref={summaryRef} tabIndex={-1} role="alert" className="focus:outline-none">
        <ContactFallback payload={lastPayload} />
      </div>
    );
  }
  if (status === "error" && (errorList.length || message)) {
    return (
      <div
        ref={summaryRef}
        tabIndex={-1}
        role="alert"
        className="rounded-card bg-danger-soft p-5 text-callout text-label focus:outline-none"
      >
        <p className="flex items-center gap-2 font-semibold text-danger">
          <Icon name="info" className="size-5" />
          {message ?? "Please check these and try again:"}
        </p>
        {errorList.length ? (
          <ul className="mt-2 list-disc space-y-1 pl-6 text-label-secondary">
            {[...new Set(errorList)].map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  }
  return null;
}

const asString = (v: unknown) => (typeof v === "string" && v ? v : undefined);

/** The form payload as a plain summary (no children's names: the form never asks for them). */
export function payloadSummary(payload?: Record<string, unknown>) {
  if (!payload) return null;
  const ages = Array.isArray(payload.children_ages) ? (payload.children_ages as ChildAge[]) : [];
  const input: SummaryInput = {
    request_type: asString(payload.request_type) ?? "booking",
    service: asString(payload.service),
    plan: asString(payload.plan),
    preferred_date: asString(payload.preferred_date) ?? asString(payload.week_start) ?? asString(payload.start_date),
    start_time: asString(payload.start_time),
    hours: typeof payload.hours === "number" ? payload.hours : undefined,
    trip_start: asString(payload.trip_start),
    trip_end: asString(payload.trip_end),
    children_ages: ages,
    suburb: asString(payload.suburb),
    parent_name: asString(payload.parent_name),
    phone: asString(payload.phone),
    offer: asString(payload.offer),
    notes: asString(payload.notes),
  };
  const estimate = estimateRequest({
    request_type: input.request_type,
    service: input.service ?? undefined,
    plan: input.plan ?? undefined,
    preferred_date: input.preferred_date ?? undefined,
    start_time: input.start_time ?? undefined,
    hours: input.hours ?? undefined,
    children: ages.length,
    offer: input.offer ?? undefined,
    days: Array.isArray(payload.days) ? payload.days.length : undefined,
  });
  const when = whenLabel(input);
  return {
    subject: subjectLine(input, input.request_type === "waitlist" ? null : estimate).replace(/^\[[^\]]+\] /, "Babysitting request: "),
    body: `Hi Melody,\n\nThe booking form didn't go through, so here are my details:\n\n${plainSummary(input, input.request_type === "waitlist" ? null : estimate)}\n\nThanks!`,
    sms: `Hi Melody, babysitting request${when ? ` for ${when}` : ""}${input.suburb ? ` in ${input.suburb}` : ""}${ages.length ? `, ${ages.length} ${ages.length === 1 ? "child" : "children"}` : ""}. ${input.parent_name ?? ""}`.trim(),
  };
}

/**
 * Shown when the request can't be saved (nothing set up, or an outage).
 * With a contact: one tap sends the same details by email or text, so the
 * family retypes nothing. Without one: says plainly that nothing was sent.
 */
export function ContactFallback({ payload }: { payload?: Record<string, unknown> }) {
  const hasContact = Boolean(contact.email || contact.phone);
  const summary = payloadSummary(payload);
  const phoneDigits = contact.phone.replace(/[^\d+]/g, "");
  const mailHref = contact.email
    ? `mailto:${contact.email}?subject=${encodeURIComponent(summary?.subject ?? "Babysitting request")}${summary ? `&body=${encodeURIComponent(summary.body)}` : ""}`
    : "";
  const smsHref = contact.phone ? `sms:${phoneDigits}${summary ? `?&body=${encodeURIComponent(summary.sms)}` : ""}` : "";

  return (
    <div className="rounded-card bg-notice-soft p-5 text-callout text-label">
      <p className="font-semibold">I couldn&apos;t send your request just now.</p>
      {hasContact ? (
        <>
          <p className="mt-1 text-label-secondary">
            Your details are still in the form below. Send the same details in one tap and I&apos;ll take it from
            there:
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {mailHref ? (
              <a
                href={mailHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent"
              >
                <Icon name="mail" className="size-4" />
                Send by email instead
              </a>
            ) : null}
            {smsHref ? (
              <a
                href={smsHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-fill px-5 font-semibold text-label"
              >
                <Icon name="chat" className="size-4" />
                Send by text
              </a>
            ) : null}
            {contact.phone ? (
              <a
                href={`tel:${phoneDigits}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-fill px-5 font-semibold text-label"
              >
                <Icon name="phone" className="size-4" />
                Call {contact.phone}
              </a>
            ) : null}
          </div>
          {contact.email ? (
            <p className="mt-3 text-footnote text-label-tertiary">
              Or email {contact.email} directly. {brand.name} never shares your details.
            </p>
          ) : null}
        </>
      ) : (
        <p className="mt-1 text-label-secondary">
          Online requests aren&apos;t connected yet, so nothing was sent and I can&apos;t see your details. Your
          answers are still in the form below.
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Fields                                                                      */
/* -------------------------------------------------------------------------- */

export interface AgeRow {
  years: number | "";
  months: number;
}

export function toChildAges(rows: AgeRow[]): ChildAge[] {
  return rows
    .filter((r) => r.years !== "")
    .map((r) => ({ years: Number(r.years), months: r.years !== "" && Number(r.years) < 2 ? r.months : 0 }));
}

/** Repeatable children's ages (years + months). Never names. */
export function ChildrenAges({
  idPrefix,
  rows,
  onChange,
  max = pricing.maxChildren,
  error,
}: {
  idPrefix: string;
  rows: AgeRow[];
  onChange: (rows: AgeRow[]) => void;
  max?: number;
  error?: string;
}) {
  const update = (i: number, patch: Partial<AgeRow>) =>
    onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <fieldset aria-describedby={`${idPrefix}-children-hint${error ? ` ${idPrefix}-children-error` : ""}`}>
      <legend className="text-callout font-semibold text-label">
        Children&apos;s ages
        <span className="text-danger" aria-hidden="true">
          {" "}
          *
        </span>
      </legend>
      <p id={`${idPrefix}-children-hint`} className="mt-1 text-footnote text-label-tertiary">
        Ages only, no names. Months help for babies and toddlers.
      </p>
      <ul className="mt-3 space-y-3">
        {rows.map((row, i) => {
          const showMonths = row.years !== "" && Number(row.years) < 2;
          return (
            <li key={i} className="flex flex-wrap items-end gap-3">
              <div className="min-w-32 flex-1">
                <label htmlFor={`${idPrefix}-child-${i}-years`} className="mb-1.5 block text-footnote text-label-secondary">
                  Child {i + 1}: years
                </label>
                <Select
                  id={`${idPrefix}-child-${i}-years`}
                  required
                  value={row.years}
                  onChange={(e) => update(i, { years: e.target.value === "" ? "" : Number(e.target.value) })}
                >
                  <option value="">Choose</option>
                  <option value={0}>Under 1</option>
                  {Array.from({ length: 17 }, (_, n) => n + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "year" : "years"}
                    </option>
                  ))}
                </Select>
              </div>
              {showMonths ? (
                <div className="min-w-32 flex-1">
                  <label
                    htmlFor={`${idPrefix}-child-${i}-months`}
                    className="mb-1.5 block text-footnote text-label-secondary"
                  >
                    and months
                  </label>
                  <Select
                    id={`${idPrefix}-child-${i}-months`}
                    value={row.months}
                    onChange={(e) => update(i, { months: Number(e.target.value) })}
                  >
                    {Array.from({ length: 12 }, (_, n) => n).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "month" : "months"}
                      </option>
                    ))}
                  </Select>
                </div>
              ) : null}
              {rows.length > 1 ? (
                <button
                  type="button"
                  onClick={() => onChange(rows.filter((_, j) => j !== i))}
                  className="inline-flex min-h-12 items-center rounded-full px-3 text-footnote font-semibold text-label-secondary hover:bg-fill"
                >
                  Remove<span className="sr-only"> child {i + 1}</span>
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
      {rows.length < max ? (
        <Button
          variant="secondary"
          className="mt-3"
          onClick={() => onChange([...rows, { years: "", months: 0 }])}
        >
          Add another child
        </Button>
      ) : (
        <p className="mt-3 text-footnote text-label-tertiary">
          Up to {max} children per booking. More than that? Tell me in the notes.
        </p>
      )}
      {error ? (
        <p id={`${idPrefix}-children-error`} className="mt-2 text-footnote font-medium text-danger">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/** Name, email and mobile. A mobile is required for bookings so I can text to confirm on the day. */
export function ContactFields({
  idPrefix,
  errors,
  nameLabel = "Your name",
  phoneRequired = true,
}: {
  idPrefix: string;
  errors: Record<string, string>;
  nameLabel?: string;
  phoneRequired?: boolean;
}) {
  const phoneHint = "I'll text to confirm. No marketing. Visiting from overseas? Include your country code.";
  return (
    <div className="space-y-3">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${idPrefix}-name`} label={nameLabel} required error={errors.parent_name}>
          <Input
            id={`${idPrefix}-name`}
            name="parent_name"
            autoComplete="given-name"
            required
            maxLength={100}
            {...describedBy(`${idPrefix}-name`, { error: errors.parent_name })}
          />
        </Field>
        <Field id={`${idPrefix}-email`} label="Email" required error={errors.email}>
          <Input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            {...describedBy(`${idPrefix}-email`, { error: errors.email })}
          />
        </Field>
        <Field
          id={`${idPrefix}-phone`}
          label="Mobile"
          required={phoneRequired}
          optional={!phoneRequired}
          error={errors.phone}
          hint={phoneHint}
          className="sm:col-span-2"
        >
          <Input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required={phoneRequired}
            maxLength={30}
            {...describedBy(`${idPrefix}-phone`, { hint: phoneHint, error: errors.phone })}
          />
        </Field>
      </div>
      <Choice name="whatsapp" label="I'd rather message on WhatsApp" hint="Handy if you're visiting from overseas." />
    </div>
  );
}

/** "whatsapp" when the family ticked it; nothing otherwise. */
export function preferredContactFrom(fd: FormData): string | undefined {
  return fd.get("whatsapp") === "on" ? "whatsapp" : undefined;
}

/**
 * "How did you hear about me?" plus, for friends and family, who referred
 * them (for the "give an hour, get an hour" credit). A ?ref= on the landing
 * URL prefills both.
 */
export function HowHeardField({ idPrefix }: { idPrefix: string }) {
  const [heard, setHeard] = useState("");
  const [referrer, setReferrer] = useState("");

  useEffect(() => {
    const ref = readAttribution().ref;
    if (ref) {
      // Read after mount: sessionStorage isn't available during server rendering.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHeard("friend_family");
      setReferrer(ref);
    }
  }, []);

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field id={`${idPrefix}-heard`} label="How did you hear about me?" optional>
        <Select id={`${idPrefix}-heard`} name="how_heard" value={heard} onChange={(e) => setHeard(e.target.value)}>
          <option value="">Choose one</option>
          {howHeardOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      </Field>
      {heard === "friend_family" ? (
        <Field
          id={`${idPrefix}-referred`}
          label="Who referred you?"
          optional
          hint={`Their first name, so you both get ${aud(pricing.referralCredit)} credit after your first paid booking.`}
        >
          <Input
            id={`${idPrefix}-referred`}
            name="referred_by"
            maxLength={100}
            value={referrer}
            onChange={(e) => setReferrer(e.target.value)}
            aria-describedby={`${idPrefix}-referred-hint`}
          />
        </Field>
      ) : null}
    </div>
  );
}

export function NotesField({ idPrefix, label = "Anything else I should know?" }: { idPrefix: string; label?: string }) {
  const hint = "Please don't include children's names or medical details here. We'll go through those privately at the handover.";
  return (
    <Field id={`${idPrefix}-notes`} label={label} optional hint={hint}>
      <Textarea
        id={`${idPrefix}-notes`}
        name="notes"
        maxLength={2000}
        rows={4}
        {...describedBy(`${idPrefix}-notes`, { hint })}
      />
    </Field>
  );
}

export function ConsentField({
  idPrefix,
  error,
  children,
}: {
  idPrefix: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Choice
        id={`${idPrefix}-consent`}
        name="consent"
        required
        label={
          <>
            {children}{" "}
            <Link href="/privacy" className="font-semibold text-accent-text underline underline-offset-2">
              Privacy policy
            </Link>
          </>
        }
        aria-describedby={error ? `${idPrefix}-consent-error` : undefined}
        aria-invalid={error ? true : undefined}
      />
      {error ? (
        <p id={`${idPrefix}-consent-error`} className="text-footnote font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Hidden from people; bots fill it in. The API silently drops those requests. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Reads a FormData string, trimmed; undefined when empty. */
export function str(fd: FormData, key: string): string | undefined {
  const v = fd.get(key);
  return typeof v === "string" && v.trim() !== "" ? v.trim() : undefined;
}
