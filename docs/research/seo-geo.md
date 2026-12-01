# SEO + GEO strategy: Melody's Babysitting (Melbourne, VIC)

*Research date: 1 December 2026. Market: Melbourne, Victoria, Australia (AUD). Owner: SEO/GEO strategist agent.*
*Read with `docs/BRIEF.md`. The honesty rules there override anything in this file.*

---

## 0. TL;DR

1. **Melody can't win "babysitter melbourne" first.** That head term belongs to big platforms (Kiddo, Babysits, Airtasker, Find a Babysitter) and national agencies (Little Lovelies, Rockmybaby). She *can* win the **holiday and travel niche**, the **local map pack** (through a Google Business Profile set up as a service-area business), and **AI answers** to specific parent questions. Few competitors write for those questions.
2. **There's a clear content gap: supporting grandparents and relatives who mind the kids while parents travel.** No competitor we found targets it. Little Lovelies says outright that it is *"unable to assist with overnight requirements if the parents / caregivers will be travelling overseas"* ([source](https://www.littlelovelies.com.au/find-a-babysitter/melbourne)). That's Melody's hero scenario.
3. **Her pricing story is strong if it's true.** Melbourne agencies publish **$38 to $45/hr plus a $25 to $55 booking or service fee per booking** (sources in §1). A flat **$40/hr from one person, with no agency booking fee** is a clear, honest message. Only use "no booking fee" if the pricing config confirms it.
4. **GEO comes down to:** answer-first copy, consistent entity facts, clean JSON-LD (`LocalBusiness` + `Service` + `Offer`/`UnitPriceSpecification` + `Person` + `FAQPage` + `BreadcrumbList` + `Article`), dated facts (holiday dates, prices), comparison tables, an `llms.txt`, allowing AI search crawlers, and being present where AI engines look: the Google Business Profile, Bing Places, Apple Business Connect, credible local directories and "best of" lists.
5. **No review or rating markup.** `AggregateRating` and `Review` stay out until real third-party reviews exist, and even then not as self-serving markup on our own `LocalBusiness`.

---

## 1. Competitor landscape

### 1.1 How we found them (and what we could not see)

- We searched Melbourne and Australian queries (babysitter melbourne, last minute/emergency, hotel babysitting, nanny agency/live-in, school holiday nanny, visiting families/Airbnb, date night), then fetched each competitor's HTML and pulled the `<title>`, meta description, H1/H2/H3, JSON-LD `@type`s, FAQ questions, pricing text and tracking tags.
- **We could not observe live paid ads.** Google, Bing and DuckDuckGo block automated results pages, and per the brief we did **not** open the `google.com/aclk` links. Our proxy for "who advertises" is the ad-conversion and pixel tags in page source:
  - **Kiddo**: Google Ads conversion tag `AW-692820318` in the homepage source, so it very likely runs Google Ads.
  - **Little Lovelies, Juggle Street, Find a Babysitter, Placement Solutions**: Meta (Facebook) pixel, so likely Meta advertising or retargeting.
  - **Babysits, Juggle Street, Find a Babysitter, Placement Solutions**: Google Tag Manager containers, which can load Ads tags we can't see statically.
  - **To confirm:** the owner can search each brand at the Google Ads Transparency Center (adstransparency.google.com), or search incognito from Melbourne and note the advertisers **without clicking** the ads.
- **Search volume:** we have **no hard volume data**. The volume estimates below are qualitative. Get real numbers from Google Keyword Planner (free with an Ads account) and, after launch, from Search Console.

### 1.2 Competitor table (10 analysed, plus notes)

| # | Competitor | Type | Key Melbourne page `<title>` | Meta description pattern | H1 | Trust language | CTA wording | Price language (published, Dec 2026) | JSON-LD types | Structure worth noting |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Kiddo** ([kiddoapp.com.au](https://kiddoapp.com.au/babysitters/vic/melbourne/)) | National on-demand app (marketplace) | "Find a Babysitter in Melbourne \| WWCC Verified \| Kiddo" | "Find a babysitter in Melbourne tonight or weeks ahead. Every babysitter is WWCC checked, with real parent reviews…" | "Find a Babysitter in Melbourne" | "WWCC verified carers", "ID verified", "Real parent reviews", "No lock-in contracts", "As featured in" | "Book instantly", "Sign Up", download app | City page has no numbers ("view rates upfront… no surprises"); links to a separate rates guide | Organization, WebSite, **Service** (areaServed lists suburbs), OfferCatalog, **FAQPage**, BreadcrumbList, SoftwareApplication, AggregateRating; **Article** on the "tonight" page | City pages for babysitter and nanny; [/hotel-babysitter/](https://kiddoapp.com.au/hotel-babysitter/), [/emergency-childcare/](https://kiddoapp.com.au/emergency-childcare/), [/need-a-babysitter-tonight/](https://kiddoapp.com.au/need-a-babysitter-tonight/); school-holiday-dates and rates guides. **Strongest SEO and GEO player.** |
| 2 | **Little Lovelies** ([littlelovelies.com.au](https://www.littlelovelies.com.au/find-a-babysitter/melbourne)) | National agency | "Find a Babysitter in Melbourne \| Babysitting Services Melbourne" | Pipe-separated claims plus "Book via our App!"; the homepage uses ✔ ticks and "Book Today!" | "Hire Melbourne Babysitters" | Face-to-face interviews, 2+ references, WWCC and first aid verified, at least 2 yrs paid experience, "preferred partner for hotel babysitting services with many of the leading hotels", "same carer where possible", booking fee refunded if no carer found | "Book Now", "See Fees & Rates" | Booking fee **$39/shift** ($32 for 11+ shifts; **$55** with under 48h notice); hourly **$38 to $45** ($50 on public holidays); 3h minimum; sitter paid directly; cancellation fees $75/$100/full wages | Organization + self-serving AggregateRating/Review on home; FAQPage on /faqs; none on the Melbourne page | Separate pages for emergency, hotel and temp services. **Will not do overnight care when parents travel overseas.** |
| 3 | **Rockmybaby** ([rockmybaby.com.au](https://rockmybaby.com.au/babysitting-fees-melbourne)) | National agency/franchise | "Babysitters & Nannies in Melbourne \| Rates & Booking — Rockmybaby Australia" | "Book trusted, vetted babysitters and nannies in Melbourne… Clear rates… Book online today." | "Babysitters & Nannies in Melbourne" | "trusted, vetted", sitter profile emailed, sitter calls within 24h | "Book Today" | Daily booking fee **$40** (**$50** emergency within 24h); **$42/hr** standard; public holidays $50; NYE $60; Christmas $70; "Preferential" $45/hr + $150 admin; service fee at checkout; fuel and **hotel parking may apply**; ex GST | WebSite only | A rates page per city; FAQ includes "I don't know the babysitters — how do I know my child/ren will be safe?" |
| 4 | **City Babysitters** ([citybabysitters.com.au](https://www.citybabysitters.com.au/)) | Melbourne boutique family-owned agency, hotel-focused | "City Babysitters – Providing Excellent Care For Kids in Melbourne for More Than Decade" (too long, **no meta description**) | none | "Serving Melbourne 24/7" (several H1s) | "Melbourne's #1 Sitters", "Family owned boutique agency", names CBD hotels it works in, **multilingual sitters** (Chinese, Japanese, German, French, Hindi), mature sitters for under-2s, "Mums for Mums" live-in if you're away | Phone bookings | Booking fee **$35** ($45 late/same-day/public holiday); **$40/hr** Mon–Sat, $44 Sun; 3h minimum (4h Sun/PH); +$3/hr per extra child; **cash at the end, including hotel parking** | none | One long page. First on a "best babysitters Melbourne" listicle ([thebestmelbourne.com](https://thebestmelbourne.com/best-babysitters-melbourne/)). |
| 5 | **Flourish Babysitting** ([flourishbabysitting.com.au](https://www.flourishbabysitting.com.au/babysitting-nannying-services-melbourne)) | Melbourne, Mornington Peninsula and Sydney agency | "Melbourne Babysitting & Nanny Services \| Flourish" | "Trusted babysitting and nannying services for families across Melbourne, including casual, ongoing, hotel and event care." | "Babysitting and nannying services in Melbourne." | Personally reviewed bookings, ABN in footer, links to Google reviews (no markup), Acknowledgement of Country | "Enquire about care", "Start an enquiry" | **Best price transparency:** casual from **$38.50/hr** incl. super, **hotel from $45/hr**, overnight from $180, **$25 service fee**, **$50 rush fee** within 12h; **worked totals** ("3 × $38.50 plus the $25 service fee = $140.50"); *"No introductory offer is currently advertised. Any future offer will show its closing date and conditions."* ([pricing](https://www.flourishbabysitting.com.au/pricing)) | Organization, **Service**, **ChildCare** (as provider), CollectionPage | Has **llms.txt** (the only competitor that does); a [council-by-council service-areas page](https://www.flourishbabysitting.com.au/service-areas-melbourne); services include Holiday House/Airbnb and Hotel |
| 6 | **Event Nannies** ([eventnannies.com.au](https://www.eventnannies.com.au/accommodation-babysitting)) | Melbourne and Yarra Valley wedding/event nannies, plus hotel | "Hotel and accommodation babysitting service" | Generic; still uses the obsolete meta keywords tag | none (letter-spaced text) | "experienced and qualified", brings toys and activities | Email/phone | "Prices start from **$50 an hour plus $100 booking fee**" | none | Wix site, footer © 2022 (stale). A niche competitor for wedding guests at hotels. |
| 7 | **Placement Solutions** ([placementsolutions.com.au](https://www.placementsolutions.com.au/temporary-nannies)) | Kew East nanny agency | "Temporary Nannies \| Placement Solutions" | "Whether it is 7 nights or up to 6 months, we are the 'go-to' temporary care specialists." | "Temporary Nanny Educators" | "Nanny Educators", Government Child Care Subsidy (In Home Care) | Enquiry | Not on the page | Organization + PostalAddress | Live-in nannies/au pairs, newborn, nanny share, NDIS. **The benchmark for Melody's future live-in and overnight offer.** |
| 8 | **Juggle Street** ([jugglestreet.com.au](https://www.jugglestreet.com.au/)) | National neighbourhood platform | "Juggle Street \| Find a Babysitter, Nanny & Tutor near you" | "…local neighbourhood network…" | "Book a Trusted local helper today" | WWCC plus biometric/multi-factor ID, "rated and reviewed after each job", award badge | "Join as a Parent" | Positioning against agencies: "pay just 5% — not the 25%+ agencies charge" | Organization, Service, OfferCatalog, Review, AggregateRating | "Why Juggle Street, not an agency?" A comparison framing worth learning from. |
| 9 | **Babysits** ([babysits.au](https://www.babysits.au/babysitter/melbourne/)) | International marketplace | "Babysitters in Melbourne \| Babysits" | "Babysitter in Melbourne wanted? See all babysitters…" | "Babysitters in Melbourne" | WWCC shown on profiles | Sign up | Data-driven FAQ: "average babysitting rate is **$29.28** per hour" (the figure changes between crawls) | **ChildCare** per profile in ItemList, FAQPage, AggregateRating | Answers stats-based FAQs ("How many babysitters…", "average rate…"), the kind of fact AI answers quote. |
| 10 | **Find a Babysitter** ([findababysitter.com.au](https://www.findababysitter.com.au/browse/babysitter/vic/melbourne)) | Marketplace | "Find babysitters in Melbourne, VIC \| Find A Babysitter" | "…With 780 nannies available…" | "Babysitters in Melbourne, VIC" | "trusted and verified" | Browse/join | Rates article: "$25–$40 per hour… agencies $30–45 plus fees" ([source](https://images.findababysitter.com.au/articles/what-should-i-pay-a-babysitternanny)) | BreadcrumbList, ItemList | H2s include "Find a Babysitter vs Nanny Agency in Melbourne" and "Before You Find a Babysitter in Melbourne". |

**Also seen:**
- **Airtasker** has programmatic suburb pages for child care (e.g. [Melbourne](https://www.airtasker.com/au/services/child-care/melbourne/)) and ranks for broad terms.
- **Nanager** (nanager.com.au) appears in results and listicles, but its site would not load for us, so we didn't analyse it.
- **Care for Kids** (careforkids.com.au) is a directory; it returned 403 to automated fetches.
- **"Best babysitters in Melbourne" listicles** such as [thebestmelbourne.com](https://thebestmelbourne.com/best-babysitters-melbourne/) (marked up as `Article`) list City Babysitters, Little Lovelies, Peas in the Pod, Bec's Babysitting, Flourish and Nanager. **AI engines often cite pages like these.**
- **Hotels:** Park Hyatt Melbourne's FAQ says babysitting can be "arranged with advance notice through our Concierge", and Grand Hyatt Melbourne's says the concierge will "arrange reputable local babysitters" ([Park Hyatt FAQ](https://www.hyatt.com/park-hyatt/en-US/melph-park-hyatt-melbourne/faqs), [Grand Hyatt FAQ](https://www.hyatt.com/grand-hyatt/en-US/melbo-grand-hyatt-melbourne/faqs); both from search snippets, since direct fetch returned 403). Concierges are a partnership channel once Melody's credentials are verified.

### 1.3 Market price context (for copy and FAQ answers; cite with "checked Dec 2026")

| Source | What it says |
|---|---|
| Indeed (job ads, Melbourne) | Babysitter/nanny average about $40.17/hr, typical range $34–$47 ([source](https://au.indeed.com/salaries/babysitter/nanny-Salaries,-Melbourne-VIC)) |
| Babysits (asking rates, Melbourne) | Average about $29/hr ([source](https://www.babysits.au/babysitter/melbourne/)) |
| Find a Babysitter (Australia) | $25–$40/hr independent; agencies $30–$45/hr plus fees |
| Melbourne agencies (published) | $38–$45/hr plus a $25–$55 booking/service fee; rush fees $45–$55; public holidays $45–$70/hr; 3h minimum is standard |

**On-site wording:** "Melbourne agencies we checked in December 2026 publish hourly rates of about $38–$45, plus a booking or service fee of roughly $25–$55 per booking." **Don't name competitors on the site.** Their prices change, and a stale comparison could mislead under the ACL.

### 1.4 Patterns to learn from (not to copy)

1. **City pages follow one formula:** "Find a Babysitter in Melbourne" as the H1, then a 3-step "how it works", a trust trio, suburbs list, pricing paragraph and an 8–12-question FAQ with `FAQPage` markup (Kiddo).
2. **Trust is shown as specific checks**, not adjectives: WWCC, ID, first aid, references, interviews, "min 2 years' experience".
3. **Pages are built around occasions:** dinner, theatre, wedding, conference, "a hotel stay while visiting the city".
4. **Transparency is turning into a differentiator.** Flourish shows worked totals and states that no promotion is running. Melody's honesty rules fit this trend.
5. **Continuity is a weakness of agencies and platforms:** "first available sitter", "same carer where possible". Melody is structurally "the same person every time".
6. **Fees annoy parents:** booking, rush, admin, service, parking and fuel fees are everywhere. Clear all-in pricing reads as a relief.
7. **The hotel offer works by naming places** (City Babysitters lists CBD hotels) and by telling visitors what to send in advance. Multilingual sitters appeal to tourists.
8. **Schema maturity is low** outside Kiddo, Babysits and Flourish. Clean entity markup is an easy edge.
9. **Of the sites we checked, only Flourish publishes `llms.txt`.**

---

## 2. Keyword universe (clustered by intent)

Volume is a **qualitative estimate** (High/Med/Low/Very low); we have no hard data. Priority reflects fit × winnability × revenue for a new solo sitter.
**P1** = target now. **P2** = support now, expect slow gains. **P3** = later or only on a waitlist.

### A. Local transactional

| Keyword | Est. volume | Competition | Priority | Target page |
|---|---|---|---|---|
| babysitter melbourne | High | Very high (platforms, agencies) | P2 (long game) | `/` |
| babysitting services melbourne / babysitting melbourne | Med | High | P2 | `/services`, `/` |
| babysitter near me / babysitters near me | High (local-pack driven) | High; **won through GBP proximity, not page copy** | P1 via GBP | GBP + `/` |
| babysitter [suburb] (e.g. "babysitter brunswick") | Low each | Medium (Airtasker, Babysits programmatic pages) | P2 via GBP service areas; suburb pages only when non-thin (§8.4) | GBP, `/about#areas` |
| date night babysitter melbourne / evening babysitter melbourne | Low–Med | Medium | P1 | `/services/date-night` |
| weekend babysitter melbourne / saturday night babysitter | Low | Medium | P2 | `/services/date-night` |
| babysitter for wedding melbourne | Low | Medium (Event Nannies, Flourish) | P2 | `/services/date-night`, `/services/hotel-babysitting` |
| after school babysitter melbourne / after school nanny melbourne | Low–Med | Medium (Kiddo nanny page) | P1 (recurring revenue) | `/services/after-school` |
| book a babysitter melbourne | Low | Medium | P2 | `/book` |
| last minute babysitter melbourne / babysitter tonight / emergency babysitter | Med | High (Kiddo, Little Lovelies) | **P3: only if Melody can really take same-day bookings.** Never promise availability. | `/faq` answer only |

### B. Holiday and travel (core niche)

| Keyword | Est. volume | Competition | Priority | Target page |
|---|---|---|---|---|
| hotel babysitter melbourne / hotel babysitting melbourne | Low–Med | Medium (Kiddo national page, Little Lovelies, City Babysitters, Flourish) | **P1** | `/services/hotel-babysitting` |
| babysitter for tourists melbourne / babysitter visiting melbourne | Low | Low | **P1** | `/services/hotel-babysitting` |
| airbnb babysitter melbourne / holiday rental babysitter | Low | Low–Med | P1 | `/services/hotel-babysitting` |
| babysitter melbourne cbd / southbank / docklands | Low | Medium | P1 if in her service area | `/services/hotel-babysitting` |
| melbourne with kids babysitter / things to do in melbourne without kids | Low–Med (informational) | Medium | P2 | guide B |
| school holiday care melbourne / school holiday babysitter melbourne | Med (seasonal peaks) | Medium (OSHC programs, Kiddo) | **P1** | `/services/school-holidays` |
| school holiday nanny melbourne / holiday nanny melbourne | Low–Med | Medium | P1 | `/services/school-holidays` |
| victorian school holidays 2027 / vic school term dates 2027 | **High** (informational, seasonal) | High (gov, schools, Kiddo) | P2 (brand exposure + links) | guide C |
| childcare while parents travel / babysitter while parents on holiday | Low | **Very low (gap)** | **P1** | `/services/holiday-cover` |
| grandparents looking after grandchildren while parents travel / help for grandparents babysitting | Low | **Very low (gap)** | **P1** | `/services/holiday-cover`, guide A |
| consent letter for grandparents (travel/medical) australia | Low–Med (informational) | Medium (legal template sites) | P2 | guide A |
| leaving kids with grandparents while on holiday | Low | Low | P1 | guide A |

### C. Trust and safety questions (GEO magnets)

| Question/keyword | Priority | Target |
|---|---|---|
| do babysitters need a working with children check victoria | P1 | `/safety`, `/faq` |
| how to check a working with children check victoria | P1 | `/safety` |
| questions to ask a babysitter / how to choose a babysitter | P1 | `/safety`, `/faq` |
| is it safe to leave kids with a babysitter in a hotel | P2 | `/services/hotel-babysitting` |
| babysitter first aid / cpr | P2 | `/safety` |
| can a babysitter give my child medicine | P2 | `/faq` |
| babysitter vs nanny vs agency | P2 | `/faq` (comparison table) |
| what does a babysitter do / babysitter duties | P3 | `/services` |

### D. Price questions

| Question/keyword | Priority | Target |
|---|---|---|
| how much is a babysitter in melbourne / babysitting rates melbourne / babysitter cost per hour melbourne | **P1** | `/pricing`, `/faq` |
| babysitter rates 2027 australia | P2 | `/pricing` (dated) |
| how much to pay a babysitter for 2 / 3 kids | P2 | `/pricing` |
| babysitter public holiday rates | P2 | `/pricing` |
| agency booking fee vs independent babysitter | P2 | `/pricing` comparison table |
| can I use child care subsidy for a babysitter | P2 | `/faq` |
| how much does hotel babysitting cost melbourne | P1 | `/services/hotel-babysitting`, guide B |

### E. Future: live-in, overnight, travel nanny (waitlist only)

| Keyword | Est. volume | Priority | Handling |
|---|---|---|---|
| live in nanny melbourne | Low–Med | P3 | Waitlist section on `/services/holiday-cover`. **No dedicated page until offered.** |
| overnight babysitter melbourne / overnight nanny melbourne | Low–Med | P3 | Same. State clearly that it's not available yet. |
| temporary live-in nanny while parents travel | Very low | P3 | Same |
| travel nanny melbourne / holiday nanny that travels | Low | P3 | Same |
| night nanny melbourne (newborn) | Med | Out of scope | Not targeted |

**Rule:** never build pages that rank for services Melody can't deliver. Waitlist copy says "not available yet" in the first sentence.

---

## 3. Page-by-page keyword map

**Title pattern:** `{Page keyword} | Melody's Babysitting`. All titles ≤60 characters and all metas ≤155 characters, checked by script. Use en-AU spelling. Pull prices from config. If the config rate changes, update the strings that contain `$40`.

### `/`
- **Primary:** babysitter melbourne. **Secondary:** babysitting melbourne, babysitter near me, local babysitter melbourne, date night/after-school/school holiday/hotel babysitter (links out).
- **Title (46):** Babysitter in Melbourne | Melody's Babysitting
- **Meta (151):** Melody is a Melbourne babysitter for date nights, after-school care, school holidays and families visiting on holiday. $40/hr. Check your dates online.
- **H1:** Your Melbourne babysitter, the same familiar face every time
- **H2s:** Babysitting for the moments you need it · Going away? Help for whoever's minding the kids · How booking works · What you can count on · Simple, upfront pricing · Founding Families · Questions parents ask
- **Answer-first intro (≤60 words):** "Melody's Babysitting is an independent babysitting service in Melbourne, run by Melody. I care for children in your home, hotel or holiday rental: date nights, after-school, school-holiday days, and daytime help while you travel. It's $40 an hour, you book online, and it's the same person every time."

### `/pricing`
- **Primary:** babysitting rates melbourne. **Secondary:** how much is a babysitter melbourne, babysitter cost per hour, babysitter membership/regular family plan, school holiday babysitting price.
- **Title (58):** Babysitting Rates Melbourne: $40/hr | Melody's Babysitting
- **Meta (153):** Clear babysitting prices in Melbourne: $40 an hour, regular-family plans and holiday bundles, with worked examples so you know the total before you book.
- **H1:** Babysitting prices, clearly laid out
- **H2s:** Hourly rate · Regular-family plans · Holiday and school-holiday bundles · What a typical booking costs · How independent and agency pricing compare · Extras, public holidays and cancellations · Founding Families offer
- **Must include:** worked totals, e.g. "3-hour date night = 3 × $40 = $120"; a "Last updated {date}" stamp; a comparison table (see §6.4).

### `/book`
- **Primary:** book a babysitter melbourne. **Secondary:** babysitter availability melbourne, babysitting enquiry.
- **Title (53):** Book a Babysitter in Melbourne | Melody's Babysitting
- **Meta (145):** Request a babysitting booking with Melody in a few minutes. Share your dates, suburb and children's ages, and she'll confirm with you personally.
- **H1:** Check Melody's availability
- **H2s:** Tell me about your booking · What happens next · Prefer to talk first? · How your details are used
- Indexable. Keep the form above the fold and the copy short.

### `/services`
- **Primary:** babysitting services melbourne. **Secondary:** types of babysitting, babysitter for hotel/date night/after school/school holidays.
- **Title (56):** Babysitting Services in Melbourne | Melody's Babysitting
- **Meta (146):** Date nights, after-school care, school-holiday days, hotel babysitting for visiting families and daytime help while parents travel. See what fits.
- **H1:** Babysitting services for Melbourne families
- **H2s:** Date nights and evenings · After-school care · School holiday days · Hotel and holiday-let babysitting · Help while you travel · Not offered yet: overnight and live-in care · Where I babysit

### `/services/date-night`
- **Primary:** date night babysitter melbourne. **Secondary:** evening babysitter melbourne, weekend babysitter melbourne, babysitter for a wedding/event, regular date night.
- **Title (54):** Date Night Babysitter Melbourne | Melody's Babysitting
- **Meta (142):** An evening babysitter in Melbourne for dinner, a show or a wedding. Melody follows your bedtime routine and texts when they're asleep. $40/hr.
  - The "texts when they're asleep" line is a policy promise. Confirm it with Melody.
- **H1:** Date night babysitting in Melbourne
- **H2s:** What an evening with me looks like · Your bedtime routine, kept · Regular date nights · Evening pricing · Date night questions

### `/services/after-school`
- **Primary:** after school babysitter melbourne. **Secondary:** after school nanny melbourne, after school care at home, school pick up babysitter (only if transport is offered).
- **Title (56):** After-School Babysitter Melbourne | Melody's Babysitting
- **Meta (150):** Regular after-school care at home in Melbourne: afternoon tea, homework and play until you're home. The same familiar face each week. Ask about spots.
- **H1:** After-school care at home in Melbourne
- **H2s:** A typical afternoon · School pick-ups *(only if offered)* · Weekly spots · Pricing for regular care · After-school questions

### `/services/school-holidays`
- **Primary:** school holiday babysitter melbourne. **Secondary:** school holiday care melbourne, school holiday nanny melbourne, holiday care at home, victorian school holidays 2027.
- **Title (58):** School Holiday Babysitter Melbourne | Melody's Babysitting
- **Meta (152):** Half or full days of school-holiday care in your Melbourne home, with local outings and a plan for each day. Book early for the 2027 Victorian holidays.
  - "Local outings" only if Melody takes children out. Confirm.
- **H1:** School holiday care in your Melbourne home
- **H2s:** 2027 Victorian school holiday dates · Half days and full days · What we'll do · Holiday bundles · Booking early · School holiday questions
- **2027 dates** (government schools, from [vic.gov.au](https://www.vic.gov.au/school-term-dates-and-holidays-victoria), checked 1 Dec 2026):
  - Term 1: Wed 27 Jan (students start Thu 28 Jan) to Thu 25 Mar
  - Term 2: Mon 12 Apr to Fri 25 Jun
  - Term 3: Mon 12 Jul to Fri 17 Sep
  - Term 4: Mon 4 Oct to Fri 17 Dec
  - Term 4 2026 ends Fri 18 Dec 2026
  - Holidays fall between those dates
  - Show "Checked against vic.gov.au on {date}. Catholic and independent schools may differ."

### `/services/hotel-babysitting`
- **Primary:** hotel babysitter melbourne. **Secondary:** hotel babysitting melbourne, babysitter for tourists melbourne, airbnb babysitter melbourne, babysitter melbourne cbd, in-room babysitting, babysitter for wedding guests.
- **Title (52):** Hotel Babysitter in Melbourne | Melody's Babysitting
- **Meta (149):** Visiting Melbourne with kids? Melody babysits in your hotel, apartment or Airbnb so you can enjoy dinner, a show or an event. Book before you arrive.
- **H1:** Hotel and holiday-let babysitting in Melbourne
- **H2s:** How it works for visiting families · What to send me before you arrive · Where I can come · Parking, travel and hotel rules · Pricing for hotel bookings · Hotel babysitting questions
- **Note:** list only areas Melody really covers (e.g. CBD, Southbank, Docklands, St Kilda). Be upfront about parking: competitors bill it as an extra.

### `/services/holiday-cover`
- **Primary:** childcare while parents travel (Melbourne). **Secondary:** help for grandparents minding grandchildren, babysitter while parents on holiday, overnight babysitter melbourne (waitlist), live in nanny melbourne (waitlist).
- **Title (59):** Melbourne Childcare While You Travel | Melody's Babysitting
- **Meta (149):** Going away without the kids? Melody backs up grandparents or relatives with daytime care and routines. Overnight and live-in care: join the waitlist.
- **H1:** Going away? Support for whoever's minding the kids
- **H2s:** How holiday cover works · Backing up grandparents and relatives · Before you fly: the handover pack · Not yet: overnight and live-in care (join the waitlist) · Book early for your trip dates · Holiday cover questions
- **Answer-first intro:** "I don't offer overnight or live-in care yet. While you're away, I can take daytime shifts so grandparents or relatives get a break: school-holiday days, after-school blocks and bedtime help. Before you leave, we meet, write down the routine together and agree when I'll send updates."
  - Include the after-school blocks, bedtime help, pre-trip meeting and updates **only if true**.

### `/safety`
- **Primary:** babysitter working with children check victoria. **Secondary:** how to check a WWC check, safe babysitter melbourne, questions to ask a babysitter, babysitter first aid.
- **Title (60):** Babysitter Safety & Checks, Melbourne | Melody's Babysitting
- **Meta (139):** The checks, training and house rules behind every booking with Melody, plus how to verify a Victorian Working with Children Check yourself.
- **H1:** Safety first, and you can check it
- **H2s:** Checks and credentials · How to verify a Working with Children Check · My rules on every booking · If something goes wrong · Your family's privacy · Questions to ask any babysitter
- **Credentials display:** credentials render "Verified" only from config with `verified: true`. Otherwise show the "My commitment" wording (see BRIEF).

### `/about`
- **Primary:** Melody babysitter melbourne (entity/brand). **Secondary:** about Melody's Babysitting, independent babysitter melbourne.
- **Title (57):** About Melody, Melbourne Babysitter | Melody's Babysitting
- **Meta (136):** Meet Melody, the person behind Melody's Babysitting: why she babysits, how she works with families and what she's building in Melbourne.
- **H1:** Hi, I'm Melody
- **H2s:** Why I babysit · How I work with families · Where I'm based and where I travel · What I'm building · Be one of my Founding Families
- **Content:** real facts only. No invented years of experience. Use an illustration until a real photo is supplied.

### `/faq`
- **Primary:** babysitting questions melbourne. **Secondary:** all cluster C and D questions.
- **Title (60):** Babysitter FAQs for Melbourne Parents | Melody's Babysitting
- **Meta (147):** Straight answers for Melbourne parents on babysitting prices, safety checks, cancellations, hotel stays, school holidays and care while you travel.
- **H1:** Questions parents ask
- **H2s (groups):** Booking and availability · Prices and payment · Safety and checks · Hotels and visiting families · Holidays and travel · Overnight and live-in care

### `/guides`
- **Primary:** guides for melbourne parents. **Secondary:** school holidays melbourne planning, travelling without kids.
- **Title (51):** Guides for Melbourne Parents | Melody's Babysitting
- **Meta (153):** Plain-English guides for Melbourne parents: childcare around Victorian school holidays, travelling without the kids, and visiting the city with children.
- **H1:** Guides for Melbourne parents
- **H2s:** Holidays and travel · School holidays · Choosing a babysitter

### `/guides/<slug>`
- See §7 for the 3 briefs.
- **Template:** H1 = article title. Byline "By Melody" (linked to `/about`). Show published and updated dates. Start with a 2–3 sentence answer-first summary and a "Quick answer" box. Use question-shaped H2s. End with a soft CTA to the matching service page.
- **Title:** may drop the brand suffix if needed to stay ≤60 characters.

---

## 4. Original phrase bank (en-AU, honest-by-default)

Written fresh from the patterns in §1.4. Phrases marked *(if true)* need a confirmed policy or config value first.

**Headlines and hooks**
- The same familiar face, every booking.
- One babysitter, not a roster.
- Go out. I've got bedtime.
- Your routine, not mine.
- Book before you board.
- Visiting Melbourne? Have dinner on Southbank while I settle the kids in your room. *(if the CBD is in her service area)*
- Going away without the kids? Let's make sure whoever's minding them has backup.
- Grandparents do the cuddles. I'll take the long afternoons.
- Holidays are long. Let's break them into good days.

**Trust: specifics, not adjectives**
- Here's exactly what I check, and how you can check it too.
- You'll meet me before your first booking. *(if true)*
- I'll text you when they're asleep. *(policy; confirm)*
- I never post photos of your children. Ever.
- I keep your family's details private and only ask for what I need.
- Credentials, when verified: "Working with Children Check: verified {month year}". Otherwise: "I'm committed to holding a current Victorian Working with Children Check, and I'll show you the card before I start."

**Process (3 steps)**
- Tell me your dates → We have a quick chat → I'm there, on time, with your routine in hand.
- A one-page handover for every family: routines, allergies, emergency numbers.

**Price**
- $40 an hour. That's the price.
- No agency booking fee, no rush fee. *(only if the pricing config confirms)*
- See the total before you book: 3 hours = $120.
- One person, one price, no middleman.

**Holiday and travel**
- Trip booked? Lock in your support dates now. Holiday periods fill first.
- While you're away: daytime shifts, school-holiday days and a routine that stays the same.
- Overnight and live-in care isn't available yet. Join the waitlist and you'll hear first.

**CTAs (verb-first, specific)**
- Check my availability
- Ask about your dates
- Plan a meet-and-greet *(if offered)*
- Hold my holiday dates
- Join the overnight-care waitlist
- Become a Founding Family

**Avoid (risky or untrue for Melody)**
- "Melbourne's #1"
- "trusted by thousands"
- "fully vetted" (no third party vets her)
- "24/7"
- "emergency babysitter" or "available tonight" (unless real)
- "verified" (until the config flag is set)
- any star counts or "real parent reviews" before real reviews exist
- countdowns or "only 2 spots left" unless literally true and shown with the date

---

## 5. Parent FAQs: short answer drafts (en-AU)

`{…}` = value from config. **Bold notes** = conditional. Put every Q&A shown on a page into that page's `FAQPage` JSON-LD **verbatim**.

**Booking and availability**
1. **How do I book Melody?**
   Use the booking form with your dates, suburb and children's ages. I'll reply personally to confirm and arrange a quick chat before your first booking.
2. **How far ahead should I book?**
   As early as you can, especially for Friday and Saturday nights, school holidays and trip dates. Short-notice requests are welcome, but I can't promise I'll be free.
3. **Is there a minimum booking?**
   Yes, {min_hours} hours, so the trip is worthwhile for both of us and the children get settled care. **(Config)**
4. **Can we meet before the first booking?**
   Yes. I'd like to meet you and the children first, go through your routine and answer your questions. **(Confirm whether it's free and how long.)**

**Prices and payment**
5. **How much does a babysitter cost in Melbourne?**
   Melbourne agencies we checked in December 2026 publish about $38–$45 an hour plus a booking or service fee of roughly $25–$55 per booking. Independent sitters often charge $30–$40 an hour. I charge $40 an hour. **(Add "with no booking fee" only if true.)**
6. **What does a 3-hour date night cost?**
   3 × $40 = $120. Public holidays and extra children may cost more; see Pricing. **(Config)**
7. **Can I use the Child Care Subsidy for a babysitter?**
   Generally, no. The Child Care Subsidy is paid through approved services: centre-based day care, family day care, outside school hours care and In Home Care. A private babysitter isn't an approved service. Check with Services Australia for your situation.
8. **What's your cancellation policy?**
   {cancellation_policy}. I keep it simple and tell you before you book. **(Config)**

**Safety and checks**
9. **Do you have a Working with Children Check?**
   **(Verified)** Yes. I hold a current Victorian WWC Clearance, and you can check its status online with the card number and my surname.
   **(Not verified)** I'm committed to holding a current Victorian WWC Clearance before I care for any child, and I'll show you the card.
10. **Do babysitters in Victoria legally need a WWC Check?**
    Victoria lists "babysitting or child minding services arranged by a commercial agency" as child-related work that needs a clearance. Private arrangements aren't clearly covered by that category, but a check is still the best basic safeguard. Ask any sitter for theirs.
11. **How can I check a babysitter's WWC Check?**
    Use the Working with Children Check status checker on Service Victoria. Enter the first 8 characters of the card number and the person's surname, or scan the QR code on their digital card.
12. **Are you trained in first aid and CPR?**
    **(Verified)** Yes, {course}, completed {date}.
    **(Not verified)** I'm committed to completing {course} before my first booking.
13. **Will you post photos of my children?**
    Never. I don't share photos of children online. Any photo I send goes privately to you.
14. **What happens in an emergency?**
    I call 000 first, then you. Before the first booking we write down your emergency contacts, allergies, medicines and nearest hospital.

**Hotels and visiting families**
15. **Can you babysit in our hotel room or Airbnb?**
    Yes, in {service_area}. Check your hotel's visitor rules. Send me your hotel name, room arrangements and the children's routine before you arrive.
16. **Do Melbourne hotels provide babysitters?**
    Some hotel concierges will arrange a local babysitter if you give them notice. You can also book a sitter directly, which lets you speak to them before you travel.
17. **Who pays for hotel parking?**
    {parking_policy}. I'll tell you the total before you confirm. **(Config)**

**Holidays and travel**
18. **Can you look after our kids while we're overseas?**
    Not overnight or live-in yet. I can take daytime shifts so grandparents or relatives minding your children get a break. Join the waitlist for overnight care.
19. **What should grandparents have if they're minding the kids while we travel?**
    A written routine, emergency contacts, a copy of each child's Medicare card, allergy or asthma plans, and a signed letter giving them authority for everyday and medical decisions. Get legal advice if there are parenting orders. (Not legal advice.)
20. **Do you work during the school holidays?**
    Yes, with half and full days in your home. 2027 Victorian holidays fill early, so book once your plans are set.

**Overnight and live-in**
21. **Do you offer overnight or live-in nanny care?**
    Not yet. I'm only offering what I can do well right now. Join the waitlist and you'll hear first when it opens.

**Reviews**
22. **Do you have reviews?**
    I'm just starting out, so not yet. I'd rather earn reviews than invent them. My first families get a Founding Families offer, and I'll ask every family for honest feedback on Google.

---

## 6. GEO plan (generative-engine optimisation)

### 6.1 Principles, grounded in Google's own guidance

Google's AI-search guidance ([AI features and your website](https://developers.google.com/search/docs/appearance/ai-features); [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)) says:
- A page must be **indexed and eligible for a snippet** to be a supporting link in AI Overviews and AI Mode. There are **no extra technical requirements and no special schema**.
- Write **non-commodity content**: first-hand experience and a unique point of view.
- Use clear headings and sections, and support text with images and video.
- **Don't generate pages for every query variation.** Scaled content can violate spam policy.
- Structured data should **match the visible text**.
- **llms.txt isn't used by Google Search.** It's harmless for other tools.
- **Google Business Profile** feeds local results in AI responses.

### 6.2 On-page tactics

1. **Answer first.**
   - Each page and section opens with a 40–60 word direct answer: who, what, where, how much, and what's not offered.
   - Then give the detail.
   - Phrase H2s as questions on service pages and guides ("How much does hotel babysitting cost in Melbourne?").
2. **Explicit facts with units.**
   - "$40 per hour (AUD)", "minimum {n} hours", "service area: {suburbs}", "not offered: overnight, live-in".
   - Engines quote precise, unambiguous sentences.
3. **Dated facts.**
   - Show "Last updated {date}" on `/pricing`, `/services/school-holidays` and every guide.
   - Use `dateModified` in the Article JSON-LD.
   - Refresh holiday dates every September for the next year.
4. **Comparison tables.** Engines extract these readily:
   - `/pricing`: "Independent babysitter vs agency vs app": who you meet, booking fee, typical hourly range, continuity, cancellation terms. Use generic categories, not brand names.
   - `/faq`: "Babysitter vs nanny vs au pair vs holiday program".
   - Guide A: "Childcare options while you travel": grandparents only / grandparents + daytime sitter / live-in nanny / holiday program.
   - Guide B: "Ways to get a sitter at your hotel": concierge / agency / app / independent.
5. **First-hand voice.** Write in Melody's first person with concrete routines ("I bring a quiet-time bag…" *if true*). This is the "non-commodity" signal.
6. **Entity consistency.**
   - Use one canonical description sentence, verbatim, in the site footer, the `LocalBusiness.description`, `llms.txt`, GBP, Apple Business Connect, Bing Places and directories:
     > "Melody's Babysitting is an independent babysitting service in Melbourne, Victoria, run by Melody. Date nights, after-school care, school-holiday days, hotel babysitting for visiting families, and daytime support while parents travel."
   - Use the same name, phone, email, URL and service-area list everywhere.
   - Fill in `sameAs` once profiles exist.
7. **Crawl access** (`robots.ts`):
   - Allow Googlebot, Bingbot, Applebot, **OAI-SearchBot** and ChatGPT-User (ChatGPT search), **PerplexityBot**, and **Claude-SearchBot** and Claude-User.
   - Training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot) are an **owner decision**. Default is allow, since blocking them doesn't help ranking and might reduce brand presence in model knowledge.
   - Include `sitemap.xml` with `lastModified`.
8. **Index everywhere AI engines read:**
   - Google Search Console, including the generative AI performance report the guide mentions.
   - **Bing Webmaster Tools + IndexNow.** Bing's index feeds several assistants, including, as widely reported, parts of ChatGPT search.
   - **Bing Places** (can import from GBP).
   - **Apple Business Connect** (Siri and Apple Maps).
9. **Earn citations honestly.** AI answers for "best babysitter in Melbourne" lean on listicles and directories (e.g. thebestmelbourne.com, Melbourne Playgrounds' babysitters category).
   - Once credentials are verified and real reviews exist, email editors with a factual pitch.
   - Never pay for fake mentions. Google's guide also says inauthentic mentions don't help much.
10. **Measure monthly.**
    - Run 10 fixed prompts (e.g. "hotel babysitter Melbourne", "who can help grandparents mind kids while we travel Melbourne", "how much is a babysitter in Melbourne") in Google AI Mode, ChatGPT search, Perplexity and Claude.
    - Log whether we're cited and which competitor is.

### 6.3 JSON-LD plan

**Rules:**
- Generate the markup from `src/site.config.ts`.
- Mark up only what's visible on the page.
- Validate with Google's Rich Results Test and validator.schema.org.
- Use `@id`s so nodes link up: `{SITE}/#business`, `{SITE}/#melody`, `{SITE}/#website`.

**LocalBusiness vs ChildCare: decision = `LocalBusiness`.**
- schema.org defines `ChildCare` as **"A Childcare center"** ([schema.org/ChildCare](https://schema.org/ChildCare)): a facility.
- In Australia, "child care" also implies regulated, CCS-approved services. Labelling a mobile solo babysitter as a childcare centre is semantically wrong, and parents or engines could read it as regulatory approval.
- So use `LocalBusiness` with `areaServed` and **no street address**: `PostalAddress` with locality, region and country only, matching the hidden GBP address. **No `geo` coordinates of her home.**
- Revisit if Melody ever runs a premises-based service.

| Type | Where | Key properties | Notes |
|---|---|---|---|
| `WebSite` | `/` | `@id #website`, `name`, `url`, `publisher → #business` | Helps the site-name display. No `SearchAction` (no site search). |
| `LocalBusiness` | `/` (full node); other pages reference `#business` | `name`, `url`, `description` (canonical sentence), `telephone`/`email` (only if real), `areaServed` (array of `City`/`Place` from config), `address` (locality "Melbourne", region "VIC", country "AU"), `priceRange` ("$40 per hour"), `currenciesAccepted` "AUD", `paymentAccepted` (config), `founder → #melody`, `knowsAbout`, `sameAs` (when they exist), `logo`/`image` (brand illustration), `hasOfferCatalog` (services) | **No `aggregateRating`, no `review`.** No `openingHoursSpecification` unless hours are fixed. |
| `Service` | each `/services/*` and `/pricing` | `@id {url}#service`, `name`, `serviceType: "Babysitting"`, `provider → #business`, `areaServed`, `audience` (`PeopleAudience`, e.g. "Families visiting Melbourne"), `offers` | Do **not** create a Service for overnight or live-in (not offered). |
| `Offer` + `UnitPriceSpecification` | inside each Service | `priceCurrency: "AUD"`, `priceSpecification: { @type: UnitPriceSpecification, price: 40, priceCurrency: "AUD", unitCode: "HUR", unitText: "hour" }`; optional `eligibleQuantity: { QuantitativeValue, minValue: {min_hours}, unitCode: "HUR" }` | Plans and bundles: separate `Offer`s with their real terms from config. |
| `Person` | `/about` (full), referenced elsewhere | `@id #melody`, `name: "Melody"`, `jobTitle: "Babysitter"`, `worksFor → #business`, `knowsAbout`, `hasCredential` (`EducationalOccupationalCredential`) **only when config `verified: true`** | **Never** put a WWC card number in markup. |
| `FAQPage` | `/faq` plus any page with a visible FAQ block | `mainEntity` Question/Answer, copied verbatim from the visible text | Google limits FAQ rich results to authoritative government and health sites, so **don't expect a SERP feature**. It's still cheap, machine-readable Q&A for other engines. |
| `BreadcrumbList` | every page except `/` | Home › Services › Hotel babysitting | |
| `Article` (or `BlogPosting`) | `/guides/<slug>` | `headline`, `description`, `author → #melody`, `publisher → #business`, `datePublished`, `dateModified`, `image`, `mainEntityOfPage` | |
| `AboutPage` / `CollectionPage` / `ContactPage` | `/about`, `/guides`, `/book` | Optional WebPage subtypes | |

**Never:**
- `AggregateRating`, `Review` or star markup on our own business.
  - Google treats `LocalBusiness`/`Organization` reviews published by the business itself as self-serving and not eligible.
  - It would also break the BRIEF's honesty rules.
- `HowTo` markup (deprecated).
- `JobPosting` until there is a real job.

**Example node (paste and fill from config):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://{domain}/#business",
      "name": "Melody's Babysitting",
      "url": "https://{domain}/",
      "description": "Melody's Babysitting is an independent babysitting service in Melbourne, Victoria, run by Melody. Date nights, after-school care, school-holiday days, hotel babysitting for visiting families, and daytime support while parents travel.",
      "address": {"@type": "PostalAddress", "addressLocality": "Melbourne", "addressRegion": "VIC", "addressCountry": "AU"},
      "areaServed": [{"@type": "City", "name": "Melbourne"}],
      "priceRange": "$40 per hour",
      "currenciesAccepted": "AUD",
      "founder": {"@id": "https://{domain}/#melody"}
    },
    {
      "@type": "Service",
      "@id": "https://{domain}/services/hotel-babysitting#service",
      "name": "Hotel babysitting in Melbourne",
      "serviceType": "Babysitting",
      "provider": {"@id": "https://{domain}/#business"},
      "areaServed": [{"@type": "City", "name": "Melbourne"}],
      "audience": {"@type": "PeopleAudience", "audienceType": "Families visiting Melbourne"},
      "offers": {
        "@type": "Offer",
        "priceCurrency": "AUD",
        "priceSpecification": {"@type": "UnitPriceSpecification", "price": 40, "priceCurrency": "AUD", "unitCode": "HUR", "unitText": "hour"}
      }
    }
  ]
}
```

### 6.4 llms.txt (`/public/llms.txt` or a route handler; generate from config so facts stay in sync)

```
# Melody's Babysitting
> {canonical description sentence}. Rate: $40 per hour (AUD). Not offered yet: overnight, live-in and travel-nanny care (waitlist).

## Key facts
- Service area: {suburbs list}
- Booking: {SITE}/book (online request; personal confirmation)
- Minimum booking: {min_hours} hours
- Credentials: {only verified items with month/year; otherwise "see /safety"}
- Last updated: {date}

## Services
- [Date nights]({SITE}/services/date-night): …
- [After-school care]({SITE}/services/after-school): …
- [School holidays]({SITE}/services/school-holidays): …
- [Hotel and holiday-let babysitting]({SITE}/services/hotel-babysitting): families visiting Melbourne
- [Help while you travel]({SITE}/services/holiday-cover): daytime support for grandparents/relatives; overnight waitlist

## Pricing and policies
- [Pricing]({SITE}/pricing) · [Safety]({SITE}/safety) · [FAQ]({SITE}/faq) · [Privacy]({SITE}/privacy)

## Guides
- [Leaving kids with grandparents while you travel]({SITE}/guides/leaving-kids-with-grandparents-while-you-travel)
- [Visiting Melbourne with kids: hotel babysitting]({SITE}/guides/visiting-melbourne-with-kids-hotel-babysitting)
- [Victorian school holidays 2027: childcare planner]({SITE}/guides/victorian-school-holidays-2027-childcare)
```

---

## 7. Guide-article briefs (holiday and travel intent)

All guides:
- Byline Melody, linked to `/about`.
- Published and updated dates.
- A "Quick answer" box (≤60 words).
- Question-shaped H2s.
- At least one comparison table.
- Cite official sources inline.
- A soft CTA to the matching service.
- `Article` + `BreadcrumbList` JSON-LD (+ `FAQPage` if there's a visible FAQ).
- 1,400–2,000 words.
- **Not legal or medical advice** disclaimers where relevant.
- No AI images of children; use illustrations or icons.

### Guide A: `/guides/leaving-kids-with-grandparents-while-you-travel`
- **Title (47):** Leaving Kids With Grandparents While You Travel
- **Meta (144):** Going overseas without the kids? A Melbourne parent's checklist for grandparents: routines, medical consent, emergency contacts and backup care.
- **H1:** Leaving the kids with grandparents while you travel: a Melbourne checklist
- **Intent:** parents planning an adults-only trip (e.g. two weeks in Japan) who are anxious about the minders coping.
- **Primary keyword:** leaving kids with grandparents while on holiday. **Secondary:** consent letter for grandparents australia, medical consent form child grandparent, help for grandparents babysitting, childcare while parents travel.
- **H2 outline:**
  1. Quick answer: the 5 things grandparents need before you fly
  2. Who's minding, and is it too much for one person? (energy, school runs, illness)
  3. The handover pack: routines, food, sleep, screens, school/kinder contacts and authorised pick-ups
  4. Medical details and consent
     - Copy of each child's Medicare card. Legal Aid Queensland's grandparent guide says grandparents can claim Medicare for a grandchild in their care ([PDF](https://legalaid.qld.gov.au/files/assets/public/publications/relationships-and-children/having-a-grandchild-in-your-care.pdf)); confirm with Medicare on 132 011.
     - Allergy and asthma action plans, GP details, nearest emergency department.
     - A signed authority letter for everyday and medical decisions.
     - If there are parenting orders, check them and get advice ([Legal Aid Victoria](https://www.legalaid.vic.gov.au/find-legal-answers/parenting-arrangements-and-child-contact/relocating-or-travelling-with-children)).
     - Note that [Smartraveller](https://www.smartraveller.gov.au/before-you-go/who-you-are/children) recommends consent letters when children *travel* with a grandparent (different from staying home).
  5. Staying in touch across time zones (e.g. Japan is 1 hour behind Melbourne in AEST and 2 hours behind in AEDT). Set call times that suit bedtime.
  6. Building in breaks: scheduling a babysitter for daytime blocks or bedtime help
  7. Comparison table: grandparents alone / grandparents + daytime sitter / live-in nanny / holiday program
  8. Printable checklist
  9. FAQ (3–4 questions)
- **CTA:** "Plan support for your trip dates" → `/services/holiday-cover`.

### Guide B: `/guides/visiting-melbourne-with-kids-hotel-babysitting`
- **Title (47):** Visiting Melbourne With Kids: Hotel Babysitting
- **Meta (133):** How hotel babysitting works in Melbourne: your options, typical costs, what to check, and what to send your sitter before you arrive.
- **H1:** Visiting Melbourne with kids: how hotel babysitting works
- **Intent:** interstate and international families planning a trip, wedding or conference who want a night out.
- **Primary keyword:** hotel babysitter melbourne. **Secondary:** babysitter for tourists melbourne, airbnb babysitter melbourne, how much does hotel babysitting cost melbourne, melbourne with kids.
- **H2 outline:**
  1. Quick answer
  2. Your four options: hotel concierge, agency, app, independent sitter. Comparison table: who you meet beforehand, typical fees, notice needed, continuity.
  3. What it costs in Melbourne. Published agency ranges, checked Dec 2026; parking and booking fees to ask about.
  4. What to check before you book. WWC Checks are **state-based**: a Victorian sitter should hold a Victorian clearance, which you can check on Service Victoria. Also first aid and the cancellation policy.
  5. Your hotel's rules: visitor registration, parking, balconies, pools, cots and safe sleep
  6. What to send your sitter before you arrive (template)
  7. Making the night work: settle-in time, bedtime in a strange room, what to pack
  8. FAQ
- **CTA:** "Book before you arrive" → `/services/hotel-babysitting`.

### Guide C: `/guides/victorian-school-holidays-2027-childcare`
- **Title (49):** Victorian School Holidays 2027: Childcare Planner
- **Meta (141):** Victorian school holiday dates for 2027 and a practical plan for covering them: holiday programs, family help, swaps and at-home babysitting.
- **H1:** Victorian school holidays 2027: dates and a childcare plan
- **Intent:** working Melbourne parents planning cover. High-volume seasonal dates query, used as a brand and link magnet.
- **Primary keyword:** victorian school holidays 2027. **Secondary:** school holiday care melbourne, school holiday babysitter melbourne, vacation care vs nanny.
- **H2 outline:**
  1. Quick answer: the 2027 holiday dates table (from [vic.gov.au](https://www.vic.gov.au/school-term-dates-and-holidays-victoria), with a "checked {date}" stamp and the note that non-government schools differ)
  2. How many days of cover you actually need, worked out per family
  3. Your options compared: OSHC holiday programs (CCS-eligible through approved services) / grandparents and family / swaps with other families / at-home babysitter / mixing them. Comparison table: cost type, flexibility, ages, CCS.
  4. A week-by-week planning template (printable)
  5. When to book (programs and sitters fill early, especially around the April and September breaks)
  6. Days at home that work: a sample day plan
  7. FAQ
- **CTA:** "Hold your school-holiday days" → `/services/school-holidays`.
- **Refresh:** annually in September.

**Later guide ideas (after launch):**
- "How much does a babysitter cost in Melbourne (2027)": price cluster, dated, citable
- "Questions to ask a babysitter before you book": trust cluster

---

## 8. Local SEO plan

### 8.1 Google Business Profile (highest-impact single action for "near me")

Per Google's [service-area guidance](https://support.google.com/business/answer/9157481):
- Set up as a **service-area business** with the **home address hidden**.
  - You should hide the address when customers aren't served there.
  - Up to **20 service areas**, defined by suburb, postcode or area, not a radius.
  - **Don't add states.**
  - The area shouldn't extend beyond about **2 hours' drive** from the base.
- **Business name** = the real-world name ("Melody's Babysitting"). **No keyword stuffing**, e.g. not "Melody's Babysitting Melbourne Hotel Babysitter" ([guidelines](https://support.google.com/business/answer/3038177)).
- **Category:** primary "Babysitter" (confirm in the category picker). Add a secondary such as "Nanny" only if accurate; never "Child care agency" or "Day care center".
- **Services:**
  - list each service with its price from config
  - **description** = the canonical sentence plus 2–3 lines on the holiday focus
  - website UTM links (`?utm_source=gbp`)
- **Photos:** real only. Brand illustration, logo, Melody (once supplied). **No photos of client children without written consent; no AI images.**
- **Verification:** service-area businesses are often asked to verify by video showing business evidence (ABN details, branded materials). Have these ready.
- **Reviews:**
  - Ask every real family after care, using one standard message.
  - No family members.
  - No incentives conditional on a review.
  - Reply to every review.
  - Don't move platform reviews or pet-sitting feedback across as babysitting reviews.
- **Posts:** seasonal (school-holiday availability, Founding Families offer with real terms).

### 8.2 Other profiles AI engines and maps read
- **Bing Places for Business** (import from GBP)
- **Apple Business Connect**
- Keep name, phone, URL and description identical everywhere.

### 8.3 Citations and directories worth listing on

| Directory | Why | Note |
|---|---|---|
| Yellow (yellowpages.com.au), True Local, Hotfrog | Classic AU citation consistency | Verified live, Dec 2026 |
| Word of Mouth (wordofmouth.com.au) | AU review directory | Real customers only |
| Melbourne Playgrounds, "Babysitters & Nannies" category ([link](https://www.melbourneplaygrounds.com.au/c-23666/babysitters-nannies)) | Parent-audience Melbourne directory, already ranks for agency names | Verified live |
| Care for Kids (careforkids.com.au) | Major AU childcare directory | Check listing rules for individual sitters |
| Kiddo / Juggle Street / Babysits / Find a Babysitter carer profiles | Extra demand plus on-platform reviews | **Read each platform's terms on off-platform bookings before linking to the site.** Platform reviews stay on the platform; don't copy them as site testimonials without permission. |
| ABN Lookup (abr.business.gov.au) | Name consistency, trust | Business name registration if trading under "Melody's Babysitting" |
| Local school, kinder and community newsletters, library noticeboards, local Facebook parent groups (per group rules) | Real local demand and links | Genuine participation only; no astroturfing |
| Hotel and serviced-apartment concierges (CBD/Southbank) | Concierges already arrange "reputable local babysitters" (Hyatt FAQs) | Pitch only once WWC, first aid and **public liability insurance** are verified |

### 8.4 Suburb pages: only when they aren't thin
- **Now:** one "Where I babysit" section (on `/services` and `/about`) listing the real suburbs, with an honest travel note. Put the same list into GBP service areas and `areaServed`.
- **Don't** spin up "babysitter-{suburb}" pages with swapped names. Google treats them as doorway or scaled content, and its AI guide warns against pages made for query variations.
- **Create a suburb page only when it has unique, true substance:**
  - families actually served there (with permission)
  - real travel and parking notes
  - local parks and libraries Melody uses
  - local holiday programs to combine with
  - a suburb-specific FAQ
  
  Good early candidates are Melody's home area and the CBD/Southbank hotel precinct. The hotel page may already cover the second.

---

## 9. Measurement and maintenance
- **Search Console:** queries for clusters A–D; the generative AI performance report.
- **Bing Webmaster Tools; GBP performance:** calls, website clicks, direction-free views.
- Run the monthly AI prompt log (§6.2-10).
- **Refresh:** pricing "last updated" whenever the config changes; holiday dates each September; guides every 12 months.
- **Before launch:** validate JSON-LD, check every title is ≤60 and every meta ≤155, check there's one H1 per page, and check canonical URLs (no trailing-slash duplicates).

## 10. Sources
- Competitor pages (fetched 1 Dec 2026):
  - Kiddo: [Melbourne](https://kiddoapp.com.au/babysitters/vic/melbourne/), [hotel](https://kiddoapp.com.au/hotel-babysitter/), [tonight](https://kiddoapp.com.au/need-a-babysitter-tonight/), [emergency](https://kiddoapp.com.au/emergency-childcare/), [nanny](https://kiddoapp.com.au/nanny/vic/melbourne/)
  - Little Lovelies: [Melbourne](https://www.littlelovelies.com.au/find-a-babysitter/melbourne), [emergency](https://www.littlelovelies.com.au/emergency-babysitter), [FAQ](https://www.littlelovelies.com.au/faqs)
  - Rockmybaby: [Melbourne rates](https://rockmybaby.com.au/babysitting-fees-melbourne), [FAQ](https://rockmybaby.com.au/faqs)
  - [City Babysitters](https://www.citybabysitters.com.au/)
  - Flourish: [Melbourne](https://www.flourishbabysitting.com.au/babysitting-nannying-services-melbourne), [pricing](https://www.flourishbabysitting.com.au/pricing), [service areas](https://www.flourishbabysitting.com.au/service-areas-melbourne), [llms.txt](https://www.flourishbabysitting.com.au/llms.txt)
  - [Event Nannies](https://www.eventnannies.com.au/accommodation-babysitting)
  - [Placement Solutions](https://www.placementsolutions.com.au/temporary-nannies)
  - [Juggle Street](https://www.jugglestreet.com.au/)
  - [Babysits](https://www.babysits.au/babysitter/melbourne/)
  - [Find a Babysitter](https://www.findababysitter.com.au/browse/babysitter/vic/melbourne)
  - [thebestmelbourne.com listicle](https://thebestmelbourne.com/best-babysitters-melbourne/)
- Victorian WWC:
  - [Who requires a WWC Clearance](https://www.vic.gov.au/who-requires-WWC-clearance) (category: "Babysitting or child minding services arranged by a commercial agency")
  - [Status checker info](https://www.vic.gov.au/what-organisations-need-know)
- School dates: [vic.gov.au term dates](https://www.vic.gov.au/school-term-dates-and-holidays-victoria)
- Child Care Subsidy approved care types: [Services Australia](https://www.servicesaustralia.gov.au/who-can-get-child-care-subsidy), [Dept of Education](https://www.education.gov.au/early-childhood/about/service-types)
- Travel and consent: [Smartraveller](https://www.smartraveller.gov.au/before-you-go/who-you-are/children), [Legal Aid Victoria](https://www.legalaid.vic.gov.au/find-legal-answers/parenting-arrangements-and-child-contact/relocating-or-travelling-with-children)
- Google:
  - [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
  - [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
  - [GBP service areas](https://support.google.com/business/answer/9157481)
  - [GBP guidelines](https://support.google.com/business/answer/3038177)
- Schema: [schema.org/ChildCare](https://schema.org/ChildCare), [schema.org/LocalBusiness](https://schema.org/LocalBusiness)
- Rates: [Indeed Melbourne](https://au.indeed.com/salaries/babysitter/nanny-Salaries,-Melbourne-VIC), [Find a Babysitter rates article](https://images.findababysitter.com.au/articles/what-should-i-pay-a-babysitternanny)

## 11. Open questions (only Melody or the owner can answer)

See the `open_questions` list returned to the orchestrator. Summary:
- service area and base suburb (does she reach CBD hotels?)
- driving and school pick-ups
- minimum hours, fees and surcharges, cancellation and parking policy
- maximum children and youngest age
- which credentials are actually held, with dates
- real availability and short-notice capacity
- languages spoken
- whether meet-and-greets are free
- whether she'll text updates and photos
- GBP set-up and verification
- AI-training crawler preference
