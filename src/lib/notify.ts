/**
 * New-request emails via the Resend REST API (server only).
 *
 * 1. To Melody (NOTIFY_EMAIL): a one-line subject she can triage from her
 *    lock screen, every field, the estimate, and one-tap reply links.
 *    reply_to is the parent, so "Reply" just works.
 * 2. To the parent: a short acknowledgement (only when NOTIFY_FROM is a
 *    verified sending domain; Resend's test sender can't email strangers).
 *
 * Skipped silently when RESEND_API_KEY or NOTIFY_EMAIL is missing. Failures
 * are logged by status code only: never families' details.
 */
import { aud } from "@/data/pricing";
import type { BookingRequestInput, BookingRequestRow } from "@/lib/booking-schema";
import { emailSettings, isEmailConfigured } from "@/lib/env";
import type { Estimate } from "@/lib/estimate";
import { paymentLinkFor } from "@/lib/payment-links";
import { plainSummary, subjectLine, whenLabel, type SummaryInput } from "@/lib/request-summary";
import { brand, capabilities, contact, melody, offers } from "@/site.config";

const RESEND_URL = "https://api.resend.com/emails";
const TIMEOUT_MS = 8_000;

interface EmailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

async function sendEmail(message: EmailMessage): Promise<boolean> {
  const { apiKey, from } = emailSettings();
  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error(`[notify] email failed: HTTP ${res.status}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`[notify] email failed: ${error instanceof Error ? error.name : "unknown error"}`);
    return false;
  }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function mailto(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function smsLink(phone: string, body: string): string {
  return `sms:${phone.replace(/[^\d+]/g, "")}?&body=${encodeURIComponent(body)}`;
}

function summaryInput(input: BookingRequestInput, row: BookingRequestRow): SummaryInput {
  const d = row.details as Record<string, unknown>;
  return {
    request_type: row.request_type,
    service: row.service,
    plan: row.plan,
    preferred_date: row.preferred_date,
    start_time: row.start_time,
    hours: row.hours,
    trip_start: (d.trip_start as string | undefined) ?? null,
    trip_end: (d.trip_end as string | undefined) ?? null,
    children_ages: row.children_ages,
    suburb: row.suburb,
    parent_name: row.parent_name,
    phone: row.phone,
    offer: "offer" in input ? (input.offer ?? null) : null,
    notes: row.notes,
  };
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

/** Email to Melody about one or more rows from the same request. */
function melodyEmail(input: BookingRequestInput, rows: BookingRequestRow[], estimate: Estimate | null): EmailMessage {
  const { notifyEmail } = emailSettings();
  const main = rows[0];
  const s = summaryInput(input, main);
  const when = whenLabel(s) || "the date you asked about";
  const name = firstName(main.parent_name);
  const quoteSentence = estimate ? ` The estimate is ${estimate.summary}.` : "";

  const yesBody = `Hi ${name},\n\nThanks for your request. Good news: I'm free (${when}).${quoteSentence}\n\nNext step: a free ${offers.meetAndGreet.minutes}-minute video hello, so you can meet me and ask anything. What times suit you?\n\nNothing is booked or charged until we've both confirmed in writing.\n\n${melody.firstName}\n${brand.name}`;
  const noBody = `Hi ${name},\n\nThank you so much for asking. I'm sorry, I'm already booked (${when}). If another date works, reply with it and I'll check straight away.\n\n${melody.firstName}\n${brand.name}`;
  const replySubject = `Re: your babysitting request (${when})`;
  const yes = mailto(main.email, replySubject, yesBody);
  const no = mailto(main.email, replySubject, noBody);
  const sms = main.phone ? smsLink(main.phone, `Hi ${name}, it's ${melody.firstName} from ${brand.name}. Thanks for your request for ${when}. `) : "";

  const payLink = paymentLinkFor(main.plan, main.service);
  const extra = rows.length > 1 ? "\n\nAlso filed: a daytime holiday-cover quote for the same dates (from the waitlist form)." : "";
  const fields = rows.map((r, i) => `--- Request ${i + 1} (${r.request_type}) ---\n${JSON.stringify(r, null, 2)}`).join("\n\n");
  const text = [
    plainSummary(s, estimate),
    `Email: ${main.email}`,
    extra.trim(),
    "",
    `Yes, I'm free: ${yes}`,
    `Sorry, I'm booked: ${no}`,
    sms ? `Text them: ${sms}` : "",
    payLink ? `Payment link to paste once you've confirmed: ${payLink}` : "",
    "",
    "All fields (children's ages only, never names):",
    fields,
  ]
    .filter((line) => line !== "")
    .join("\n");

  const link = (href: string, label: string) =>
    `<a href="${escapeHtml(href)}" style="display:inline-block;margin:4px 8px 4px 0;padding:10px 16px;border-radius:999px;background:#0a5c53;color:#fff;text-decoration:none;font-weight:600">${escapeHtml(label)}</a>`;
  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:15px;line-height:1.5;color:#1d1d1f">
<pre style="font-family:inherit;white-space:pre-wrap;margin:0 0 12px">${escapeHtml(plainSummary(s, estimate))}\nEmail: ${escapeHtml(main.email)}${escapeHtml(extra)}</pre>
<p>${link(yes, "Yes, I'm free: here's how we confirm")}${link(no, "Sorry, I'm booked that night")}${sms ? link(sms, "Text them") : ""}</p>
${estimate ? `<p style="color:#555">Estimate: ${estimate.lines.map((l) => `${escapeHtml(l.label)} ${l.amount < 0 ? "−" : ""}${aud(Math.abs(l.amount))}`).join(" + ")} = <strong>${aud(estimate.total)}</strong>${estimate.per ? ` ${estimate.per}` : ""}</p>` : ""}
${payLink ? `<p style="color:#555">Payment link to paste once you've confirmed: ${escapeHtml(payLink)}</p>` : ""}
<details><summary>All fields</summary><pre style="font-size:12px;white-space:pre-wrap">${escapeHtml(fields)}</pre></details>
</div>`;

  return { to: notifyEmail, subject: subjectLine(s, estimate), text, html, replyTo: main.email };
}

/** Short acknowledgement to the parent. */
function parentEmail(input: BookingRequestInput, row: BookingRequestRow): EmailMessage {
  const { notifyEmail } = emailSettings();
  const replyFrom = contact.email || notifyEmail;
  const name = firstName(row.parent_name);
  const window = capabilities.replyWindowHours ? ` within ${capabilities.replyWindowHours} hours` : "";
  const isWaitlist = row.request_type === "waitlist";
  const lines = [
    `Hi ${name},`,
    "",
    isWaitlist
      ? "Thanks for joining the waitlist for overnight and live-in care. It isn't available yet and I can't promise when it will be, but you'll hear before anyone else."
      : `Thanks for your request. I'll read it myself and reply personally${window} from ${replyFrom}. If you don't see it, please check your spam folder.`,
    "",
    isWaitlist ? "" : "Nothing is booked or charged until we've both confirmed in writing.",
    "",
    "Here's what you sent (children's ages only):",
    plainSummary(summaryInput(input, row)),
    "",
    `${melody.firstName}`,
    `${brand.name} · ${brand.siteUrl}`,
  ].filter((line, i, all) => !(line === "" && all[i - 1] === ""));
  const text = lines.join("\n");
  return {
    to: row.email,
    subject: isWaitlist ? `You're on the waitlist (${brand.name})` : `Thanks, I've got your request (${brand.name})`,
    text,
    html: `<pre style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:15px;line-height:1.5;white-space:pre-wrap;color:#1d1d1f">${escapeHtml(text)}</pre>`,
    replyTo: replyFrom,
  };
}

/**
 * Sends the emails for a new request. Resolves true when Melody's email was
 * accepted by Resend (so a lead isn't lost), false otherwise. Never throws.
 */
export async function notifyNewRequest(
  input: BookingRequestInput,
  rows: BookingRequestRow[],
  estimate: Estimate | null,
): Promise<boolean> {
  if (!isEmailConfigured() || !rows.length) return false;
  const sent = await sendEmail(melodyEmail(input, rows, estimate));
  if (emailSettings().canEmailParents) {
    await sendEmail(parentEmail(input, rows[0]));
  }
  return sent;
}
