/**
 * Which integrations are switched on, from env vars. No imports, so it's safe
 * to use anywhere on the server (including the launch checks).
 */

/** True when both public Supabase env vars are set (inlined at build time). */
export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

/**
 * Email notification settings (server only). See .env.example.
 *
 *   RESEND_API_KEY  Resend API key (https://resend.com, free tier is plenty).
 *   NOTIFY_EMAIL    Where Melody receives new requests.
 *   NOTIFY_FROM     Optional sender on a domain verified in Resend, e.g.
 *                   "Melody's Babysitting <bookings@yourdomain.com.au>".
 *                   Without it, Resend's test sender is used, which can only
 *                   email the Resend account owner, so the parent's
 *                   acknowledgement is skipped.
 */

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL);
}

export function emailSettings() {
  const apiKey = process.env.RESEND_API_KEY ?? "";
  const notifyEmail = process.env.NOTIFY_EMAIL ?? "";
  const customFrom = process.env.NOTIFY_FROM?.trim() ?? "";
  return {
    apiKey,
    notifyEmail,
    from: customFrom || "Melody's Babysitting <onboarding@resend.dev>",
    /** Parents can only be emailed from a verified domain. */
    canEmailParents: Boolean(customFrom),
  };
}
