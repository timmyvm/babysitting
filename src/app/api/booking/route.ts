/**
 * POST /api/booking
 *
 * Receives booking, meet-and-greet, membership and waitlist requests,
 * inserts them into Supabase (public.booking_requests, insert-only RLS) and
 * emails Melody (src/lib/notify.ts) so a request never sits unseen.
 *
 * Either service alone is enough for a request to arrive:
 * - Supabase + email: insert, then email after the response.
 * - Supabase only: insert (Melody checks the dashboard).
 * - Email only: email Melody; 201 once Resend accepts it.
 * - Insert fails but email works: email, so the lead isn't lost.
 *
 * Responses:
 *   201 { ok: true }
 *   400 { ok: false, message }                  bad JSON
 *   413 { ok: false, message }                  body too large
 *   422 { ok: false, errors: { field: msg } }   validation failed
 *   429 { ok: false, message }                  too many requests
 *   503 { ok: false, fallback: true }           neither Supabase nor email configured
 *   502 { ok: false, fallback: true }           insert (and email) failed
 * The form keeps the family's details on screen and shows other ways to get
 * in touch whenever `fallback` is true.
 */
import { after } from "next/server";
import { bookingRequestSchema, estimateFor, fieldErrors, toRows } from "@/lib/booking-schema";
import type { BookingResponse } from "@/lib/booking-options";
import { isEmailConfigured } from "@/lib/env";
import { notifyNewRequest } from "@/lib/notify";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { BOOKING_TABLE, getSupabase } from "@/lib/supabase";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };
/** Hidden field real people never fill in. */
const HONEYPOT_FIELD = "website";

function json(body: BookingResponse, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers });
}

export async function POST(request: Request) {
  const limited = rateLimit(clientKey(request.headers), RATE_LIMIT, Date.now());
  if (!limited.allowed) {
    return json(
      { ok: false, message: "Too many requests. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limited.retryAfterSeconds) },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, message: "That request is too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, message: "Something went wrong sending the form. Please try again." }, 400);
  }

  // Bots fill in every field. Pretend it worked and store nothing.
  if (body && typeof body === "object" && HONEYPOT_FIELD in body) {
    const trap = (body as Record<string, unknown>)[HONEYPOT_FIELD];
    if (typeof trap === "string" && trap.trim() !== "") return json({ ok: true }, 201);
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, errors: fieldErrors(parsed.error) }, 422);
  }

  const input = parsed.data;
  const rows = toRows(input);
  const estimate = estimateFor(input);
  const supabase = getSupabase();
  const emailOn = isEmailConfigured();

  if (!supabase && !emailOn) {
    return json({ ok: false, fallback: true }, 503);
  }

  if (!supabase) {
    // Email-only set-up: the request has arrived once Resend accepts it.
    const sent = await notifyNewRequest(input, rows, estimate);
    return sent ? json({ ok: true }, 201) : json({ ok: false, fallback: true }, 502);
  }

  const { error } = await supabase.from(BOOKING_TABLE).insert(rows);
  if (error) {
    // Log the code only: never log families' details.
    console.error(`[api/booking] insert failed: ${error.code ?? "unknown"}`);
    if (emailOn && (await notifyNewRequest(input, rows, estimate))) return json({ ok: true }, 201);
    return json({ ok: false, fallback: true }, 502);
  }

  // Saved. Email after the response so a slow or failed email never delays or breaks the 201.
  if (emailOn) after(() => notifyNewRequest(input, rows, estimate));

  return json({ ok: true }, 201);
}
