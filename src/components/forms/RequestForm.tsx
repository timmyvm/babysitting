"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/Form";
import { requestTypeLabels, REQUEST_TYPES, type RequestType } from "@/lib/booking-options";
import { BookingForm, type BookingInitial } from "./BookingForm";
import { WaitlistForm } from "./WaitlistForm";

export interface RequestInitial extends Omit<BookingInitial, "type"> {
  type: RequestType;
}

/**
 * /book: choose what you'd like, then the matching form. Preselected from ?type=.
 * `preview`: nothing is connected yet (no Supabase, no email, no contact
 * details). Only possible outside a production deploy, because the launch
 * checks stop that build; the form still renders so it can be reviewed.
 */
export function RequestForm({ initial, preview = false }: { initial: RequestInitial; preview?: boolean }) {
  const [type, setType] = useState<RequestType>(initial.type);

  return (
    <div className="space-y-8">
      {preview ? (
        <p role="note" className="rounded-tile border border-notice/30 bg-notice-soft p-4 text-callout text-label">
          <strong className="font-semibold">Preview only.</strong> This form isn&apos;t connected yet, so requests
          can&apos;t reach Melody. Set up Supabase or email notifications, or add contact details, before launch (see
          the README).
        </p>
      ) : null}
      <SegmentedControl<RequestType>
        name="request_type"
        legend="What would you like to do?"
        value={type}
        onChange={setType}
        options={REQUEST_TYPES.map((t) => ({ value: t, label: requestTypeLabels[t] }))}
      />
      {type === "waitlist" ? (
        <WaitlistForm />
      ) : (
        <BookingForm key={type} type={type} initial={{ ...initial, type }} />
      )}
    </div>
  );
}
