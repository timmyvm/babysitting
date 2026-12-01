import { CheckList } from "@/components/content/CheckList";
import { DataTable } from "@/components/content/DataTable";
import { Steps } from "@/components/content/Steps";
import { ArrowLink, TextLink } from "@/components/content/TextLink";
import { CredentialCard } from "@/components/CredentialCard";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { References, ReviewsLink } from "@/components/SocialProof";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { getSafetyFaqs } from "@/content/faqs";
import { getCredentialStatuses, type CredentialMap } from "@/lib/credentials";
import { pageMetadata } from "@/lib/metadata";
import { capabilities, credentials, offers } from "@/site.config";

export const metadata = pageMetadata({
  title: "Babysitter Safety & Checks, Melbourne",
  description:
    "The checks, training and house rules behind every booking with Melody, plus how to verify a Victorian Working with Children Check yourself.",
  path: "/safety",
});

const wwccCheckerUrl =
  credentials.find((c) => c.key === "wwcc")?.howToVerify.url ??
  "https://service.vic.gov.au/services/working-with-children-check-status-checker/home";

const nevers = [
  "Leave your children alone, even for a minute.",
  "Bring anyone into your home.",
  "Post your children online.",
  capabilities.drivesChildren
    ? "Drive your children without your written OK and your car seats."
    : "Drive your children unless we've agreed it in writing.",
  "Drink, vape or smoke on the job.",
  "Keep a secret from you about your child.",
];

const ruleGroups: { title: string; icon: "person" | "shield" | "heartPulse" | "home"; rules: string[] }[] = [
  {
    title: "Who and how",
    icon: "person",
    rules: [
      ...(capabilities.soloOperator
        ? ["It's me every time. I never send a friend, a stand-in or a subcontractor."]
        : []),
      "We meet before your first booking, by video or in person.",
      "We write a handover together before the first booking, and check it again at the door every time.",
      "You can call, video call or drop in any time. Home cameras are fine; just tell me where they are.",
    ],
  },
  {
    title: "Supervision",
    icon: "shield",
    rules: [
      "Children are never left alone: not in the bath, not asleep while I \"pop out\".",
      "My phone is for your updates and emergencies, not scrolling.",
      "Around water I'm within arm's reach. I never leave a bath, even for a second, and I empty it straight after.",
      "Pools, spas and the beach only if we've agreed it in writing beforehand.",
      "Safe sleep for babies (Red Nose): on their back, in their own cot, nothing loose.",
    ],
  },
  {
    title: "Child-safe behaviour",
    icon: "heartPulse",
    rules: [
      "Respect and kindness only: no smacking, yelling, threats or food used as punishment.",
      "\"We don't keep secrets from Mum and Dad, only surprises.\" Anything that worries me, I tell you.",
      "Help with toileting, nappies, bathing and dressing only as your child needs and as you've shown me.",
      "If a child is in danger, I act: 000 for immediate danger, and Victorian Child Protection advice if a child tells me something worrying.",
    ],
  },
  {
    title: "Your home and family",
    icon: "home",
    rules: [
      "No guests, ever, and I don't open the door to anyone who isn't on your list.",
      "Photos only if you opt in, sent only to you, then deleted.",
      "Medicines only with your written instructions; I log every dose.",
      "Only food you've approved. I check labels for allergens.",
      "Every bump or worry is written down and told to you the same day.",
      "If I'm unwell, I don't come, including for 48 hours after a stomach bug.",
    ],
  },
];

function meetSteps(statuses: CredentialMap) {
  const verified = statuses.wwcc.isVerified && statuses.firstAid.isVerified;
  return [
  { title: "Tell me the basics", body: "Your dates, suburb and children's ages. No names needed yet." },
  {
    title: "Choose how",
    body: `A video call (visiting families: before you travel), or in person when I arrive ${offers.meetAndGreet.minutes} minutes early for your first booking.`,
  },
  {
    title: verified ? "Check me yourself" : "Check me before the first booking",
    body: verified
      ? "You check my photo ID and my Working with Children Check, see my first-aid certificate, and I meet the kids."
      : "Before your first booking you'll check my photo ID and my Working with Children Check, and see my first-aid certificate. I meet the kids.",
  },
  { title: "Talk through your routine", body: "We go through your routine and the handover checklist together." },
  {
    title: "No obligation",
    body: "If it feels right, book. If you like, make the first booking a short one while you're home.",
  },
  ];
}

const callTable = [
  { header: "Life-threatening emergency, fire or intruder", cells: ["000"] },
  { header: "Possible poisoning or a medicine mistake", cells: ["Poisons Information Centre, 13 11 26 (24/7)"] },
  { header: "A non-urgent health question", cells: ["NURSE-ON-CALL, 1300 60 60 24 (24/7, Victoria)"] },
  {
    header: "A child's immediate safety at risk from someone, after hours",
    cells: ["000, then the After Hours Child Protection Emergency Service, 13 12 78"],
  },
  { header: "Then", cells: ["You, then your emergency contacts"] },
];

const updates = [
  {
    header: "Date night",
    cells: ["A text when I arrive, when dinner's done and when they're asleep. Anything unusual, straight away."],
  },
  { header: "After school", cells: ["\"Got them\" at pick-up or arrival, a short note mid-afternoon, and a wrap-up when you're home."] },
  { header: "School-holiday day", cells: ["The plan in the morning, a midday check-in and a late-afternoon summary."] },
  { header: "Hotel booking", cells: ["When I arrive, when they're asleep, and anything unusual."] },
  {
    header: "While you travel",
    cells: [
      capabilities.dailyTripUpdates
        ? "A short update after every visit, at a time that suits your time zone; the carer in charge kept in the loop in person."
        : "As we agree before you fly; the carer in charge kept in the loop in person.",
    ],
  },
  { header: "Every booking", cells: ["An end-of-booking note: food, sleep, any medicines given (name, dose, time), any bumps, and mood."] },
];

const questionsToAsk = [
  "Do you hold a Victorian Working with Children Clearance? Can I check it now?",
  "What first-aid course have you done (HLTAID012?), and when did you last do CPR?",
  "Have you cared for children my child's age, and for more than one child at once?",
  "What would you do if my child had an allergic reaction or an asthma attack?",
  "Who will actually come: you every time, or someone else?",
  "What are your rules on phones, photos and social media?",
  "Do you drive children? With what car seats?",
  "How do you handle tantrums, or a child who won't go to bed?",
  "What updates will I get, and when?",
  "Can I speak to a family you've babysat for?",
  "Are you insured? Can I see the certificate of currency?",
  "What happens if you're sick or need to cancel?",
];

const redFlags = [
  "Won't show you a Working with Children Check card, or let you check it",
  "Vague about who will actually turn up",
  "Posts children online",
  "Pushes you to skip meeting first",
  "Asks to bring a friend",
  "Reviews that look copied, or come only from relatives",
];

function CredentialGrid({ statuses }: { statuses: CredentialMap }) {
  const order = ["wwcc", "firstAid", "policeCheck", "insurance", "abn"] as const;
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {order.map((key) => (
        <li key={key}>
          <CredentialCard credential={statuses[key]} />
        </li>
      ))}
    </ul>
  );
}

export default async function SafetyPage() {
  const statuses = await getCredentialStatuses();
  const faqs = getSafetyFaqs(statuses);

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Safety", path: "/safety" }]}
        eyebrow="Safety"
        title="Safety first, and you can check it"
        intro={
          <p>
            Leaving your children with someone new is a big deal. So here&apos;s exactly what I check, the rules I
            follow on every booking, and what happens if something goes wrong. Wherever I can, I&apos;ve shown you
            how to check it yourself.
          </p>
        }
      >
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2 text-callout">
            {[
              ["#checks", "Checks"],
              ["#verify-wwc", "Verify a WWC Check"],
              ["#rules", "My rules"],
              ["#emergency", "Emergencies"],
              ["#privacy", "Privacy"],
              ["#questions-to-ask", "Questions to ask"],
            ].map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-full bg-fill px-4 font-medium text-label hover:bg-fill-strong"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Section
        id="checks"
        title="Checks and credentials"
        intro="Each card shows either the real, checked details or what I commit to. Nothing here says verified until I've supplied the document and it's been checked."
      >
        <CredentialGrid statuses={statuses} />
        <ReviewsLink className="mt-6" />
        <div className="mt-10">
          <References />
        </div>
      </Section>

      <Section
        id="verify-wwc"
        tone="alt"
        title="How to verify a Working with Children Check"
        intro="This works for any babysitter in Victoria, not just me. It takes about 30 seconds."
      >
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <ol className="space-y-4">
            {[
              "Ask for the card number and surname.",
              "Open Service Victoria's WWC status checker.",
              "Enter the first 8 characters of the card number and the surname, exactly as on the card.",
              "Or scan the QR code on a digital card with the Service Victoria app. A cancelled or suspended card won't scan.",
            ].map((text, i) => (
              <li key={text} className="flex gap-4 rounded-card bg-surface p-5 shadow-card">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-callout font-semibold text-on-accent"
                >
                  {i + 1}
                </span>
                <p className="text-body text-label">
                  <span className="sr-only">Step {i + 1}: </span>
                  {text}
                </p>
              </li>
            ))}
          </ol>
          <Card tone="accent" className="self-start">
            <h3 className="text-title-3 font-semibold text-label">Check a card now</h3>
            <p className="mt-2 text-callout text-label-secondary">
              The checker shows the holder&apos;s name and whether their Check is current. A Victorian sitter should
              hold a Victorian clearance.
            </p>
            <ArrowLink href={wwccCheckerUrl} className="mt-3">
              Service Victoria WWC status checker
            </ArrowLink>
          </Card>
        </div>
      </Section>

      <Section
        id="rules"
        title="My rules on every booking"
        intro="These are true by choice, from my first booking. If any of them ever changes, it changes here first."
      >
        <Card tone="accent" className="sm:p-9">
          <h3 className="text-title-3 font-semibold text-label">I will never:</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {nevers.map((n) => (
              <li key={n} className="flex gap-2.5 text-body text-label">
                <Icon name="close" className="mt-1 size-5 shrink-0 text-accent-text" strokeWidth={2.25} />
                {n}
              </li>
            ))}
          </ul>
        </Card>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {ruleGroups.map((g) => (
            <Card key={g.title}>
              <h3 className="flex items-center gap-2.5 text-title-3 font-semibold text-label">
                <Icon name={g.icon} className="size-6 text-accent-text" />
                {g.title}
              </h3>
              <CheckList className="mt-4" items={g.rules} />
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="meet"
        tone="alt"
        title={offers.meetAndGreet.free ? "Meet first, free" : "Meet first"}
        intro={`About ${offers.meetAndGreet.minutes} minutes, one per family, before your first booking.`}
      >
        <Steps steps={meetSteps(statuses)} columns={5} />
      </Section>

      <Section
        id="handover"
        title="The handover"
        intro="Before the first booking we fill in a private handover together: routines, food, allergies and action plans, medicines, emergency contacts, house rules, and what I'm allowed to do (outings, photos, driving). Everything is off unless you say yes."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="text-title-3 font-semibold text-label">Kept private</h3>
            <p className="mt-2 text-callout text-label-secondary">
              The handover is sent privately after we meet, never through the public booking form, and deleted when
              you ask.
            </p>
          </Card>
          <Card>
            <h3 className="text-title-3 font-semibold text-label">Going away?</h3>
            <p className="mt-2 text-callout text-label-secondary">
              For trips, there&apos;s a longer version for the grandparents or relatives minding the kids.
            </p>
            <ArrowLink href="/printables/handover-pack" className="mt-2">
              Printable handover pack
            </ArrowLink>
          </Card>
        </div>
      </Section>

      <Section id="emergency" tone="alt" title="If something goes wrong">
        <Card className="sm:p-9">
          <p className="text-body text-label">
            If anything serious happens, I give first aid and call <strong>000</strong> first, then you, then your
            emergency contacts. I follow your child&apos;s allergy or asthma action plan. For a possible poisoning I
            call the <strong>Poisons Information Centre (13 11 26)</strong>, and for non-urgent health questions{" "}
            <strong>NURSE-ON-CALL (1300 60 60 24)</strong>. Your children are never left alone: if one child needs
            hospital, the others come with me or stay with your emergency contact. You get a written note the same day
            about anything that happened, even a small bump.
          </p>
        </Card>
        <h3 className="mt-10 mb-4 text-title-3 font-semibold text-label">Who I call for what</h3>
        <DataTable caption="Who I call for what" columns={["Situation", "Who I call"]} rows={callTable} minWidth="30rem" />
      </Section>

      <Section
        id="updates"
        title="Updates while you're out"
        intro="We agree how much you'd like to hear at the meet-and-greet. These are the defaults. Photos only if you've opted in."
      >
        <DataTable caption="Default updates by booking type" columns={["Booking", "What you hear"]} rows={updates} minWidth="30rem" />
      </Section>

      <Section id="privacy" tone="alt" title="Your family's privacy">
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CheckList
              icon="lock"
              items={[
                "The public booking form asks for children's ages, never names, photos or medical details.",
                "The handover is private, kept access-controlled, and deleted when you ask.",
                "Children's details never go into group chats, social media or AI tools.",
              ]}
            />
          </Card>
          <Card>
            <CheckList
              icon="lock"
              items={[
                "Photos are opt-in, sent only to you with location turned off, then deleted from my phone.",
                "I never post children online or use them in marketing.",
                "There are no photos of children anywhere on this website.",
              ]}
            />
          </Card>
        </div>
        <p className="mt-6">
          <ArrowLink href="/privacy">Read the privacy policy</ArrowLink>
        </p>
      </Section>

      <Section
        id="questions-to-ask"
        title="Questions to ask any babysitter"
        intro="Use these with anyone you're considering, including me. A good sitter will be glad you asked."
      >
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <Card>
            <ol className="list-decimal space-y-2.5 pl-5 text-callout text-label marker:text-label-tertiary">
              {questionsToAsk.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </Card>
          <Card tone="plain" className="self-start">
            <h3 className="text-title-3 font-semibold text-label">Red flags</h3>
            <CheckList className="mt-4" icon="info" tone="muted" items={redFlags} />
          </Card>
        </div>
        <p className="mt-6 text-callout text-label-secondary">
          Want to check a card first? Use the{" "}
          <TextLink href={wwccCheckerUrl}>Service Victoria WWC status checker</TextLink>.
        </p>
      </Section>

      <Section id="faq" tone="alt" width="narrow" title="Safety questions">
        <Faq items={faqs} schema />
      </Section>

      <CtaBanner
        title="Meet me and check it yourself"
        body={`Bring your questions. ${statuses.wwcc.isVerified ? "My Working with Children Check details are above, so you can look them up before we even meet" : "You'll check my ID and Working with Children Check before your first booking"}${offers.meetAndGreet.free ? ", and the video hello is free" : ""}.`}
        primary={{
          label: offers.meetAndGreet.free ? "Free video hello" : "Video hello",
          href: "/book?type=meet_and_greet",
        }}
        secondary={{ label: "Check my dates", href: "/book?type=booking" }}
      />
    </>
  );
}
