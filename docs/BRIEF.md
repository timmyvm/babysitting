# Melody's Babysitting — Project Brief (single source of truth for every agent)

## Who / what
- **Client:** Melody, a solo babysitter just starting out. She wants bookings fast, a real reputation, and maximum income for sensible effort.
- **Market (working assumption, config-driven):** Melbourne, Victoria, Australia. Currency **AUD**. All location strings live in `src/site.config.ts` so they can be changed in one place.
- **Headline rate:** **$40/hour**. Pricing should also include subscription/membership options (see `docs/research/pricing.md`).
- **Buyer:** parents, not kids. Their #1 emotion is fear: *"Can I trust this person alone with my child?"* Every page must lower that fear.
- **Hero scenario to design for:** parents about to go on holiday (e.g. two weeks in Japan) who are spending big money on the trip and want zero worry about their kids. Melody **cannot do live-in care yet**. What she can do today: date nights, after-school, school-holiday days, hotel/holiday-let babysitting for visiting families, pre-trip help, and daytime support for grandparents or relatives who are minding the kids while parents travel. Live-in, overnight and travel-nanny care are **future scale**; capture that demand now with a waitlist.
- **Long-term goal:** rank #1 (search **and** AI answers, i.e. GEO) for parents needing childcare around holidays and travel in Melbourne, then grow from a solo sitter into a small vetted team / live-in nanny service.

## Brand (working name; change in config)
- Name: **Melody's Babysitting**. Tagline direction: calm, warm, trustworthy, personal ("the same familiar face every time").
- Voice: warm, plain-spoken Australian English (en-AU spelling: "organise", "colour", "neighbourhood"). Confident, never salesy-sleazy.

## Stack
- Next.js **16** App Router, TypeScript, Tailwind CSS **v4**, `src/` dir, import alias `@/*`. This Next.js version has breaking changes: **read the relevant guide in `node_modules/next/dist/docs/` before using any Next API** (metadata, route handlers, sitemap, robots, opengraph-image, server actions, etc.).
- Booking/lead capture → **Supabase** table via a server route. Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (insert-only RLS). If env vars are missing the form must fail gracefully with a fallback contact path, and the build must still pass.
- Hosting: Vercel.

## Design language: Apple Human Interface Guidelines, adapted for the web
- Clarity, deference, depth. Content first; the UI recedes.
- System font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`), large confident titles with tight tracking, generous whitespace, 8pt spacing grid.
- Translucent sticky nav (backdrop blur, "material"), soft layered cards with continuous-feeling large radii, subtle shadows, restrained colour with one calm accent.
- Min 44×44px touch targets, WCAG AA contrast, full keyboard and focus states, `prefers-color-scheme` dark mode, `prefers-reduced-motion` respected, mobile-first with a sticky "Book" action on mobile.

## Non-negotiable honesty and safety rules (childcare plus Australian Consumer Law)
1. **No fabricated social proof.** No invented reviews, testimonials, star ratings, "100+ happy families", years of experience, response-time stats or credentials. Testimonials render **only** from a config array that is empty by default. When it's empty, show a real "Founding Families" offer instead.
2. **Credentials** (Working With Children Check, first aid/CPR, police check, public liability insurance, ABN) show as verified **only** when config holds real details and a `verified: true` flag. Until then, show what Melody *commits to* (policies are true by choice), not claims.
3. **Reviews:** no reviews from family members (conflict of interest, against Trustpilot and Google policies, and potentially misleading under the ACL / ACCC guidance). Pet-sitting or house-sitting feedback must never be presented as babysitting reviews. Incentives must not be conditional on a review.
4. **No AI-generated photos** of Melody or of children presented as real. Use illustration, iconography and typography until real photos are supplied.
5. **Don't copy competitors verbatim.** Learn their structure, keywords, offers and conversion patterns; write original copy.
6. **Deals must be real** with clear terms. No fake countdown timers and no fake scarcity.
7. **Children's privacy:** collect the minimum (children's ages, not names, on the public form) and publish a privacy policy.

## Competitor links supplied by the user
The user pasted three Google **ad-click redirect** URLs (`google.com/aclk?...`) with an empty destination. **Do not open them.** Each open registers a paid ad click against the advertiser, and the destination can't be decoded anyway. Find the competitors (who advertises and ranks for Melbourne babysitting and nanny searches) by searching instead.

## File layout for agents
- Research: `docs/research/*.md` · Launch/ops: `docs/launch/*.md` · Brand and print assets: `brand/`
- Agents **do not commit or push**; the orchestrator does.
