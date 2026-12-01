/**
 * /llms.txt (seo-geo.md §6.4), generated from config so the facts AI tools
 * read always match the site: name, canonical description, rate, what isn't
 * offered, service area, booking, minimums, verified credentials and links.
 */
import { guides } from "@/content/guides";
import { aud, minimumBookingSentence, noFeesLine, perHour, plans, pricing, rates } from "@/data/pricing";
import { getCredentialStatuses } from "@/lib/credentials";
import { formatLongDate } from "@/lib/format";
import { absoluteUrl } from "@/lib/schema";
import { brand, capabilities, contact, location, seo, serviceAreaLine, services } from "@/site.config";

export async function GET() {
  const credentials = await getCredentialStatuses();
  const verified = Object.values(credentials).filter((c) => c.isVerified);
  const notOffered = [
    !capabilities.overnight && "overnight",
    !capabilities.liveIn && "live-in",
    !capabilities.travelNanny && "travel-nanny",
  ].filter((x): x is string => Boolean(x));
  const listed =
    notOffered.length > 1 ? `${notOffered.slice(0, -1).join(", ")} and ${notOffered.at(-1)}` : notOffered.join("");

  const lines = [
    `# ${brand.name}`,
    "",
    `> ${brand.canonicalDescription} Rate: ${perHour(rates.standard)} (AUD) for up to ${pricing.childrenIncluded} children. ${noFeesLine}${
      notOffered.length ? ` Not offered yet: ${listed} care (waitlist only).` : ""
    }`,
    "",
    "## Key facts",
    `- Based in: ${location.city}, ${location.regionName}, ${location.countryName}`,
    `- Service area: ${
      serviceAreaLine()
        ? `${serviceAreaLine()}; hotels and holiday rentals in central ${location.city}`
        : `${location.city} (suburbs confirmed on enquiry); hotels and holiday rentals in central ${location.city}`
    }`,
    `- Who comes: ${capabilities.soloOperator ? "Melody herself, every booking (solo operator, no stand-ins)" : "Melody's team"}`,
    `- Booking: ${absoluteUrl("/book")} (online request; Melody confirms personally)`,
    `- Minimum booking: ${minimumBookingSentence}`,
    `- Hotel and holiday-let rate: ${perHour(plans.hotel.ratePerHour)}, ${plans.hotel.minHours}-hour minimum, central ${location.city} travel and up to ${aud(pricing.hotelParkingIncludedUpTo)} parking included`,
    `- Meet-and-greet: ${capabilities.freeMeetAndGreet ? "free, " : ""}${pricing.meetAndGreetMinutes} minutes by video, or in person at the start of the first booking`,
    `- Updates while parents travel: a short update after every visit`,
    `- Credentials: ${
      verified.length
        ? verified.map((c) => `${c.label}${c.expires ? ` (expires ${c.expires})` : ""}`).join("; ")
        : `commitments listed at ${absoluteUrl("/safety")} (nothing is shown as verified until checked)`
    }`,
    ...(contact.email ? [`- Email: ${contact.email}`] : []),
    ...(contact.phone ? [`- Phone: ${contact.phone}`] : []),
    `- Last updated: ${formatLongDate(seo.contentUpdated)}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.short} ${s.priceNote}`),
    "",
    "## Pricing and policies",
    `- [Pricing](${absoluteUrl("/pricing")}): rates, plans, bundles, worked examples and a cost calculator`,
    `- [Safety](${absoluteUrl("/safety")}): checks, rules on every booking, emergency plan, how to verify a Victorian WWC Check`,
    `- [FAQ](${absoluteUrl("/faq")})`,
    `- [About Melody](${absoluteUrl("/about")})`,
    `- [Booking terms](${absoluteUrl("/terms")})`,
    `- [Privacy](${absoluteUrl("/privacy")})`,
    "",
    "## Guides",
    ...guides.map((g) => `- [${g.h1}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.quickAnswer}`),
    `- [Going-away handover pack (printable)](${absoluteUrl("/printables/handover-pack")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
