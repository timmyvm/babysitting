import { Icon } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { brand, contact, melody, reviewLinks } from "@/site.config";

export const metadata = pageMetadata({
  title: "Leave feedback",
  description: `Tell ${melody.firstName} how your booking went: an honest Google review, or a private message.`,
  path: "/review",
  noIndex: true,
});

/**
 * /review: the short link printed on end-of-booking notes and texted the
 * morning after a first booking (docs/launch/reputation-playbook.md §5).
 *
 * Same two equal options for every family. No star pre-screen, no incentive,
 * no suggested wording: that would be review gating, which Google and
 * Trustpilot ban. Not in the sitemap; noindex.
 */
export default function ReviewPage() {
  const mailto = contact.email
    ? `mailto:${contact.email}?subject=${encodeURIComponent(`Feedback for ${brand.name}`)}`
    : "";
  const optionClasses =
    "flex min-h-14 items-center justify-between gap-3 rounded-card bg-surface px-6 py-4 text-body font-semibold text-label shadow-card transition-shadow hover:shadow-raised";

  return (
    <Container width="narrow" className="py-16 sm:py-24">
      <h1 className="text-title-1 font-semibold text-label sm:text-display">How did it go?</h1>
      <p className="mt-5 text-body text-label-secondary sm:text-[1.1875rem]">
        Thank you for trusting me with your family. I&apos;m new and independent, so honest feedback, good or bad,
        is how I get better and how other parents decide. Whatever you choose is fine, and it makes no difference to
        your bookings or your rate.
      </p>

      {reviewLinks.google || mailto ? (
        <ul className="mt-10 space-y-4">
          {reviewLinks.google ? (
            <li>
              <a href={reviewLinks.google} target="_blank" rel="noopener noreferrer" className={optionClasses}>
                Leave an honest Google review
                <Icon name="external" className="size-5 text-label-tertiary" />
              </a>
            </li>
          ) : null}
          {mailto ? (
            <li>
              <a href={mailto} className={optionClasses}>
                Or tell me privately
                <Icon name="mail" className="size-5 text-label-tertiary" />
              </a>
            </li>
          ) : null}
        </ul>
      ) : null}

      {!reviewLinks.google ? (
        <Card tone="plain" className="mt-8">
          <p className="text-callout text-label-secondary">
            My Google review page is coming soon. {mailto ? "Until then, a private message is perfect." : ""}
          </p>
        </Card>
      ) : null}

      <p className="mt-8 text-callout text-label-secondary">
        Please don&apos;t include children&apos;s names.
      </p>
    </Container>
  );
}
