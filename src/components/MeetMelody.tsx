import Image from "next/image";
import { Icon } from "@/components/icons";
import { ArrowLink } from "@/components/content/TextLink";
import { ReviewsLink } from "@/components/SocialProof";
import { cn } from "@/lib/cn";
import { brand, melody, melodyDisplayName, serviceAreaLine, type ExperienceItem } from "@/site.config";

const kindLabel: Record<ExperienceItem["kind"], string> = {
  paid: "Paid",
  volunteer: "Volunteer",
  family: "Family",
};

/** Melody's real photo once supplied; an illustrated monogram until then (BRIEF rule 4: never AI or stock). */
export function Portrait({ size = "lg" }: { size?: "md" | "lg" }) {
  const dims = size === "lg" ? "size-40 sm:size-48" : "size-28 sm:size-32";
  if (melody.photo) {
    return (
      <Image
        src={melody.photo}
        alt={`${melody.firstName}, the babysitter behind ${brand.name}`}
        width={320}
        height={320}
        className={cn(dims, "rounded-full object-cover shadow-raised")}
      />
    );
  }
  return (
    <figure className="flex flex-col items-center gap-3">
      <svg
        viewBox="0 0 160 160"
        role="img"
        aria-label={`Illustrated monogram for ${melody.firstName}`}
        className={cn(dims, "rounded-full shadow-raised")}
      >
        <defs>
          <linearGradient id={`portrait-${size}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0a5c53" />
            <stop offset="100%" stopColor="#128a7c" />
          </linearGradient>
        </defs>
        <circle cx="80" cy="80" r="80" fill={`url(#portrait-${size})`} />
        <circle cx="122" cy="40" r="14" fill="#ffffff" opacity="0.14" />
        <path
          d="M48 112V54l32 34 32-34v58"
          fill="none"
          stroke="#ffffff"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <figcaption className="max-w-48 text-center text-footnote text-label-tertiary">
        Illustration, not a photo. My real photo is on its way.
      </figcaption>
    </figure>
  );
}

/** True facts only, from config. Empty lists render nothing. */
export function MelodyFacts({ className }: { className?: string }) {
  const area = serviceAreaLine();
  const facts: { icon: "mapPin" | "globe" | "person"; text: string }[] = [
    ...(area ? [{ icon: "mapPin" as const, text: `${area}.` }] : []),
    ...(melody.languages.length ? [{ icon: "globe" as const, text: `Speaks ${melody.languages.join(" and ")}.` }] : []),
  ];
  if (!facts.length && !melody.experience.length) return null;
  return (
    <div className={className}>
      {facts.length ? (
        <ul className="space-y-2 text-callout text-label">
          {facts.map((f) => (
            <li key={f.text} className="flex gap-2.5">
              <Icon name={f.icon} className="mt-0.5 size-4.5 shrink-0 text-accent-text" />
              {f.text}
            </li>
          ))}
        </ul>
      ) : null}
      {melody.experience.length ? (
        <div className={facts.length ? "mt-5" : undefined}>
          <h3 className="text-callout font-semibold text-label">My experience with children</h3>
          <ul className="mt-2 space-y-2 text-callout text-label-secondary">
            {melody.experience.map((e) => (
              <li key={e.text} className="flex flex-wrap items-baseline gap-x-2">
                <span className="rounded-full bg-fill px-2 py-0.5 text-footnote font-semibold text-label">
                  {kindLabel[e.kind]}
                </span>
                {e.text}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** "Meet Melody": photo slot, first-person bio and true facts. Home page and /about. */
export function MeetMelody({ showAboutLink = true }: { showAboutLink?: boolean }) {
  return (
    <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12">
      <div className="flex justify-center">
        <Portrait />
      </div>
      <div>
        <p className="text-title-2 font-semibold text-label">Hi, I&apos;m {melodyDisplayName}.</p>
        <p className="mt-3 text-body text-label-secondary sm:text-[1.1875rem] sm:leading-relaxed">{melody.bio}</p>
        {melody.introVideo ? (
          <video
            src={melody.introVideo}
            controls
            preload="none"
            playsInline
            className="mt-5 w-full max-w-md rounded-card shadow-card"
            aria-label={`A short hello from ${melody.firstName}`}
          />
        ) : null}
        <MelodyFacts className="mt-5" />
        <div className="mt-4 flex flex-wrap gap-x-6">
          {showAboutLink ? <ArrowLink href="/about">More about me</ArrowLink> : null}
          <ReviewsLink />
        </div>
      </div>
    </div>
  );
}
