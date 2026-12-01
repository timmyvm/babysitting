import Link from "next/link";
import { DraftNotice } from "@/components/content/Notice";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui/Section";
import { formatLongDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { brand, contact, location, melody, seo } from "@/site.config";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Melody's Babysitting handles your family's details: children's ages not names, opt-in photos, and your rights under the Australian Privacy Principles.",
  path: "/privacy",
});

const updated = formatLongDate(seo.contentUpdated);

function ContactLine() {
  if (contact.email) {
    return (
      <>
        email me at <a href={`mailto:${contact.email}`}>{contact.email}</a>
        {contact.phone ? <> or call {contact.phone}</> : null}
      </>
    );
  }
  if (contact.phone) return <>call or text me on {contact.phone}</>;
  // TODO(launch): add contact.email in src/site.config.ts so privacy requests have a direct channel.
  return (
    <>
      send me a message through the <Link href="/book">booking form</Link> (say it&apos;s a privacy request in the
      notes)
    </>
  );
}

/**
 * Plain-English privacy policy framed around the Australian Privacy
 * Principles (APPs). DRAFT: have it reviewed before launch.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Privacy", path: "/privacy" }]}
        eyebrow="Privacy"
        title="Privacy policy"
        intro={
          <p>
            I collect as little as I can, keep it private and never sell it. The public booking form asks for your
            children&apos;s ages, not their names. Photos are opt-in and never posted online. This page explains what
            I collect, why, and how to see, correct or delete it.
          </p>
        }
        meta={`Last updated ${updated}.`}
      />

      <Container width="narrow" className="py-12 sm:py-16">
        <DraftNotice updated={updated} />

        <div className="prose mt-10">
          <h2>Who I am</h2>
          <p>
            {brand.name} is a small independent babysitting business in {location.city}, {location.regionName}, run
            by {melody.firstName} (&quot;I&quot;, &quot;me&quot;). I&apos;ve written this policy around the 13
            Australian Privacy Principles (APPs) in the <em>Privacy Act 1988</em> (Cth), and I follow them as good
            practice.
          </p>

          <h2>What I collect</h2>
          <h3>When you use a form on this website</h3>
          <ul>
            <li>Your first name, email address and, if you choose, your phone number and preferred contact method.</li>
            <li>Your suburb or postcode (and, if you&apos;re visiting, the area you&apos;re staying in, never a room number).</li>
            <li>Dates, times and the type of care you&apos;re asking about.</li>
            <li>
              <strong>Your children&apos;s ages only</strong>, in years and months. I never ask for children&apos;s
              names, photos or medical details on the public form.
            </li>
            <li>Anything you choose to write in the notes, and how you heard about me.</li>
            <li>For trips and the overnight-care waitlist: trip dates, region, who&apos;s minding the children and an optional budget range.</li>
            <li>Your consent, and whether you&apos;d like occasional updates (off unless you tick it).</li>
          </ul>
          <h3>Automatically</h3>
          <ul>
            <li>
              The page you first landed on, the site that referred you and any campaign tags in the link (for
              example <code>utm_source</code>). These are kept in your browser for the current tab only and sent with
              your form, so I know which pages help families find me.
            </li>
            <li>
              Your IP address, used briefly to stop spam on the booking form. It isn&apos;t saved with your request.
            </li>
            <li>My website host keeps standard technical logs (such as IP address and browser type) for security.</li>
            <li>I don&apos;t use advertising cookies or tracking pixels. If I add privacy-friendly analytics, I&apos;ll update this page first.</li>
          </ul>
          <h3>After we meet (the private handover)</h3>
          <p>
            Before your first booking we fill in a private handover: your children&apos;s first names, routines, food,
            allergies and action plans, medicines, emergency contacts, your address and access notes, and what
            you&apos;re happy for me to do (outings, photos, driving). Some of this is <strong>health information</strong>,
            which the APPs treat as sensitive. I collect it only with your consent, only because I need it to care for
            your children safely, and never through the public website form.
          </p>

          <h2>How I use it</h2>
          <ul>
            <li>To reply to you, arrange a meet-and-greet and confirm bookings.</li>
            <li>To care for your children safely and the way you&apos;ve asked.</li>
            <li>To send receipts and keep basic business records.</li>
            <li>To tell you about overnight or live-in care if you joined the waitlist, and occasional updates only if you ticked that box.</li>
            <li>To understand, in total and without names, which services and pages families are interested in.</li>
          </ul>
          <p>I don&apos;t sell, rent or trade your details, and I don&apos;t use them for advertising.</p>

          <h2>Photos of your children</h2>
          <p>
            By default I take none. If you opt in, in writing, I send photos only to you, with location turned off,
            then delete them from my phone. I never post children online, never use them in marketing and never put
            them into apps or AI tools. There are no photos of children anywhere on this website.
          </p>

          <h2>Who else sees it</h2>
          <ul>
            <li>
              <strong>Service providers</strong> who help me run the business: my website host and the database that
              stores form requests, plus my email and phone providers. They process data on my behalf. Some of them
              may store data outside Australia; where I can choose, I use an Australian region.
            </li>
            <li>
              <strong>Emergency services</strong>, such as 000 or a hospital, if a child needs help.
            </li>
            <li>
              <strong>Anyone the law requires</strong>, for example if a child&apos;s safety is at risk and I need to
              contact Child Protection or the police.
            </li>
          </ul>
          <p>Children&apos;s details never go into group chats, social media or AI tools.</p>

          <h2>How long I keep it</h2>
          <ul>
            <li>Enquiries that don&apos;t become bookings: deleted within 12 months.</li>
            <li>Handover details: deleted 12 months after your last booking, or sooner if you ask.</li>
            <li>Waitlist details: until you ask to be removed, or I stop the waitlist.</li>
            <li>Receipts and business records: as long as tax law requires.</li>
            <li>Notes about an injury or incident: kept longer if the law requires it, and I&apos;ll tell you if so.</li>
          </ul>

          <h2>How I protect it</h2>
          <p>
            The website can only add requests to the database; it can&apos;t read them back. Only I can see them,
            on accounts protected by strong passwords and two-step sign-in. Paper notes stay with me and are
            shredded when they&apos;re no longer needed.
          </p>

          <h2>Your choices and rights</h2>
          <ul>
            <li>You can use a first name only, and you don&apos;t have to give a phone number.</li>
            <li>You can ask to see the details I hold about you, and to correct them (APPs 12 and 13).</li>
            <li>You can ask me to delete your details, or to take you off the waitlist or updates list, at any time.</li>
          </ul>
          <p>
            To do any of these, <ContactLine />. I&apos;ll reply as soon as I can and within 30 days.
          </p>

          <h2>Complaints</h2>
          <p>
            If you&apos;re unhappy with how I&apos;ve handled your details, please tell me first and I&apos;ll try to
            fix it. If you&apos;re still not satisfied, you can contact the Office of the Australian Information
            Commissioner at <a href="https://www.oaic.gov.au/" target="_blank" rel="noopener noreferrer">oaic.gov.au</a>.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If I change how I handle your details, I&apos;ll update this page and the date at the top. If the change
            is significant and you&apos;re a current family or on the waitlist, I&apos;ll tell you directly.
          </p>
        </div>
      </Container>
    </>
  );
}
