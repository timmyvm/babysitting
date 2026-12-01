/**
 * Launch readiness checks, run once per build/server process from the root
 * layout (src/app/layout.tsx).
 *
 * - On a Vercel PRODUCTION build (VERCEL_ENV === "production"), "blockers"
 *   fail the build with a clear message, so the live site can never ask
 *   parents to trust credentials that aren't there, or take requests that
 *   reach nobody.
 * - Everywhere else (local builds, Vercel previews) they print as warnings.
 *
 * Nothing here reads the clock, so it's safe at module scope under Cache
 * Components. Expiry dates are handled at render time by src/lib/credentials.ts.
 */
import { pricing } from "@/data/pricing";
import { isEmailConfigured, isSupabaseConfigured } from "@/lib/env";
import { capabilities, contact, credentials, launch, location, melody, type Credential } from "@/site.config";

export interface LaunchIssue {
  level: "blocker" | "warning";
  message: string;
}

function hasProof(c: Credential): boolean {
  return c.key === "insurance" ? Boolean(c.issuer && c.coverAmount && c.expiry) : Boolean(c.number);
}

function isVerified(key: Credential["key"]): boolean {
  const c = credentials.find((x) => x.key === key);
  return Boolean(c && c.verified && hasProof(c));
}

/** Every launch issue for the current config and environment. Pure apart from reading env vars. */
export function launchIssues(): LaunchIssue[] {
  const issues: LaunchIssue[] = [];
  const credentialLevel = launch.allowUnverifiedCredentials ? "warning" : "blocker";

  if (!isVerified("wwcc")) {
    issues.push({
      level: credentialLevel,
      message:
        "The Working with Children Check isn't verified. Add the card number, expiry and verified: true in src/site.config.ts (credentials), plus melody.lastName exactly as on the card.",
    });
  } else if (!melody.lastName) {
    issues.push({
      level: "warning",
      message: "melody.lastName is empty, so parents can't run the Service Victoria WWC check from the site.",
    });
  }
  if (!isVerified("firstAid")) {
    issues.push({
      level: credentialLevel,
      message:
        "HLTAID012 first aid isn't verified. Add the certificate number, issue date, provider and verified: true in src/site.config.ts (credentials).",
    });
  }

  const requestsArrive = isSupabaseConfigured() || isEmailConfigured();
  const hasContact = Boolean(contact.email || contact.phone);
  if (!requestsArrive && !hasContact) {
    issues.push({
      level: "blocker",
      message:
        "Booking requests can't reach anyone: set the Supabase env vars or RESEND_API_KEY + NOTIFY_EMAIL, or add contact.email / contact.phone in src/site.config.ts.",
    });
  } else if (!hasContact) {
    issues.push({
      level: "warning",
      message: "contact.email and contact.phone are empty, so families have no fallback if the form fails.",
    });
  }
  if (isSupabaseConfigured() && !isEmailConfigured()) {
    issues.push({
      level: "warning",
      message:
        "Requests are saved to Supabase but nothing notifies Melody. Set RESEND_API_KEY and NOTIFY_EMAIL (see .env.example), or add a Supabase database webhook.",
    });
  }

  if (!location.serviceAreas.length || !pricing.serviceArea.baseSuburb.trim()) {
    issues.push({
      level: "warning",
      message:
        "Service area isn't set: fill location.serviceAreas (src/site.config.ts) and pricing.serviceArea.baseSuburb (src/data/pricing.ts).",
    });
  }
  if (!melody.photo) {
    issues.push({ level: "warning", message: "melody.photo is empty. Add a real, recent photo of Melody (never AI or stock)." });
  }
  if (capabilities.replyWindowHours === null) {
    issues.push({
      level: "warning",
      message: "capabilities.replyWindowHours is null, so the site gives no reply time. Set one Melody can keep.",
    });
  }
  if (!isVerified("insurance")) {
    issues.push({
      level: "warning",
      message: "Public liability insurance isn't verified. The hotel page shows a notice until it is (trust.md: before hotel work).",
    });
  }
  return issues;
}

const FLAG = Symbol.for("melodys-babysitting.launch-checks");

/**
 * Prints warnings once per process and, on a Vercel production build, throws
 * on blockers so the deploy fails before anything goes live.
 */
export function enforceLaunchChecks(): void {
  const g = globalThis as unknown as Record<symbol, boolean>;
  if (g[FLAG]) return;
  g[FLAG] = true;

  const issues = launchIssues();
  if (!issues.length) return;

  const isProductionDeploy = process.env.VERCEL_ENV === "production";
  const blockers = issues.filter((i) => i.level === "blocker");

  if (process.env.NODE_ENV === "production" || isProductionDeploy) {
    const lines = issues.map((i) => `  - [${i.level === "blocker" ? "BLOCKER" : "warning"}] ${i.message}`);
    console.warn(`\n[launch] Not ready for launch yet:\n${lines.join("\n")}\n  See "Before launch" in README.md.\n`);
  }

  if (isProductionDeploy && blockers.length) {
    throw new Error(
      `[launch] Production build stopped: ${blockers.map((b) => b.message).join(" ")} ` +
        `(Soft launch without bookings? Set launch.allowUnverifiedCredentials in src/site.config.ts. It doesn't bypass the contact check.)`,
    );
  }
}
