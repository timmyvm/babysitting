# Strategy and future scale: Melody's Babysitting (Melbourne, AUD)

*Researched 1 December 2026 by the strategy and future-scale agent. Read with `docs/BRIEF.md` (its honesty rules override anything here), `docs/research/pricing.md` (all prices) and `docs/research/seo-geo.md` (keywords, page map, schema).*

> **Honesty notes for everyone using this doc**
> - **I have no search-volume, conversion or market-size data for Melbourne babysitting.** Where I talk about demand, it's a qualitative judgement, labelled as such. The hard numbers I do cite (ABS, Tourism Research Australia, Fair Work, the Victorian Government) are national or state figures, linked and dated.
> - Competitor facts come from their own pages, directory listings or search snippets, all checked in December 2026. Where I couldn't load a page, I say so. Businesses change, so recheck anything before relying on it publicly.
> - **The phase-trigger thresholds in §4 are proposed targets for Melody to adopt, not measured benchmarks.**
> - **Nothing here is legal, employment, tax or insurance advice.** Phase 2 and 3 involve employment law, child-safety regulation and insurance that Melody must check with an employment lawyer, an accountant and an insurance broker before she acts.
> - Nothing in this doc is for the public site as written. Builder-facing copy is in §7, and it follows the brief's rules: no invented stats, credentials shown only when verified in config, and no promises of services Melody can't deliver.

---

## 0. TL;DR

1. **The holiday and travel niche is real and underserved, but nobody packages it.** Agencies and apps sell hours, not trips. Little Lovelies says outright it is *"unable to assist with overnight requirements if the parents / caregivers will be travelling overseas"*. City Babysitters' live-in "Mums 4 Mums" service appears only in a directory listing. Flourish publishes an overnight rate but has no travel page. **No Melbourne provider we found sells a structured "while you're away" package that backs up grandparents.** Melody can own that today without doing overnights.
2. **The demand drivers are large and growing, though we can't size the Melbourne slice.** Australians made **12.7 million short-term overseas trips in 2025–26**, and trips to **Japan (992,550) have more than doubled since 2018–19** (ABS, Aug 2026). Grandparents are the most common informal childcare in Australia (ABS). Family groups made **6.9 million domestic overnight trips in the March quarter of 2026 alone**, 57% of them holidays (TRA). How many of these are Melbourne parents leaving kids at home, or families visiting Melbourne, is unknown, so capture it with the enquiry and waitlist data in §4.6.
3. **The gaps a solo sitter can own now:** no parent-side fees, one familiar face, a free meet-and-greet, a written handover, daily updates during a trip, an all-in price (hotel parking included) and travel-shaped packages. Each one is verifiable, and each sits against a documented competitor pattern (§2).
4. **Design for today, capture tomorrow.** Ship `/services/holiday-cover` with the Week Away and Fortnight Away packages (priced in `pricing.md`) and an **overnight / live-in waitlist** (`request_type='waitlist'`). Every "not available yet" request becomes demand data for Phase 3.
5. **Scale has an economics trap.** If Melody later *employs* casual sitters, the Miscellaneous Award evening rate for a casual (third-party table, 2026–27) runs **about $37 to $43 an hour before super and WorkCover**. That is above the $40 client rate. Phase 2 needs a team price, a booking-fee model or a different structure, and legal advice comes before the first hire (§4.3).
6. **Running a team changes the regulatory picture.** Once Melody's business *arranges* babysitting for others, Victoria's WWC Check is mandatory for those sitters ("babysitting or child minding services arranged by a commercial agency"). The **19 October 2026 WWC rules** (WWC Connect notifications, status checks, records) apply, and the **Child Safe Standards list "professional babysitting services"**, regulated by the Social Services Regulator. Build the policies now as a solo sitter, so they're a trust asset rather than a scramble later.
7. **Content moat:** six topic clusters, led by "Going away without the kids" and "Visiting Melbourne with kids", plus a 12-month calendar keyed to 2027 school holidays and events: the Australian Open, the F1 Grand Prix in the autumn holidays, Easter, the Rugby World Cup at Marvel Stadium, and Melbourne Cup (§5). The defensible assets are things competitors don't publish: a printable going-away handover pack, a grandparents' quick-start card, a dated price check of Melbourne holiday childcare, and honest explainers of overnight vs live-in vs night nanny.
8. **Phase 4 (app): buy before build.** Agency booking tools already exist (CareCaptain, Rostavo, Octopus Pro, Sitter Pro and others, all vendor claims). Don't build a marketplace to compete with Kiddo or NannyLane. Build only what makes Melody's own families' experience distinctive.

---

## 1. Landscape map (Melbourne and Australia, checked December 2026)

`seo-geo.md` §1 already analyses ten babysitting competitors' SEO, and `pricing.md` §2 covers their prices. This section adds the **travel, overnight and live-in layer** and checks who is still operating.

### 1.1 Who serves what

| Category | Provider (verified it exists) | What they offer that's relevant | Price signals (published) | Notes / gaps |
|---|---|---|---|---|
| **On-demand app / marketplace** | **Kiddo** (national) | Casual babysitters and nannies; a hotel-babysitter guide; "tonight" and emergency pages | Sitter-set rates; Premium from $19.99/mo; $20 urgent-request fee (see `pricing.md`) | Strongest SEO and GEO player. Trustindex shows **4.7/5 from 460 reviews**, but the recent negatives cite sitter cancellations ("cancel at least 50% of the time") and unanswered bookings ("No confirmation, no visibility of booking") ([Trustindex](https://www.trustindex.io/reviews/www.kiddoapp.com.au)). These are a minority, but they are the pain points a single accountable person removes. |
| | **NannyLane** (national; launched in Australia July 2026) | "Uber-style" nanny booking, short notice or up to 3 months ahead, **live GPS tracking**, payment held until the booking is complete, ID and WWC checks | **$5 booking fee**, or **$30/month** premium for no fee, saved preferred carers and priority matching ([IT Brief, 8 Jul 2026](https://itbrief.com.au/story/nannylane-launches-childcare-marketplace-app-in-australia)) | New entrant. Confirms that parents value **visibility during a booking** and **preferred carers**, and that they pay for both. |
| | Find A Babysitter, Babysits, Juggle Street, Airtasker, Care for Kids (directory) | Self-serve directories | Parent memberships $79–$229 (FAB); Airtasker CBD hotel posts of roughly $100–$140 an evening (individual posts) | Parents do the vetting themselves, and continuity depends on luck. |
| **Casual babysitting agencies** | Little Lovelies, Flourish, Rockmybaby, City Babysitters, Melbourne Family Hub, Melbourne's Leading Nanny Agency | Casual, hotel, event and some overnight care | $38–$45/hr plus a $25–$55 booking/service fee; rush fees of $45–$55 (see `pricing.md` §2.3) | "Same carer **where possible**" (Little Lovelies); fees on top; parking or fuel extra at some. |
| **Hotel / visiting-family specialists** | **City Babysitters** (CBD hotels, multilingual sitters), **Little Lovelies** ("preferred partner for hotel babysitting services with many of the leading hotels"), **Flourish** (hotel from $45/hr + $25 fee; Holiday House/Airbnb care), **Event Nannies** (from $50/hr + $100 booking fee) | Hotel-room and holiday-let babysitting | As listed | **Hotels don't publish babysitting rates.** Park Hyatt and Grand Hyatt Melbourne arrange it through the concierge (see `seo-geo.md` §1.2), and travel listings show it at Crown Towers, The Langham and Sofitel on Collins "on request, charges apply" (third-party listings, may be stale). Pricing is **opaque to the visiting parent**. |
| **Overnight (children asleep)** | **Flourish**: "Overnight fixed rate, children asleep: from $180" (Melbourne) ([pricing](https://www.flourishbabysitting.com.au/pricing)). **Little Lovelies**: night nanny $45/hr if a child wakes, but **no overnight care when parents travel overseas** ([Melbourne page](https://www.littlelovelies.com.au/find-a-babysitter/melbourne)). **Night Nannies Australia**: newborn overnight and sleep support ([Care for Kids listing](https://www.careforkids.com.au/child-care-agencies/n0ql1/night-nannies-australia)) | Overnights mostly assume the **parents are home or nearby** | From $180 per sleeping night | **Gap:** overnights while the parents are *overseas* are explicitly refused by at least one major agency. |
| **Live-in / temporary while parents are away** | **City Babysitters "Mums 4 Mums"**: "Live in Mums to keep family life running smoothly while you are away" ([Melbourne Playgrounds listing, © 2025](https://www.melbourneplaygrounds.com.au/city-babysitters); the agency's own site returned 503/blocked to us). **Placement Solutions** (Kew East): temporary nannies "from 7 nights" up to 6 months, 38–50 hrs, live-in or live-out, **$290 non-refundable application fee**; its use cases are newborns, illness, respite and school holidays, **not parental travel** ([temporary nannies](https://www.placementsolutions.com.au/temporary-nannies)) | Multi-day live-in or long-shift care | Wages not published. Agency temp booking fees about $50/day and placement fees of $2,500–$5,500 nationally ([Find A Babysitter](https://images.findababysitter.com.au/articles/how-much-does-a-nanny-cost)). Airtasker's cost guide puts a full-time live-in nanny at about **$1,600–$2,000/week plus lodging and meals** (platform estimate) ([Airtasker](https://www.airtasker.com/au/costs/nanny/nanny-cost)) | **Gap:** no one has a findable, explained, priced "we've got the kids while you're in Japan" offer. Families do post fixed-period nanny jobs (e.g. a Find A Babysitter post titled "Experienced Nanny required 20th aug - 4th October"), but we can't tell from public posts how many are for parental travel. |
| **Travel nannies (come with you)** | **My Travelling Nanny** (est. 2012, nannies travel with the family within Australia or overseas; pricing varies) ([Care for Kids listing](https://www.careforkids.com.au/child-care-agencies/r956y/my-travelling-nanny), page blocked to us, details from search snippet). **Nannies On A Mission** (Far North Queensland; a few hours up to the whole holiday) ([Queensland.com](https://www.queensland.com/au/en/plan-your-holiday/general-services/p-681ae9175ac65019371cbb1c-nannies-on-a-mission)) | Travel-with-family care | On request | Out of scope for Melody until Phase 3+. |
| **No longer an option** | **Dial an Angel**: dialanangel.com.au now **301-redirects to DR Care Solutions**, which describes itself as "aged care and disability care solutions" ([checked Dec 2026](https://www.drcaresolutions.com/our-story/dial-an-angel)) | n/a | n/a | Older guides and AI answers may still recommend Dial an Angel for nannies, which leaves room for a current, accurate answer. |
| **Au pairs** | Many agencies | Live-in exchange; pocket money or wages | Depends on whether the au pair is an employee ([FWO K600086](https://www.fairwork.gov.au/library/k600086_nannies-au-pairs-employment-status-award-coverage)) | Not comparable for a two-week trip. |

### 1.2 What the map tells us

- **Two crowded ends, an empty middle.** One end is commodity hours (apps, directories, casual agencies). The other is long-term placements (nanny agencies, au pairs). **Short, trip-shaped care in between** (one to three weeks, with grandparents or relatives as the primary carers) has no packaged product, no clear pricing and no content.
- **Everyone sells the sitter. Nobody sells the plan.** Not one competitor page we found publishes a handover template, a trip timeline or a "what grandparents need" checklist.
- **Hotel care is a fee-stacking zone:** hourly rate + booking fee + parking/fuel + a 3–4-hr minimum, and concierges don't publish prices. Melody's $45/hr with central parking included (`pricing.md`) is the clear contrast.
- **The new apps compete on visibility** (GPS, in-app updates, preferred carers). Melody can match the *outcome* (parents know what's happening) with a human daily update. That fits the brief's calm, personal brand better than tracking.

---

## 2. Gaps a solo sitter can own NOW

Each row pairs the gap with the evidence, then shows how Melody fills it and how a parent can **verify** it. Copy must only claim what Melody actually does (config-gated, see §7).

| # | Gap | Evidence (Dec 2026) | Melody's move (Phase 0) | How it's verifiable |
|---|---|---|---|---|
| 1 | **Parent-side fees** | Booking/service fees of $25–$55 per booking at agencies; $50 rush fees; Kiddo Premium $19.99/mo; NannyLane $5/booking or $30/mo; Placement Solutions $290 application fee | **No booking, service, app or membership-access fees.** The hourly price is the price (`pricing.md` §1) | The calculator shows an itemised total with no fee lines |
| 2 | **A different sitter every time** | "Same carer **where possible**" (Little Lovelies); apps match whoever accepts; Raising Children notes that with agencies "you might not know whether the babysitter is the right fit" (search snippet; page blocked to fetch) | **Every booking is Melody** while `soloOperator: true` | Built into the model. Copy changes when Phase 2 starts (§4.3) |
| 3 | **Reliability and no-reply anxiety** | Minority Kiddo reviews: cancellations and unanswered bookings | One accountable person. **A published reply window only if Melody can keep it** (config `replyWindowHours`, else omit). An honest illness policy: "If I'm sick I'll tell you as soon as I know and refund in full. I can't send a stand-in yet." | The policy is on the site. No response-time *stats* until real data exists |
| 4 | **Opaque or extra costs** | Parking, fuel and service fees "at checkout"; ex-GST rates (Rockmybaby); hotels don't publish prices | All-in rates; **central hotel parking included**; a public calculator | The calculator and worked examples (`pricing.md` §7) |
| 5 | **No travel-shaped offer** | No Melbourne provider found with a "while you're away" package; Little Lovelies refuses overnights when parents travel overseas | **Week Away / Fortnight Away** daytime packages that back up grandparents (`pricing.md` §3.3), plus a **Trip-Ready Session** the day before you fly | Package terms on `/services/holiday-cover` |
| 6 | **No structured handover** | No competitor publishes a handover template | **A free 30-minute handover with parents *and* grandparents**, using a printable handover pack | Downloadable pack; the handover is in the package terms |
| 7 | **No updates while you're away** | NannyLane sells GPS; agencies are silent | **A short daily update to the parents during Away packages.** Photos only with written consent | Package terms; a consent checkbox on the booking form |
| 8 | **No meet-and-greet** | Agency pages don't offer one. Little Lovelies: "the carer will contact you to introduce herself" | **A free 20-minute meet-and-greet** (video, or in person within the area) before the first booking (`pricing.md` §4) | A bookable option on the form |
| 9 | **Visiting families book blind** | Concierge-arranged care with unknown sitter and price | A **"before you arrive" flow**: video hello, what to send, a hotel-rules checklist, and the same sitter each night for multi-night stays | The page structure in `seo-geo.md` §3 |
| 10 | **Multi-generational trips** | 33% of Australian families say they take holidays with three or more generations at least once a year (Hilton/OnePoll/Ipsos, Oct 2025, non-probability sample) ([Hilton](https://stories.hilton.com/apac/releases/2026-trends-release-au-en)) | Hotel copy: "Give the grandparents a night off too": one sitter frees two generations for dinner | Copy only. No stat on the site |
| 11 | **Child-safety transparency** | Victoria overhauled the WWC Check in 2026 (two stages: 28 July and 19 October 2026) | Publish a plain-English **child safety commitment** and "how to check my WWC yourself" | `/safety` page; credentials shown verified only from config |

**Gaps Melody should *not* chase now:** same-day emergency care (she can't guarantee availability, and Kiddo and Little Lovelies own it), newborn night-nanny work (a different skill set and insurance profile), overnights and live-in (Phase 3), and travel nannying (Phase 3+).

---

## 3. Segment deep-dive: parents going on holiday

### 3.1 What we know about the size of the segment (hard data, all national)

| Signal | Figure | Source |
|---|---|---|
| Australians' short-term overseas trips, 2025–26 | **12,711,650**, up 4% on the previous year and 32% on ten years earlier. About 3 in 5 were holidays | [ABS media release, 14 Aug 2026](https://www.abs.gov.au/media-centre/media-releases/overseas-travel-trends-7-insights-2025-26) |
| Trips to Japan, 2025–26 | **992,550 (8%)**, up 105% since 2018–19, 82% for holidays. Indonesia is first at 1,777,270 | same |
| Grandparents as childcare | The most common care type for school-age children (**18.6%**) and the second most common for younger children (**25.8%**, after long day care) (ABS, June 2017, the latest edition we found). In 2014, **30%** of children with two working parents were cared for by a grandparent | [ABS 4402.0 Jun 2017](https://www.abs.gov.au/AUSSTATS/abs@.nsf/DetailsPage/4402.0June%202017), [ABS 4402.0 Jun 2014](https://www.abs.gov.au/ausstats/abs@.nsf/lookup/4402.0Media%20Release1June%202014) |
| Family groups travelling domestically | **6.9 million** overnight trips in the March quarter of 2026, **57%** of them holidays (couples: 8.7 million) | [TRA Domestic Tourism Statistics, Mar qtr 2026](https://www.tra.gov.au/content/dam/austrade-assets/global/wip/tra/documents/dots/tra-dots-march-quarter-2026.pdf) |
| Melbourne as a domestic destination | 3.5 million domestic overnight trips in the March quarter of 2025 (Victorian Government, via search snippet; the page returned 403 to us) | [DJSIR](https://djsir.vic.gov.au/news-and-articles/melbournes-interstate-tourism-sector-sets-pace-for-australia) |
| Victoria's trend | Overnight trips **up 1%** but spend **down $1.4bn (6%)** in the year to March 2026. Visitors may be more price-sensitive, so transparent pricing matters | TRA, as above |
| Parents travelling without kids | **No reliable current Australian figure found.** An undated TravelOnline survey claims 68% of parents sometimes travel without kids. Treat it as anecdotal; **don't publish it** | [TravelOnline (undated, via search)](https://www.travelonline.com/news/reasons-to-travel-without-the-kids) |

**Qualitative read:** many Melbourne families travel, Japan's growth shows adults-only and couple trips are mainstream, and grandparents already carry a big share of informal care. The Melbourne-specific "parents away, kids home" count is **unknown**. The waitlist and enquiry fields in §4.6 exist to measure it.

### 3.2 Parents travelling WITHOUT the kids: what they actually do

| Option | What it really looks like | Cost signal (published, Dec 2026) | Where it breaks | Melody's role |
|---|---|---|---|---|
| **Grandparents or relatives alone** | One or two older adults run the school run, meals, sport, bedtime and sick days for one to three weeks | $0 cash; a high load on the minders | Fatigue; can't be in two places at once; school or kinder authorities and medical consent not set up; nobody to call if a grandparent gets sick | **The core customer pair:** parent buys, grandparents receive |
| **Grandparents + daytime help** | A sitter takes fixed blocks (after school, a holiday day, bedtime help) and the grandparents keep the nights | **Melody: Week Away $570 (15 hrs), Fortnight Away $1,080 (30 hrs)**, each with a handover and daily updates (`pricing.md`) | Only works if a capable adult is in the house overnight | **Today's hero product** |
| **School-holiday programs (OSHC / vacation care)** | Day programs at approved services | Varies widely. Directory averages for Melbourne conflict, so we didn't publish a figure. CCS applies only to approved services ([Services Australia](https://www.servicesaustralia.gov.au/dont-forget-about-child-care-subsidy-for-vacation-care-and-oshc)) | Someone still has to do drop-off, pick-up, evenings and nights. Only during school holidays | Complementary: Melody can do the drop-offs, pick-ups and the gaps |
| **Overnight sitter each night + day care** | A sitter sleeps over and parents arrange the days separately | Overnight from **$180** per sleeping night (Flourish). For illustration only, 14 nights × $180 = $2,520 for the nights alone, before any daytime care | At least one major agency won't do it when parents are overseas | **Phase 3** (waitlist now) |
| **Temporary live-in nanny via agency** | One carer lives in for the trip | Agency temp fee about $50/day or a $290 application fee, plus wages. Live-in roughly $1,600–$2,000/week plus board (Airtasker estimate) | Hard to find for 1–3 weeks; fatigue and award hours for one carer covering 24/7; insurance | **Phase 3** (waitlist now) |
| **Take the kids + travel nanny** | Nanny flies with the family | On request | Not "without the kids" | Out of scope |
| **Kids go to the grandparents' home** | Interstate or regional | Travel costs | School term clash | Out of scope |

**The jobs to be done** (what the parent is really buying): *"I can relax on the trip because (1) the kids' routine survives, (2) Mum and Dad aren't exhausted, (3) someone competent is checking in, and (4) if something goes wrong, there's a plan."*

**Fears to answer in copy and in the handover pack** (these come from the job-to-be-done analysis, not from a survey):
- Authority: who can consent to medical treatment and sign school forms. Link to official guidance and never give a legal template: [Smartraveller](https://www.smartraveller.gov.au/before-you-go/who-you-are/children) and [Legal Aid Victoria](https://www.legalaid.vic.gov.au/find-legal-answers/parenting-arrangements-and-child-contact/relocating-or-travelling-with-children). See also `seo-geo.md` Guide A.
- Medicare card copies, action plans (allergy, asthma), GP details, the nearest emergency department.
- Time zones: call times that don't wreck bedtime.
- A backup if a grandparent is unwell. **Melody must not promise on-call cover she can't guarantee.** Offer "dates held for you" and a pre-agreed list of extra blocks you can add if available.

### 3.3 Families VISITING Melbourne (hotel and holiday-let babysitting)

**Who comes:** interstate and overseas families on holiday, at weddings, conferences and events, and visiting friends and relatives. ABS reports 9.1 million short-term visitor arrivals to Australia in 2025–26, 32% of them visiting family or friends. Domestic family groups made 6.9 million trips in one quarter (national). Multi-generational holidays are common (Hilton survey above).

**Demand spikes:** event and school-holiday calendars (all dated in §5.3). **2027 is unusually strong for Melbourne:** the Australian Open, the 150th Anniversary Test at the MCG, the Comedy Festival, Easter and the **F1 Grand Prix all land in or next to the autumn school holidays**. The **Men's Rugby World Cup** brings six pool matches and two Round of 16 matches to Marvel Stadium in October, and Melbourne Cup follows on 2 November.

**Who serves it today and how:**

| Provider type | How visiting parents find and book it | Price transparency | Gap |
|---|---|---|---|
| Hotel concierge | Ask at the desk or by email before the stay | None published | Unknown sitter; unknown price until asked |
| Agencies (Little Lovelies, City Babysitters, Flourish, Event Nannies) | Agency website or phone; sitter allocated | Hourly + booking fee (+ parking at some) | First-available sitter; fees; little pre-arrival contact |
| Apps (Kiddo, NannyLane) | Download the app, create an account, choose a sitter | Sitter rate + fees | A local app and account just for one night |
| Airtasker posts | Post a task | About $100–$140 an evening in individual posts | Parents do all the vetting |

**What a visiting parent needs that nobody packages:** a video hello before arrival, a plain total including parking, a "what to send me" list (room number, hotel visitor rules, cot or safe-sleep set-up, allergies), **the same sitter for every night of a multi-night stay**, a clear late-flight or cancellation rule, and a way to pay without a local bank (Stripe later; PayID won't suit international visitors). Melody's hotel offer in `pricing.md` (**$45/hr, 4-hr minimum, central parking included**) plus these elements is a clear position.

**Channels (Phase 0–1), in order of effort:**
1. Search and AI answers (the guides and the hotel page).
2. GBP as a service-area business (see `seo-geo.md` §8).
3. **Concierges and serviced-apartment or holiday-let managers** in the CBD, Southbank and Docklands. Approach them **only once credentials and insurance are verified in config**, with a one-page PDF. Note the labour-hire caution in §4.3 if a hotel itself wants to pay for and direct sitters.
4. Wedding venues and planners (Phase 1+).

---

## 4. Roadmap: Phase 0 → Phase 4

Principle: **each phase is unlocked by evidence (trigger metrics) plus readiness (legal, insurance and people), never by a date.** Thresholds are proposals for Melody to adopt, so change them freely, but write them down before starting.

### 4.0 Overview

| Phase | Model | Core offers | Unlock trigger (summary) | Must-haves before starting |
|---|---|---|---|---|
| **0 Now** | Solo sitter | Date nights, after-school, school holidays, hotel/visiting, **Week/Fortnight Away daytime support**, Trip-Ready Session; overnight/live-in **waitlist** | n/a | WWCC, first aid, ABN, public liability; privacy policy; child safety commitment; GBP |
| **1 Recurring** | Solo + memberships | Date Night Club, After-School Regular, Hour Packs, gift vouchers; Stripe subscriptions | Steady demand (see 4.1) | Stripe; T&Cs reviewed; recurring scheduling discipline |
| **2 Small team** | Melody + 2–5 vetted sitters | Same offers, now with a "named sitter + named backup" model; more holiday capacity | Sustained overflow (4.2) | Employment structure decided with a lawyer; WWC Connect; Child Safe Standards compliance; insurance for the team; screening process |
| **3 Overnight + live-in** | Team incl. overnight-capable sitters | Overnight (parents home) → overnight/live-in while parents away → holiday nannies | Waitlist depth + readiness (4.3) | Award/hours advice; insurer confirmation in writing; overnight protocols; two-carer rotation for long trips |
| **4 Platform** | Bought booking system or a light custom app | Family accounts, preferred sitters, instant booking for members, digital handover and updates | Admin load and volume (4.4) | Clean data from Phases 0–3; a privacy impact check |

### 4.1 Phase 0: now, solo (December 2026 →)

**Goal:** paid bookings fast, a real reputation (Founding Families), and proof of the travel niche.

- **Timing:** the Victorian summer school holidays run from **19 December 2026 to 27 January 2027** (Term 1 students return Thursday 28 January) ([vic.gov.au](https://www.vic.gov.au/school-term-dates-and-holidays-victoria)), and the **Australian Open runs 11–31 January 2027**. Launch the holiday-cover and hotel pages first.
- **Offers:** as in `pricing.md`. The Week Away and Fortnight Away packages are the travel wedge.
- **Operations:** a booking form to email/Supabase, a calendar, PayID, a handover pack (PDF), a daily-update template, an enquiry log including **declined** requests.
- **Trust building:** credentials verified in config; GBP; reviews only from real clients (never family) and never incentivised (BRIEF rules 1–3).
- **Child-safety groundwork:** write a short child safety and wellbeing policy, a code of conduct, a complaints process and a photo/privacy consent process now. This is cheap as a solo sitter, and it becomes the backbone of Child Safe Standards compliance in Phase 2.

**Move to Phase 1 when ALL of these hold** (proposed):
- ≥ 15 booked hours/week on average for 6 consecutive weeks, **and**
- ≥ 5 households have booked twice or more, **and**
- Friday or Saturday evenings booked on ≥ 3 of 4 weekends in a month.

### 4.2 Phase 1: recurring families and memberships

**Goal:** a predictable base load with less admin, and the data that justifies hiring.

- Turn on the Date Night Club (cap of 6, `pricing.md`), After-School Regular and Hour Packs; move to Stripe subscriptions and payment links.
- A **"Plan your trip with me"** consult: a free 15-minute call for Away packages (it doubles as the meet-and-greet).
- Start **partnership tests**: 2–3 concierges or apartment managers; 1–2 school parent communities (newsletter or noticeboard, with permission).
- Begin the **overflow log**: every request Melody can't take, with the reason.

**Move to Phase 2 when ALL of these hold** (proposed):
- **Turned away ≥ 8 requests a month for 3 consecutive months**, logged with reasons (dates clash, prime slot full, holiday week full). **This is the most important trigger:** it proves there is work for a second sitter.
- Utilisation ≥ 85% of Melody's chosen weekly capacity for 8+ weeks.
- Date Night Club full **and** ≥ 5 households on the membership waitlist, **or** a school-holiday period fully sold out ≥ 4 weeks ahead.
- Melody has completed the Phase 2 readiness list below (legal structure, insurance, policies).

### 4.3 Phase 2: add 2–5 vetted sitters (agency model)

**Goal:** sell the overflow without losing the "familiar face" promise.

**Brand promise evolves:** from "the same person every time" to **"your named sitter, plus one named backup you've met. Every sitter is personally interviewed, trained and shadowed by Melody."** Copy switches via config (`soloOperator: false`) and must stay true.

#### A. Three possible structures (decide with an employment lawyer and an accountant)

| Model | How it works | Who it resembles | Pros | Cons / risks |
|---|---|---|---|---|
| **A. Employer agency** | Melody's business employs sitters (casual), bills families, pays wages, super and WorkCover | Agencies quoting rates "including super" | Full quality control; one invoice; clean brand | **Award wage + penalty rates + super + WorkCover** (see margin table). Payroll admin. WorkCover registration once rateable remuneration exceeds **$7,500 a year** ([WorkSafe](https://worksafe.vic.gov.au/resources/premium-guideline-failure-register-workcover-insurance)). Payday Super from 1 July 2026 ([ATO](https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/about-payday-super)) |
| **B. Introduction / booking-fee agency** | Family books via Melody and pays the sitter directly; Melody charges a booking fee or membership | Little Lovelies, Melbourne Family Hub, Rockmybaby | Low payroll admin; scales | **Breaks the "no booking fees" message** (it would have to be reframed, e.g. as a membership). Employment status between family and sitter is still a question. Less control over quality |
| **C. Contractor network** | Sitters hold ABNs and invoice Melody | Some platforms | Flexible | **Highest legal risk.** Since 26 Aug 2024 the "whole of relationship" test looks at "the real substance, practical reality and true nature" of the relationship ([FWO](https://www.fairwork.gov.au/find-help-for/independent-contractors/whole-of-relationship-test)). Sitters told when, where and how to work, wearing Melody's brand and unable to delegate, look like employees. Sham-contracting defence tightened (reasonableness test) from 27 Feb 2024. **Super is still payable to contractors paid principally for their labour** ([ATO](https://www.ato.gov.au/businesses-and-organisations/super-for-employers/work-out-if-you-have-to-pay-super/super-for-contractors)) |

#### B. Margin reality check (employer model, illustrative)

Award coverage: a Fair Work Commission decision means nannies employed in private homes **can be covered by the Miscellaneous Award 2020** ([FWO K600086](https://www.fairwork.gov.au/library/k600086_nannies-au-pairs-employment-status-award-coverage), search summary; the page returned 503 to our fetch). **Which award and classification applies to an agency-employed babysitter must be confirmed with Fair Work or a lawyer.**

Rates below are from a third-party table of the Miscellaneous Award (MA000104) for 2026–27, citing the Fair Work pay guide of 24 June 2026 ([RosterElf PDF](https://www.rosterelf.com/downloads/rosterelf-miscellaneous-award-pay-rates-2026-27.pdf)). Verify them against the official [Fair Work pay guides](https://www.fairwork.gov.au/pay-and-wages/minimum-wages/pay-guides) before use. On-costs here are **12% super** plus **1.8% WorkCover**, which is WorkSafe's *average* 2026–27 premium rate; a real industry rate differs. Insurance, recruitment, training, admin, unpaid travel and payment fees are **excluded**.

| Shift | Casual hourly (award, 2026–27) | + super 12% + WorkCover ~1.8% | Client price at $40 | Margin per hour (before other costs) |
|---|---|---|---|---|
| Weekday daytime, Level 1 | $32.18 | ≈ $36.62 | $40 | ≈ **+$3.38 (8%)** |
| Weekday after 7pm, Level 1 (145%) | $37.32 | ≈ $42.47 | $40 | ≈ **−$2.47** |
| Weekday after 7pm, Level 3 (145% of $29.45) | ≈ $42.70 | ≈ $48.59 | $40 | ≈ **−$8.59** |
| Sunday, Level 1 (175%) | $45.05 | ≈ $51.27 | $40 | ≈ **−$11.27** |
| Public holiday, Level 1 (250%) | $64.35 | ≈ $73.23 | $60 (PH rate) | ≈ **−$13.23** |

**Implications:**
- **$40/hr can't fund an employed casual on evenings or weekends.** Under model A, team bookings need their own price. For example, a "team sitter" rate set so evenings clear the on-costs plus a sustainable margin: at Level 1 evening costs, a 20% gross margin needs about **$53/hr**. That sits above the agency all-in level (about $45–$50/hr effective, `pricing.md` §2.9), so differentiation (continuity, the travel packages) has to carry it.
- Alternatives: keep Melody's own hours at her personal rate and use team sitters mainly for **weekday daytime and holiday blocks** (the only positive-margin cells above), **or** adopt model B with a transparent membership in place of a booking fee.
- Published agency hourly rates (e.g. $38.50 "including super") sit close to the employed-casual cost. **We can't tell from public pages how agencies structure this** (booking fees, the introduction model or other arrangements), so don't copy their prices without the same structure.

#### C. Screening and quality system (recommended standard)

- **WWC Check:** mandatory for team sitters, because the work becomes "babysitting or child minding services arranged by a commercial agency" ([vic.gov.au, updated 12 Oct 2026](https://www.vic.gov.au/who-requires-WWC-clearance)). From **19 October 2026**, organisations must check status, connect workers in **WWC Connect**, notify the Social Services Regulator when work starts or stops, and keep records. New and renewing applicants must complete mandatory child safety training ([vic.gov.au](https://www.vic.gov.au/new-legal-requirements-working-children-check-are-now-effect)).
- **Child Safe Standards:** the Victorian list of covered organisations includes **"professional babysitting services"**, regulated by the **Social Services Regulator** ([vic.gov.au, updated 8 Oct 2026](https://www.vic.gov.au/who-child-safe-standards-apply)). Whether a sole trader is covered isn't stated. Treat the business as covered from Phase 2 (and ideally comply voluntarily in Phase 0).
- **Recruitment:** an application; a structured interview in person; 2+ childcare references checked by phone; ID; WWCC status check; first aid and CPR (an education-and-care first aid unit is a sensible standard; check what's current); a values and scenario interview (safe sleep, medication, emergencies, online safety, boundaries); **a paid shadow shift with Melody**; a probation review after 3 bookings.
- **Ongoing:** written family feedback after the first booking with each new sitter (not public reviews); annual re-checks; incident and complaint logging; refresher training.
- **Insurance** (via a broker): public liability ($10–20m is common; Sittr advertises $10m for bookings made through it ([Sittr](https://sittr.com/insurance))), professional indemnity, **abuse and molestation cover**, and WorkCover for employees. Abuse cover is **specialist and limited**: standard policies may only cover defence costs, "only a handful of insurers" offer it, and insurers may deny claims outside policy wording ([TNA](https://tna.org.au/?p=14674)). **Get it confirmed in writing for in-home, unsupervised one-to-one care.**
- **Labour hire licence (Victoria):** supplying carers to **private households** looks like a service, not labour hire, on the Labour Hire Authority's home-care example ("receiving services in a private capacity and is not conducting a business"). But supplying sitters to a **business** that directs them and pays by time (e.g. a hotel kids' club, a wedding venue's crèche or an event company) may need a licence ([LHA, updated 26 Oct 2026](https://labourhireauthority.vic.gov.au/provider/general-definition-of-labour-hire-services/)). Get advice before any B2B staffing deal.

**Move to Phase 3 when ALL of these hold** (proposed):
- ≥ 25 **qualified** waitlist entries for overnight or live-in (dates within 6 months, Melbourne address, ages captured) over a rolling 6 months, **and** ≥ 40% of them chose a budget band at or above the planned price.
- ≥ 2 team sitters with ≥ 6 months' clean service, overnight-suitable references and availability for multi-night work.
- **Insurer confirmation in writing** that overnight and multi-day unsupervised care (parents overseas) is covered.
- Employment-law advice received on overnight and live-in hours.

### 4.4 Phase 3: overnight + live-in / holiday nannies

**Sequence:** (1) overnight with parents home or local (a wedding night, a hospital stay) → (2) overnight **while grandparents stay in charge of the days** → (3) multi-night **parents-overseas** care by a two-carer rotation → (4) live-in holiday nannies → (5) maybe later, travel nannies.

**Legal and insurance considerations to resolve first** (questions for advisers, not answers):
- **Hours and awards:** single-carer 24/7 cover for two weeks isn't realistic or likely lawful. The NES ordinary-hours framework (38 hours plus *reasonable* additional hours), rest breaks and the award's treatment of overnight or sleeping time must be checked. Where an award has no sleepover clause, sleeping hours may count as working time. Plan **two carers rotating** for trips over ~3 nights.
- **Live-in deductions:** board and lodging can't simply be "netted off" wages. Deductions need the employee's written authorisation and must be principally for their benefit (Fair Work Act). Get advice.
- **Au pair or "family friend" arrangements** sit in a grey zone (FWO: some au pairs "are like live-in employees"). Melody shouldn't broker them.
- **Authority while parents are away:** a written authority and contact plan from the parents. Melody's team should never be the only adult with authority unless the parents arrange that formally. The site shows official links only, no legal templates.
- **Safety protocols:** infant safe sleep (Red Nose guidance), a medication authority and log, emergency and escalation plans, school/kinder authorised-collector lists, secure key handling, privacy of the home, a photo-consent register.
- **Consumer law:** services must be supplied with due care and skill and be fit for purpose (ACL guarantees). Overnight terms need a clear cancellation rule for flight changes.
- **Pricing anchor (later):** `pricing.md` §9 suggests $40/hr until 9pm, a $200 flat sleeping-kids rate from 9pm to 7am, then hourly. Benchmarks: Flourish from $180 per sleeping night; live-in about $1,600–$2,000/week plus board (platform estimate). **No overnight price on the site until the service exists.**

**Move to Phase 4 when** (proposed): ≥ 3 active sitters **and** ≥ 60 bookings a month, **or** admin (scheduling, invoicing, messages) is over 8 hours a week for 2+ months, **or** a double-booking or missed-handover incident happens.

### 4.5 Phase 4: booking platform / app

- **Buy first.** Agency tools available in Australia, all vendor claims we haven't verified: **CareCaptain** (agency booking, Stripe payments, first-accepting-carer flow) ([Capterra](https://www.capterra.com.au/software/1044521/carecaptain)), **Rostavo** (family portal, compliance tracking, invoicing) ([Capterra](https://www.capterra.com.au/software/1105017/Rostavo)), **Octopus Pro** ([vendor](https://octopuspro.com/babysitting-nanny-agency-management-software)), **Sitter Pro**, **Pair Up Systems**, **ReadyTech** (payroll and rostering for employed nannies) ([ReadyTech](https://www.readytech.com.au/what-we-do/workforce/markets/nanny-workforce-management-software-australia)). Trial 2–3, and check award/payroll compliance if using model A.
- **Build only the differentiators** on the existing Next.js + Supabase stack: the digital **handover pack** (a family profile with routines, allergies and contacts, kept encrypted and minimal), a **trip timeline**, a **daily update feed** (text plus consented photos), **preferred-sitter** booking and member priority windows.
- **Don't build:** an open marketplace, GPS tracking (a privacy cost; NannyLane already does it) or reviews infrastructure before there are reviews.
- **Privacy:** family profiles hold sensitive health information about children. Do a privacy impact assessment, keep the minimum, and set retention rules.

### 4.6 Data to capture NOW (so every phase decision is evidence-based)

| Data | Where captured | Why |
|---|---|---|
| **Every enquiry**, incl. service type, dates, children's ages (no names), suburb/postcode, lead time (days between enquiry and start) | Booking form → Supabase (`request_type` = booking / hotel / holiday_cover / waitlist / general) | Demand by service and season |
| **Outcome + lost reason** (booked / declined: dates clash, prime slot full, out of area, service not offered (overnight/live-in), price, no reply) | An admin field Melody sets by hand (a Supabase column or spreadsheet) | **The Phase 2 trigger** (overflow) and the price test |
| **Waitlist entries** (`request_type='waitlist'`), with service interest, dates, nights, ages, adult-at-home status, budget band | Waitlist form (§7.4) | **The Phase 3 trigger** and future pricing |
| **Trip context** for holiday-cover enquiries: trip length (nights), dates, destination region (optional: domestic / NZ / Asia / Europe / Americas / other), who is minding | Holiday-cover form fields | Content planning (time-zone guides, peak months) and package sizing |
| **Source**: "How did you hear about me?" incl. **"An AI assistant (ChatGPT, Gemini, Copilot, Perplexity…)"**, plus UTM, landing page and referrer (hidden fields) | All forms | Measures GEO, which is hard to see in analytics |
| Repeat rate, hours per family, utilisation of Friday/Saturday slots, cancellations | Monthly spreadsheet from bookings | Phase 1 and 2 triggers |
| Meet-and-greet → booking conversion | Form + log | Proves the gap 8 value |
| Feedback after a booking (private, optional, never tied to incentives) | Email | Quality signal; candidates for real testimonials, **with written consent** |

**Monthly 15-minute review** (Melody's scorecard): hours booked; enquiries; declined + reasons; waitlist count by type; Away packages sold; repeat households; source mix (incl. AI); next school holiday's fill.

---

## 5. SEO content moat: ranking #1 for holiday and travel childcare

`seo-geo.md` has the keyword universe (§2), page map (§3), GEO tactics and JSON-LD (§6) and three guide briefs (§7: Guides A, B and C). This section turns them into a **cluster architecture and a 12-month calendar**.

### 5.1 The moat: what competitors can't easily copy

1. **First-hand, specific, dated content.** Guides written by Melody from real bookings (anonymised), with "updated" dates and price checks. Google's and AI engines' preference for experience is a structural advantage for a named person over a directory. **Only real experience: never invent anecdotes.**
2. **Linkable tools and printables** nobody else publishes:
   - **Going-away handover pack** (printable): routines, food, sleep, screens, contacts, authorised collectors, medical details checklist, "where things are".
   - **Grandparents' quick-start card**: one page, big type.
   - **Trip timeline**: 8 weeks out → day before → during → after.
   - **Time-zone call planner** for Japan, Bali, Europe and the US (computed, not claimed).
   - **School holidays planner** (2027 and 2028 dates from vic.gov.au).
   - **Hotel "what to send your sitter" template.**
3. **A dated price check**, "What holiday childcare costs in Melbourne": compiled from public published prices, refreshed quarterly, competitors **unnamed** on the site (ACL), methodology shown. AI answers love dated, sourced numbers.
4. **Honest "not yet" answers.** A clear explainer, "Overnight babysitter vs night nanny vs live-in nanny vs au pair: what each is and what it costs in Melbourne", saying plainly that Melody doesn't offer overnights yet (waitlist). That gives AI engines an accurate, citable answer and captures waitlist demand **without** a fake service page (`seo-geo.md` rule: never rank for undeliverable services).
5. **Entity consistency and citations:** GBP, Bing Places, Apple Business Connect, and a correct "Melody's Babysitting" description everywhere (see `seo-geo.md` §6–8). Earn listicle inclusion (e.g. "best babysitters Melbourne" pages) honestly, once real reviews exist.

### 5.2 Topic clusters

| Cluster | Pillar (money page) | Spokes (guides / FAQ blocks) | Primary intents | Status |
|---|---|---|---|---|
| **1. Going away without the kids** | `/services/holiday-cover` | Guide A *Leaving kids with grandparents while you travel*; *2-week trip plan (e.g. Japan)*; *medical authority and consent: what to sort before you fly (links to official sources)*; *time-zone call planner*; *what grandparents need*; *Trip-Ready Session: the day before you fly* | childcare while parents travel; leaving kids with grandparents; help for grandparents | **Core. Build first** |
| **2. Visiting Melbourne with kids** | `/services/hotel-babysitting` | Guide B *Hotel babysitting in Melbourne*; *Australian Open with kids*; *Grand Prix weekend with kids*; *Rugby World Cup 2027 in Melbourne with kids*; *wedding guests with kids*; *what to send your sitter before you arrive*; *Melbourne Cup week for visiting families* | hotel babysitter melbourne; babysitter for tourists; airbnb babysitter | Core |
| **3. Victorian school holidays** | `/services/school-holidays` | Guide C *Victorian school holidays 2027: dates and a childcare plan* (later 2028); *Easter + autumn holidays plan*; *winter holidays at home: day plans*; *holiday programs vs sitter vs family (comparison)* | victorian school holidays 2027; school holiday care melbourne | Core (high-volume dates query) |
| **4. Overnight, live-in and holiday nannies (future)** | `/services/holiday-cover#waitlist` (no separate service page until offered) | *Overnight babysitter vs night nanny vs live-in nanny vs au pair*; *What a live-in nanny costs in Melbourne (dated)*; *Planning 24-hour care for a long trip* | overnight babysitter melbourne; live in nanny melbourne | Informational now; waitlist CTA |
| **5. Trust and safety** | `/safety` | *How to check a Victorian WWC*; *What changed in Victoria's WWC Check in 2026*; *Questions to ask a babysitter*; *Our child safety commitment* | wwc check victoria babysitter; questions to ask a babysitter | Supports every cluster |
| **6. Costs** | `/pricing` | *How much does a babysitter cost in Melbourne (2027)*; *What holiday childcare costs in Melbourne (price check)*; *Hotel babysitting cost* | babysitting rates melbourne | Supports conversion |

**Internal linking rule:** every spoke links up to its pillar and across to one sibling. Every pillar links to `/book` with the service preselected. The waitlist is linked from clusters 1, 2 and 4.

### 5.3 Key 2027 dates (for timing; recheck before publishing)

| Date (2027) | What | Source |
|---|---|---|
| 19 Dec 2026 – 27 Jan 2027 | Summer school holidays (students return Thu 28 Jan) | [vic.gov.au](https://www.vic.gov.au/school-term-dates-and-holidays-victoria) |
| 11–31 Jan | Australian Open | [Melbourne Park](https://www.melbournepark.com.au/event/australian-open-2027/) |
| Tue 26 Jan | Australia Day | [MCV 2027 calendar](https://www.mcv.vic.gov.au/sites/default/files/2026-08/MCV_2027_Calendar.pdf) |
| Mon 8 Mar | Labour Day | MCV |
| 11–15 Mar | 150th Anniversary Test, MCG (search result citing the Victorian declared-events list; verify) | [DJSIR declared events](https://djsir.vic.gov.au/ticket-scalping/declared-events) |
| 24 Mar – 18 Apr | Melbourne International Comedy Festival (multiple sources; verify) | search results |
| Fri 26 – Mon 29 Mar | Easter public holidays | MCV |
| 26 Mar – 11 Apr | **Autumn school holidays** (Term 1 ends Thu 25 Mar; Term 2 starts Mon 12 Apr) | vic.gov.au |
| 2–4 Apr (Vic Govt: 1–4 Apr) | **F1 Australian Grand Prix**, incl. the first Australian F1 Sprint | [F1](https://www.formula1.com/en/results/2027/races/1312/australia/race-result), [Premier of Victoria](https://www.premier.vic.gov.au/melbourne-start-2027-formula-1-sprint-first) |
| Mon 14 Jun | King's Birthday | MCV |
| 26 Jun – 11 Jul | **Winter school holidays** (northern-summer travel peak) | vic.gov.au |
| 18 Sep – 3 Oct | **Spring school holidays** | vic.gov.au |
| Fri 24 Sep (TBC) | AFL Grand Final Friday | MCV |
| Oct (1 Oct – 13 Nov tournament) | **Men's Rugby World Cup**: Marvel Stadium hosts 6 pool matches and 2 Round of 16 matches | [World Rugby](https://www.world.rugby/news/1019915/eight-state-of-the-art-venues-across-australia-to-host-mens-rugby-world-cup-2027), [AFL](https://www.afl.com.au/news/1461477/docklands-stadium-named-one-of-eight-stadiums-for-mens-rugby-world-cup-2027) |
| Tue 2 Nov | Melbourne Cup Day | MCV |
| 18 Dec 2027 – 27 Jan 2028 | Summer school holidays (2028 Term 1 students start Fri 28 Jan) | vic.gov.au |
| 25–28 Dec | Christmas, Boxing Day and additional public holidays (Mon 27, Tue 28 Dec) | MCV / search results |

### 5.4 12-month content calendar (December 2026 → November 2027)

Pace for a solo operator: **2 new pieces a month plus 1 refresh**, drafted with help but **reviewed and personalised by Melody**. Publish **6–10 weeks before** each peak (parents book trips and cover early). Each month also gets 1–2 **GBP posts** that point to the month's piece.

| Month | Publish (new) | Refresh / other | Seasonal hook |
|---|---|---|---|
| **Dec 2026** (launch) | `/services/holiday-cover` + waitlist; **Guide A** (grandparents while you travel); **Guide B** (hotel babysitting) | **Guide C** (school holidays 2027) as a launch piece; printable handover pack v1 | Summer holidays now; Christmas/NYE; AO visitors |
| **Jan 2027** | *Australian Open with kids: getting a child-free session* (cluster 2); *Leaving the kids for a Japan trip: a 2-week plan* (cluster 1) | Add a dated "checked" stamp to the pricing FAQ | AO 11–31 Jan; back to school 28 Jan |
| **Feb** | *Easter and autumn school holidays 2027: a childcare plan* (cluster 3); *Grand Prix weekend in Melbourne with kids* (cluster 2) | Guide C: add the autumn section | Book ahead for 26 Mar – 11 Apr, which includes F1, Easter and Comedy Festival |
| **Mar** | *What holiday childcare costs in Melbourne (price check, Mar 2027)* (cluster 6, original data); *Medical authority and consent before you fly: what to sort, with official links* (cluster 1) | Grandparents' quick-start card (printable) | Labour Day, Easter, holidays begin 26 Mar |
| **Apr** | *Questions to ask a babysitter, and how to check a Victorian WWC* (cluster 5, incl. the 2026 changes); *Our child safety commitment* (page) | Founding Families wrap-up (if true); first real testimonials only if consented | After autumn holidays; trust content |
| **May** | *Going to Europe without the kids this winter: a Melbourne childcare plan* (cluster 1); *Time-zone call planner: Europe, US, Japan, Bali* (tool) | Guide A: add lessons from real Away bookings (anonymised) | Winter holidays 26 Jun – 11 Jul = European summer |
| **Jun** | *Overnight babysitter vs night nanny vs live-in nanny vs au pair: what each costs in Melbourne* (cluster 4, waitlist CTA); *Winter holiday days at home: plans that work* (cluster 3) | Price check refresh (Jun) | King's Birthday; winter holidays |
| **Jul** | *Spring school holidays and AFL Grand Final week plan* (cluster 3); *Wedding guest with kids in Melbourne: hotel babysitting* (cluster 2) | Guide C: extend to **2028 dates** (already published on vic.gov.au) | Spring holidays 18 Sep – 3 Oct |
| **Aug** | *Rugby World Cup 2027 in Melbourne with kids* (cluster 2); *Planning 24-hour care for a long trip: your options* (cluster 4) | Hotel page: add an "event weeks" section | RWC October at Marvel Stadium (Docklands) |
| **Sep** | *Christmas and New Year babysitting: how to book early* (pricing/cluster 6); *Spring Racing Carnival and Melbourne Cup week for visiting families* (cluster 2) | Price check refresh (Sep) | Book summer cover early |
| **Oct** | *Leaving kids with grandparents over Christmas and January* (cluster 1); *Christmas in Melbourne with kids: visiting family guide* (cluster 2) | Handover pack v2 (based on real feedback) | Summer travel planning peak |
| **Nov** | *What Melbourne parents asked about travel childcare in 2027* (**only from real, aggregated, anonymised enquiry/waitlist data**, and only if the sample is meaningful; otherwise skip) | Annual refresh of every pillar + Guide C 2028; review GEO answers (ask AI assistants the target questions and record who's cited) | Year review |

**Measurement:** Search Console impressions and clicks per cluster; GBP calls and website clicks; enquiries by source (incl. the "AI assistant" answer); a monthly manual check of 10 target questions in ChatGPT, Gemini, Copilot and Perplexity, noting whether Melody is cited and whether the facts are correct.

---

## 6. Risks and guardrails

| Risk | Guardrail |
|---|---|
| Ranking for services she can't deliver (overnight, live-in) | Waitlist only; "not available yet" in the first sentence; no `Service`/`Offer` schema for them |
| Promising availability (holiday weeks, backup) she can't keep | Capacity caps in config; "dates held once the deposit is paid"; honest illness policy |
| Team quality slips in Phase 2 | Shadow shifts, named-sitter model, feedback after the first booking, the Child Safe Standards system |
| Employment misclassification | Legal advice before the first hire; avoid the contractor model unless advised |
| Insurance gaps (abuse cover, overnights) | Broker confirmation in writing before each phase |
| Comparative-pricing claims going stale | Never name competitors on the site; dated ranges only (`seo-geo.md` §1.3) |
| Children's privacy | Ages not names on public forms; photo consent; retention limits; privacy policy |

---

## 7. Builder notes (summary; the full builder brief is in Appendix A)

### 7.1 Config flags that drive copy (add to `src/site.config.ts`)
```ts
capabilities: {
  soloOperator: true,        // "every booking is Melody" copy; switch to team copy in Phase 2
  overnight: false,          // waitlist only while false
  liveIn: false,             // waitlist only while false
  travelNanny: false,        // waitlist only while false
  freeMeetAndGreet: true,    // confirm with Melody (open question)
  dailyTripUpdates: true,    // part of Week/Fortnight Away terms
  replyWindowHours: null,    // e.g. 12, only if Melody commits; null hides the line
},
```

### 7.2 Waitlist (`request_type='waitlist'`), homepage and `/services/holiday-cover` specs
The full paste-ready spec is in **Appendix A** below. It's the same text returned to the orchestrator as the builder brief.

---

## 8. Open questions (only Melody or the owner can answer)

See the `open_questions` list returned with this doc. The key ones: Melody's latest finish time and bedtime-help availability for Away packages; whether she'll commit to a reply window; whether the meet-and-greet is free; whether she'll do school runs (car? public transport?); how many holiday weeks she'll sell per break; whether she'd ever do overnights herself (and from when); her appetite for employing people vs a booking-fee model; insurance held (incl. abuse cover); and whether she's willing to write first-hand guides monthly.

---

## 9. Sources (checked 1 December 2026)

**Competitors and providers**
- Little Lovelies, Melbourne: https://www.littlelovelies.com.au/find-a-babysitter/melbourne
- Flourish Babysitting, pricing: https://www.flourishbabysitting.com.au/pricing
- City Babysitters (own site blocked to us): https://www.citybabysitters.com.au/ · Melbourne Playgrounds listing: https://www.melbourneplaygrounds.com.au/city-babysitters
- Placement Solutions, temporary nannies: https://www.placementsolutions.com.au/temporary-nannies
- Dial an Angel redirect (now DR Care Solutions): https://www.drcaresolutions.com/our-story/dial-an-angel
- My Travelling Nanny (Care for Kids listing, blocked to fetch): https://www.careforkids.com.au/child-care-agencies/r956y/my-travelling-nanny
- Night Nannies Australia (Care for Kids listing): https://www.careforkids.com.au/child-care-agencies/n0ql1/night-nannies-australia
- Nannies On A Mission (Queensland.com): https://www.queensland.com/au/en/plan-your-holiday/general-services/p-681ae9175ac65019371cbb1c-nannies-on-a-mission
- NannyLane launch (IT Brief, 8 Jul 2026): https://itbrief.com.au/story/nannylane-launches-childcare-marketplace-app-in-australia
- Kiddo reviews (Trustindex): https://www.trustindex.io/reviews/www.kiddoapp.com.au · Kiddo hotel guide: https://kiddoapp.com.au/how-to-find-hotel-babysitter-australia/
- Find A Babysitter, nanny cost 2026: https://images.findababysitter.com.au/articles/how-much-does-a-nanny-cost
- Airtasker, nanny cost: https://www.airtasker.com/au/costs/nanny/nanny-cost
- Sittr insurance: https://sittr.com/insurance
- Software vendors: CareCaptain https://www.capterra.com.au/software/1044521/carecaptain · Rostavo https://www.capterra.com.au/software/1105017/Rostavo · Octopus Pro https://octopuspro.com/babysitting-nanny-agency-management-software · ReadyTech https://www.readytech.com.au/what-we-do/workforce/markets/nanny-workforce-management-software-australia · Sitter Pro https://www.capterra.com.au/software/189900/sitter-pro · Pair Up Systems https://www.capterra.com.au/software/172691/pair-up-systems
- Further competitor sources: see `seo-geo.md` §10 and `pricing.md` §11

**Demand data**
- ABS, Overseas travel trends 2025–26 (14 Aug 2026): https://www.abs.gov.au/media-centre/media-releases/overseas-travel-trends-7-insights-2025-26
- ABS, Childhood Education and Care, June 2017: https://www.abs.gov.au/AUSSTATS/abs@.nsf/DetailsPage/4402.0June%202017 · June 2014: https://www.abs.gov.au/ausstats/abs@.nsf/lookup/4402.0Media%20Release1June%202014
- TRA, Domestic Tourism Statistics, March quarter 2026: https://www.tra.gov.au/content/dam/austrade-assets/global/wip/tra/documents/dots/tra-dots-march-quarter-2026.pdf
- DJSIR, Melbourne interstate tourism (search snippet; 403): https://djsir.vic.gov.au/news-and-articles/melbournes-interstate-tourism-sector-sets-pace-for-australia
- Hilton 2026 travel trends, Australia (8 Oct 2025): https://stories.hilton.com/apac/releases/2026-trends-release-au-en

**Regulation, employment, insurance**
- Vic WWC, who requires a clearance (updated 12 Oct 2026): https://www.vic.gov.au/who-requires-WWC-clearance
- Vic WWC, new legal requirements from 19 Oct 2026: https://www.vic.gov.au/new-legal-requirements-working-children-check-are-now-effect · Changes from July 2026: https://www.vic.gov.au/changes-working-children-check-from-july-2026
- Rapid Child Safety Review 2025, chapter 4: https://www.vic.gov.au/rapid-child-safety-review-2025/chapter-4-overhaul-working-children-check-and-reportable-conduct-schemes-single-entity-new-risk
- Who the Child Safe Standards apply to (updated 8 Oct 2026): https://www.vic.gov.au/who-child-safe-standards-apply
- Labour Hire Authority, general definition (updated 26 Oct 2026): https://labourhireauthority.vic.gov.au/provider/general-definition-of-labour-hire-services/
- FWO, nannies and au pairs (503 to our fetch; search summary): https://www.fairwork.gov.au/library/k600086_nannies-au-pairs-employment-status-award-coverage
- FWO, whole of relationship test: https://www.fairwork.gov.au/find-help-for/independent-contractors/whole-of-relationship-test
- FWO, minimum wages from 1 Jul 2026: https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026 · Pay guides: https://www.fairwork.gov.au/pay-and-wages/minimum-wages/pay-guides
- RosterElf, Miscellaneous Award rates 2026–27 (third party): https://www.rosterelf.com/downloads/rosterelf-miscellaneous-award-pay-rates-2026-27.pdf
- ATO, super for contractors: https://www.ato.gov.au/businesses-and-organisations/super-for-employers/work-out-if-you-have-to-pay-super/super-for-contractors · Payday Super: https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/about-payday-super
- WorkSafe Victoria, failure to register guideline: https://worksafe.vic.gov.au/resources/premium-guideline-failure-register-workcover-insurance · Industry rates and key dates: https://www.worksafe.vic.gov.au/industry-rates-and-key-dates
- TNA, child abuse insurance: https://tna.org.au/?p=14674
- Services Australia, CCS for vacation care: https://www.servicesaustralia.gov.au/dont-forget-about-child-care-subsidy-for-vacation-care-and-oshc
- Smartraveller, children: https://www.smartraveller.gov.au/before-you-go/who-you-are/children · Legal Aid Victoria, travelling with children: https://www.legalaid.vic.gov.au/find-legal-answers/parenting-arrangements-and-child-contact/relocating-or-travelling-with-children

**Calendar**
- Vic school term dates 2027–2028: https://www.vic.gov.au/school-term-dates-and-holidays-victoria
- Magistrates' Court of Victoria 2027 calendar (public holidays): https://www.mcv.vic.gov.au/sites/default/files/2026-08/MCV_2027_Calendar.pdf
- Australian Open 2027: https://www.melbournepark.com.au/event/australian-open-2027/
- F1 Australian GP 2027: https://www.formula1.com/en/results/2027/races/1312/australia/race-result · https://www.premier.vic.gov.au/melbourne-start-2027-formula-1-sprint-first
- Rugby World Cup 2027 venues: https://www.world.rugby/news/1019915/eight-state-of-the-art-venues-across-australia-to-host-mens-rugby-world-cup-2027 · https://www.afl.com.au/news/1461477/docklands-stadium-named-one-of-eight-stadiums-for-mens-rugby-world-cup-2027
- Victorian declared events (403 to fetch; via search): https://djsir.vic.gov.au/ticket-scalping/declared-events

---

## Appendix A: Builder brief (paste-ready)

```text
Source: docs/research/future-scale.md (prices: pricing.md; keywords/schema: seo-geo.md). en-AU spelling. All facts and prices come from config. Show nothing config doesn't confirm.

0. CONFIG (src/site.config.ts)
capabilities: { soloOperator: true, overnight: false, liveIn: false, travelNanny: false, freeMeetAndGreet: true /*confirm*/, dailyTripUpdates: true, replyWindowHours: null }
Copy switches on these flags. While overnight, liveIn and travelNanny are false, there is no price, no Service/Offer JSON-LD and no standalone page for them. Waitlist only.

1. HOMEPAGE: "Why families choose Melody" (6 cards, icon + title + one line; each card renders only if its gate is true)
- One familiar face [soloOperator]: "Every booking is me. No roster, no stranger at the door."
- No booking fees [pricing has no fees]: "$40 an hour is the price. No booking, service or app fees."
- Meet me first, free [freeMeetAndGreet]: "A 20-minute video or in-person hello before your first booking."
- Made for going away [always]: "Week Away and Fortnight Away support for grandparents, with a handover before you fly and an update each day."
- Know the total upfront [always]: "Use the calculator to see your itemised total. Parking is included for hotel bookings in central Melbourne."
- Checks you can verify [credential.verified]: "My Working with Children Check number, so you can look it up yourself." If not verified, the card reads: "What I commit to: checks, first aid, clear policies" and links to /safety.
Never: star ratings, "trusted by X families", years of experience, response-time stats, "Melbourne's #1", or competitor names.

2. HOMEPAGE SECTION: "Going away? Holiday & travel care"
Intro: "Planning a trip? I help in three ways, and I'm upfront about what I can't do yet."
Three cards:
a) "Travelling without the kids": "Daytime and after-school support so grandparents or relatives get a break. Handover before you go, an update each day." → /services/holiday-cover
b) "Visiting Melbourne with kids": "Babysitting in your hotel, apartment or Airbnb. Video hello before you arrive." Show "from $45/hr" from config. → /services/hotel-babysitting
c) "School holidays": "Holiday Days and Holiday Weeks at home." → /services/school-holidays
Slim banner below: "Overnight and live-in care: not available yet. Join the waitlist." → /services/holiday-cover#waitlist

3. /services/holiday-cover (title, meta and H1 as in seo-geo.md §3)
1) H1 + "Quick answer" box: "I don't offer overnight or live-in care yet. While you're away I take daytime and after-school shifts so whoever's minding your kids gets a break. We meet before you fly, write the routine down together, and I send you a short update each day."
2) Who it's for: parents travelling while grandparents or relatives mind the kids; the day before you fly.
3) How it works, 5 steps: plan call (free 15 min) → handover with you and the carers (30 min) → visits (3–4 hr blocks) → daily update (photos only with written consent) → quick debrief when you're home.
4) Packages, from the pricing config: Week Away, Fortnight Away, Hour Packs, Trip-Ready Session. Deposit and terms in plain words.
5) What I can and can't do, as a 2-column table. Can: daytime, after-school, school-holiday days, bedtime help until [config latestFinish], pre-trip help. Not yet: overnight, live-in, travelling with you → waitlist.
6) Before you fly: handover pack. A printable download (an HTML print stylesheet is fine): routines, food, sleep, screens, contacts, authorised pick-ups, a medical details checklist. Link out to official consent guidance (Smartraveller, Legal Aid Victoria). No legal templates; add the line "not legal advice".
7) Your options compared, qualitative only, no competitor names or prices: grandparents alone / grandparents + Melody / holiday program / live-in nanny. Columns: nights covered, carer breaks, flexibility, booking ahead.
8) Planning timeline: 8 weeks out → 2 weeks → day before → during → after.
9) Waitlist (id="waitlist"), see §4.
10) FAQ (FAQPage JSON-LD): Do you do overnights? (not yet). What if a grandparent gets sick? (extra blocks if I'm available, no guarantee). How far ahead should I book? What do the updates include? Can grandparents use our Hour Pack?
CTA: "Check my trip dates" → /book?service=holiday_cover, with trip start and end fields.
JSON-LD: Service (holiday cover, daytime support) + Offer only for the priced packages. BreadcrumbList.

4. WAITLIST FORM: request_type='waitlist'
Same Supabase lead table and server route as /book. Waitlist-specific fields go in details (jsonb).
Fields:
- service_interest* (multi): overnight_parents_home | overnight_parents_away | live_in_while_away | travel_nanny | other (+ free text)
- dates: start_date, end_date, or a dates_not_set checkbox; nights (number, optional)
- children_ages* (repeatable: years + months; NO names)
- location*: postcode/suburb, or a "visiting Melbourne" toggle + area/hotel area (no room numbers)
- adult_at_home (radio): yes, grandparent/relative staying / partly / no
- trip_region (optional): Australia / NZ / Asia / Europe / Americas / Other
- budget_band (optional, per night): under $150 | $150–250 | $250–350 | $350+ | not sure. Label it "Helps me plan. Not a quote."
- first_name*, email*, phone (optional), preferred_contact
- how_heard: Google search / Google Maps / AI assistant (ChatGPT, Gemini, Copilot, Perplexity…) / friend or family / hotel or concierge / social / other
- hidden: utm_*, landing_page, referrer, created_at
- consent* (required): "I understand overnight and live-in care isn't available yet and this doesn't book anything. Melody may email me about it. I can ask to be removed any time." + privacy policy link
- marketing_opt_in (optional, unticked): occasional updates
- honeypot + basic rate limit
Success message: "You're on the list. Overnight and live-in care isn't available yet and I can't promise when it will be. You'll hear before anyone else. Meanwhile, here's what I can do for your trip →" (link to packages).
If the Supabase env vars are missing or the insert fails, keep the form data on screen and show email/phone.
Never show waitlist counts or "spots left" publicly.
Analytics events, with no PII: waitlist_view, waitlist_submit {service_interest[]}.

5. ALL FORMS
Add how_heard (incl. AI assistant) and hidden UTM/referrer fields. Holiday-cover bookings also capture trip nights, the minder (grandparent/relative/other) and an optional trip region. Admin-only fields (no UI): outcome, lost_reason (dates_clash | prime_full | out_of_area | not_offered | price | no_reply).

6. GUIDES (/guides/<slug>; Article + BreadcrumbList; byline Melody; dated; "Quick answer" box)
Launch (briefs in seo-geo.md §7):
- leaving-kids-with-grandparents-while-you-travel
- visiting-melbourne-with-kids-hotel-babysitting
- victorian-school-holidays-2027-childcare
Next (calendar in future-scale.md §5.4):
- australian-open-with-kids-melbourne
- leaving-kids-for-a-japan-trip-2-week-plan
- easter-autumn-school-holidays-2027-childcare
- grand-prix-melbourne-with-kids
- holiday-childcare-costs-melbourne (dated price check, no competitor names)
- before-you-fly-medical-authority-checklist (official links only)
- questions-to-ask-a-babysitter-wwc-check-victoria
- europe-without-the-kids-winter-holidays-plan
- time-zone-call-planner (tool)
- overnight-babysitter-vs-night-nanny-vs-live-in-nanny (waitlist CTA)
- rugby-world-cup-2027-melbourne-with-kids
- christmas-new-year-babysitting-book-early
Printables: handover pack, grandparents' quick-start card, hotel "what to send your sitter".
```
