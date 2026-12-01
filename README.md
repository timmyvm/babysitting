# Melody's Babysitting

The website for **Melody's Babysitting**, an independent babysitter in Melbourne: date nights, after-school care, school-holiday days, hotel babysitting for visiting families, and daytime help for grandparents while parents travel. Prices are in AUD.

It's a Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 site with an Apple-style design. Booking requests go to Supabase and/or straight to Melody's inbox by email. There's no CMS: **almost everything you'd want to change is in one config file**.

> Read `docs/BRIEF.md` before changing copy. A childcare business lives or dies on trust, so the site has hard honesty rules: no invented reviews, stars, numbers or credentials, no fake urgency, and no AI photos of Melody or children. The code enforces several of them (see "Honesty guard-rails" below).

---

## Run it

```bash
npm install
cp .env.example .env.local   # optional: the site runs without any env vars
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build. Prints a **launch checklist** of anything still missing |
| `npm start` | Serves the production build (`npm run build` first) |
| `npm run lint` | ESLint |

Next.js 16 has breaking changes from older versions. Before touching a Next API (metadata, route handlers, caching, `after`, etc.), read the matching guide in `node_modules/next/dist/docs/`.

---

## Where to edit things

| You want to change… | Edit |
| --- | --- |
| Name, contact details, Melody's bio, photo, surname, experience, languages, service suburbs, credentials, reviews links, offers, nav | **`src/site.config.ts`** |
| Any price, plan, minimum, public holiday, Founding Families terms, gift voucher, card payments on/off, hotel parking cap | **`src/data/pricing.ts`** (every price on the site, the calculator, JSON-LD and FAQs read from here) |
| Victorian school term and holiday dates | `src/data/calendar.ts` |
| Service page copy (intro, what's included, CTAs) | `src/content/services.ts` |
| FAQ answers | `src/content/faqs.ts` |
| Guides (SEO articles) | `src/content/guides/*.tsx` |
| Handover pack sections | `src/content/handover.ts` |
| Stripe Payment Links (never shown publicly) | `src/lib/payment-links.ts` |
| Summer strip and Christmas gift card dates | `season` in `src/site.config.ts` |

Look for `TODO(Melody)` and `TODO(launch)` comments: they mark every value only Melody can supply.

**Things that switch on by themselves once you fill them in:**
- `contact.email` / `contact.phone` → footer, "Prefer to talk first?", the booking fallback ("Send by email instead" / "Send by text", prefilled), "Save my number" (`/melody.vcf`) on the thanks page.
- `location.serviceAreas` + `pricing.serviceArea.baseSuburb` → "Covers Brunswick, Coburg… (about 15 km from Brunswick)" in the hero, under the booking form's suburb field, on /about and in the FAQ, plus the travel-fee line and the calculator's "outside the area" option. Until then those stay hidden.
- `melody.photo` (a real photo in `/public`) → replaces the illustrated monogram, and the hero card becomes a "Meet Melody" card.
- `melody.experience`, `melody.languages`, `references`, `testimonials` → their sections appear. Empty means hidden. **True, checkable facts only.**
- `capabilities.replyWindowHours` → "I reply within N hours" on /book, the thanks page, the hotel page and the parent's acknowledgement email.
- `reviewLinks.google` → "Read my reviews on Google" links, the FAQ answer, and the `/review` page's Google button.
- Credentials with `verified: true` and real details → "Verified" cards, the WWC card number and surname so parents can check Service Victoria, trust-strip titles change from commitments to "Check my WWC card yourself".
- `pricing.cardPayments = true` → "Card, PayID or bank transfer" everywhere.

---

## Environment variables

Copy `.env.example` to `.env.local` locally, and add the same names in Vercel → Project → Settings → Environment Variables.

| Variable | Needed? | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | One of Supabase **or** email | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | ″ | Publishable (anon) key. Safe in the browser: the table only allows inserts |
| `RESEND_API_KEY` | ″ | Resend API key. Emails Melody about every request |
| `NOTIFY_EMAIL` | with `RESEND_API_KEY` | Melody's inbox for new requests |
| `NOTIFY_FROM` | optional | Sender on a domain verified in Resend. Turns on the parent's "I've got your request" email |

How a request travels (`src/app/api/booking/route.ts`):

- **Supabase + email:** saved, then Melody is emailed after the response (a slow email never delays the parent).
- **Supabase only:** saved; Melody checks the dashboard.
- **Email only:** Melody is emailed; the parent sees success once Resend accepts it.
- **Insert fails but email works:** emailed anyway, so the lead isn't lost.
- **Neither:** the API returns 503 and the form shows the fallback. If `contact.email`/`phone` exist, the fallback offers one-tap "Send by email instead" and "Send by text" with the details prefilled. If nothing is set up at all, the form shows a "Preview only" notice (and a Vercel production build refuses to deploy, see below).

Melody's email has a one-line subject (`[Booking · FOUNDING] Date night Sat 19 Dec 7pm, 4h, 2 kids (4y, 6y), Brunswick, est $160`), every field, the estimate, attribution, and one-tap "Yes, I'm free" / "Sorry, I'm booked" replies (plus a text link when there's a mobile). Reply-to is the parent.

---

## Supabase setup (stores every request)

1. Create a free project at [supabase.com](https://supabase.com) (region: Sydney).
2. SQL Editor → run **`supabase/migrations/0001_booking_requests.sql`**, then **`0002_gift_voucher_whatsapp.sql`**, in that order. (Or `supabase db push` with the Supabase CLI.)
3. Project Settings → API → copy the URL and the publishable key into the env vars above.
4. **Where to see requests:** Table Editor → **`booking_requests_inbox`** (newest first, with the quote, Founding Families flag and referrer). Set `outcome` on `booking_requests` as you go (`contacted`, `booked`, `declined`).

Security: Row Level Security allows **insert only** for the public key. Nobody can read requests with it; only you, in the dashboard. The form collects children's ages, never names.

No-code alternative to Resend: a Supabase Database Webhook on insert (see `docs/launch/accounts-setup.md` §9).

---

## Deploy on Vercel

1. Push the repo to GitHub and import it at [vercel.com/new](https://vercel.com/new). The defaults are right (Next.js, `npm run build`).
2. Add the environment variables above (Production and Preview).
3. Add your domain (Project → Settings → Domains), then update `brand.siteUrl` in `src/site.config.ts` so canonical URLs, the sitemap, JSON-LD and `llms.txt` use it.

**The launch gate.** `src/lib/launch-checks.ts` runs on every build:

- Every build prints a "Not ready for launch yet" list of what's missing (photo, suburbs, reply window, insurance…).
- A **Vercel production build fails** while (a) the Working with Children Check or first aid isn't verified in config, or (b) requests can't reach anyone (no Supabase, no email and no contact details). Preview deployments only warn.
- For a soft launch where the site is public but you aren't taking bookings yet, set `launch.allowUnverifiedCredentials: true` in `src/site.config.ts`. Credentials still show as commitments. It doesn't bypass the contact check.

---

## Honesty guard-rails (built in)

- Credentials render as **verified only** with `verified: true` **and** real details (number, or insurer + cover + expiry), and drop back to "my commitment" automatically when they expire.
- Testimonials and references render only from config arrays that ship empty. Never stars, counts or `Review`/`AggregateRating` schema.
- The Founding Families offer has real terms, an end date and a real cap. "Places left" shows only if `showPlacesLeft` is on and you keep `householdsTaken` current. No countdowns anywhere. The offer never depends on a review.
- `/review` (not in the sitemap, noindex) gives every family the same two options, an honest Google review or a private message, with no star pre-screen and no incentive.
- The seasonal strip and the Christmas gift card show only between real dates, from config.

---

## Business card

Lives in `brand/business-card/` with its own README. Edit `card.json`, then:

```bash
cd brand/business-card
npm install
npm run build    # PDFs, SVGs and previews
npm run check    # fails until there are no placeholders and the QR code scans
```

**Note:** the card's Founding Families line still describes the old offer ("first hour free"). The website now offers **$40 off a first booking of 4+ hours**. Update `offer` in `card.json` to match before printing: the card and the site must always agree.

---

## Before launch

Work through this list, then run `npm run build` and check the launch list is empty.

**Melody's details (`src/site.config.ts`, `src/data/pricing.ts`)**
- [ ] `contact.email` and `contact.phone` (and `contact.whatsapp` if families can WhatsApp you).
- [ ] `location.serviceAreas` (up to 20 real suburbs) and `pricing.serviceArea.baseSuburb`.
- [ ] `melody.photo`: a real, recent photo in `/public` (never AI or stock). Optional `melody.introVideo` (30–60 seconds).
- [ ] `melody.lastName` exactly as on your WWC card; `melody.displayLastName` (surname or initial) for headings.
- [ ] `melody.bio`, `melody.story`, `melody.experience` (each item labelled paid, volunteer or family), `melody.languages`. True facts only.
- [ ] `capabilities.replyWindowHours`: a reply time you can really keep. `capabilities.latestFinish` if you'll do bath and bedtime blocks on Away packages.
- [ ] Check every other `capabilities` flag (pick-ups on foot, outings, free meet-and-greet) is true for you.

**Credentials (BRIEF rule 2: real details only)**
- [ ] Victorian WWC Clearance (Employee): number, expiry, `verified: true`. Required before a production deploy.
- [ ] HLTAID012 first aid and CPR: number, issue date, provider, expiry, `verified: true`. Required before a production deploy.
- [ ] Public liability insurance (insurer, cover, expiry). The hotel page shows a notice until it's verified; don't take hotel or concierge work before then.
- [ ] National Police Check and ABN, when you have them.

**Accounts and integrations**
- [ ] Supabase project and both migrations, or Resend, ideally both (sections above). Send yourself a test request.
- [ ] Everything in `docs/launch/accounts-setup.md`: Gmail, ABN and business name, Google Business Profile, Bing and Apple, Instagram and Facebook, Trustpilot, directories, booking notifications.
- [ ] `reviewLinks.google` once your Google Business Profile is verified.
- [ ] Optional: `contact.meetAndGreetCalendarUrl` (e.g. a free Cal.com link) so families can pick a video-hello time themselves.
- [ ] Optional: Stripe Payment Links in `src/lib/payment-links.ts`, then `pricing.cardPayments = true`. Launch the Date Night Club only with a subscription link.

**Reputation**
- [ ] Read `docs/launch/reputation-playbook.md`. Use `{your domain}/review` as the review link in texts, emails and end-of-booking notes.

**Domain and go-live**
- [ ] Register the domain, add it in Vercel, update `brand.siteUrl`.
- [ ] Re-check public holidays (`src/data/pricing.ts`) and school dates (`src/data/calendar.ts`) against vic.gov.au.
- [ ] Have the terms and privacy pages reviewed (they're marked as plain-English drafts).
- [ ] Update the business card's offer line, then print.
