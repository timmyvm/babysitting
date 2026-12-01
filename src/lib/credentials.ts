/**
 * Credential display rules (docs/research/trust.md §11–12).
 *
 * A credential renders as verified ONLY when:
 *   verified === true
 *   AND it has a number (insurance: issuer + coverAmount + expiry instead)
 *   AND it hasn't expired.
 * An expired credential falls back to the commitment text and logs a warning
 * at build/revalidation time. Never show an expired credential as current.
 */
import { cacheLife } from "next/cache";
import { formatMonthYear } from "@/lib/format";
import { credentials, location, melody, type Credential, type CredentialKey } from "@/site.config";

export interface CredentialStatus {
  key: CredentialKey;
  label: string;
  detail: string;
  commitment: string;
  isVerified: boolean;
  expired: boolean;
  issuer?: string;
  /** e.g. "Dec 2031" */
  expires?: string;
  /** e.g. "Dec 2026" */
  checked?: string;
  /** e.g. "Jan 2027" */
  issued?: string;
  /** Only set when verified AND showNumber. */
  number?: string;
  /** WWC only: the surname exactly as on the card (melody.lastName), once verified. */
  holderSurname?: string;
  coverAmount?: string;
  howToVerify: Credential["howToVerify"];
}

export type CredentialMap = Record<CredentialKey, CredentialStatus>;

/** Pure: resolves one credential against a given "today" (ISO YYYY-MM-DD). */
export function resolveCredential(c: Credential, todayIso: string): CredentialStatus {
  const expired = Boolean(c.expiry && c.expiry.slice(0, 10) <= todayIso);
  const hasProof =
    c.key === "insurance" ? Boolean(c.issuer && c.coverAmount && c.expiry) : Boolean(c.number);
  const isVerified = c.verified && hasProof && !expired;

  if (c.verified && expired) {
    console.warn(
      `[credentials] "${c.label}" expired on ${c.expiry}. It now renders as unverified. Renew it and update src/site.config.ts.`,
    );
  } else if (c.verified && !hasProof) {
    console.warn(
      `[credentials] "${c.label}" is marked verified but is missing ${c.key === "insurance" ? "issuer, coverAmount or expiry" : "its number"}. It renders as unverified.`,
    );
  }

  return {
    key: c.key,
    label: c.label,
    detail: c.detail,
    commitment: c.commitment,
    isVerified,
    expired,
    issuer: isVerified ? c.issuer : undefined,
    expires: isVerified ? formatMonthYear(c.expiry) : undefined,
    checked: isVerified ? formatMonthYear(c.lastChecked) : undefined,
    issued: isVerified ? formatMonthYear(c.issued) : undefined,
    number: isVerified && c.showNumber ? c.number : undefined,
    holderSurname: isVerified && c.key === "wwcc" && melody.lastName ? melody.lastName : undefined,
    coverAmount: isVerified ? c.coverAmount : undefined,
    howToVerify: c.howToVerify,
  };
}

/** Today's date in Melbourne as YYYY-MM-DD. */
function melbourneToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: location.timeZone }).format(new Date());
}

/**
 * Resolved credential statuses for Server Components.
 *
 * Reading the current date needs a cache boundary under Cache Components, so
 * this is cached and re-checked daily: an expiring credential drops to
 * "unverified" within a day, without a redeploy.
 */
export async function getCredentialStatuses(): Promise<CredentialMap> {
  "use cache";
  cacheLife("days");
  const today = melbourneToday();
  const entries = credentials.map((c) => [c.key, resolveCredential(c, today)] as const);
  return Object.fromEntries(entries) as CredentialMap;
}
