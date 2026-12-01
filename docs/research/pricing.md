# Pricing strategy: Melody's Babysitting (Melbourne, AUD)

Researched 1 December 2026 by the pricing strategist agent. Every price is in AUD. This doc covers market benchmarks, the recommended model (a $40/hr anchor with a membership layer), policies, a launch offer, an income model, Stripe-ready plan definitions and the data the cost calculator needs.

> **Honesty notes for everyone using this doc**
> - The competitor figures below come from the competitors' own public pages or from platform rate guides, and each one is dated where the source gives a date. Several agency pages carry no effective date, and some are old (the dates are shown). Treat them as indicative.
> - I have **no search-volume or conversion data**. Wherever this doc talks about demand, the estimate is qualitative.
> - Nothing here is legal or tax advice. The ACL, GST and super notes say what the official sources say. Melody should have a registered tax agent and a lawyer (or a consumer-law template service) check her terms before she takes money.

---

## 1. TL;DR: the recommendation

1. **Keep $40/hr as the single headline rate.** It covers up to 2 children, any day from 7am to midnight, and **there are no booking or agency fees**. That puts Melody at the upper end of independent sitters (about $25–$40/hr) and **below the all-in cost of a Melbourne agency** once their booking fees are added (about $45–$50/hr effective on a 4-hour date night, see §2.9).
2. **Add a capped membership layer that suits babysitting:**
   - **Date Night Club** (monthly, cancel any time): Monthly Date Night at **$150/mo for 4 hrs** and Fortnightly Date Night at **$290/mo for 8 hrs**. Members get priority on Friday and Saturday nights, pay no short-notice fee, get extra hours at $38/hr, have their price locked for 12 months, and can roll unused hours over for 1 month.
   - **After-School Regular**: **$38/hr**, 2–5 afternoons a week, 3 hrs each, billed fortnightly in advance, during school terms only.
   - **Hour Packs** (prepaid, valid 12 months): **10 hrs $380, 20 hrs $740, 40 hrs $1,440.**
   - **School holidays**: **Holiday Day (8 hrs) $300** and **Holiday Week (5 × 8 hrs) $1,440.**
   - **While You're Away** (the hero scenario: daytime support for grandparents while parents travel): **Week Away (15 hrs) $570** and **Fortnight Away (30 hrs) $1,080**. Both include a handover with the carers and daily updates.
   - **Hotel & Visiting Families**: **$45/hr, 4-hr minimum**, with travel and parking in central Melbourne included.
3. **Charge for scarce or genuinely extra work:** public holidays $60/hr, New Year's Eve and Christmas Day $70/hr, after midnight $50/hr, +$5/hr for each child beyond two, +$10/hr when a second family joins, and a $30 short-notice fee (waived for members).
4. **Minimums do most of the work:** 3 hrs standard, 4 hrs for hotels and public holidays, 5 hrs on peak nights.
5. **Cancellation:** free with 48+ hrs' notice, 50% at 24–48 hrs, 100% inside 24 hrs, and the fee is waived if Melody refills the slot.
6. **Honest launch offer for Founding Families** (first 10 households, booked by 31 March 2027): **your first hour free on your first booking**, plus **$40/hr locked until 31 December 2027**. It is never tied to a review.
7. **Payments:** PayID or bank transfer now, Stripe later. **Card surcharges have been banned since 1 October 2026**, so it's the same price whichever way people pay. **No GST**: a sole trader under the $75,000 GST turnover threshold doesn't have to register, and at $40/hr Melody would need about **36 booked hours a week, every week of the year,** to reach it.

---

## 2. Market benchmarks (Melbourne and Australia)

### 2.1 Independent sitters (direct, no agency)

| Source | What it says | Date | Notes |
|---|---|---|---|
| Kiddo, "Babysitter rates in Australia" | **Melbourne $27–$38/hr** (weekday evening), so $108–$152 for a 4-hr booking. Weekends and public holidays **+15–25%**, late finishes **+15–25%**, extra child **+$3–$5/hr** (some carers include 2 children in the base rate) | Updated Oct 2026 | Platform rate guide, not transaction data |
| Find A Babysitter, rate guide | Australia $25–$45/hr. On the platform, usually $30–$40. **Melbourne: most advertise $30–$45/hr.** After-school in Melbourne and Sydney is often $35+. Extra child is often +$2–$5/hr | Titled "2026", no date on the page | Directory, so these are advertised rates |
| Find A Babysitter FAQ | "Most babysitters charge $25–40/hr" | Live page | |
| Babysits (Melbourne listings) | Average **about A$28.9/hr** across about 1,950 listed sitters | Search snippet, Dec 2026 | Could not load the AU site directly |
| Indeed (Melbourne "babysitter/nanny") | Average **$40.17/hr** from 130 salaries over the past 36 months | Search snippet | Mostly nanny job ads (employee pay), so it skews high |
| Care.com AU | Melbourne $26.06/hr | **July 2022 data** | Stale, shown only for context |

**Takeaway:** for an independent sitter in Melbourne today, $30–$40 is normal and $40+ is the premium end. $40 is defensible if the trust signals (verified checks, a consistent face, a professional booking experience) and the no-fees promise carry the price.

### 2.2 Platforms: what parents pay to use them

| Platform | Parent pays | Source / date |
|---|---|---|
| Find A Babysitter | One-off membership (no auto-renew): **3 months $79, 6 months $129, 12 months $229**. No booking fees, and parents pay the sitter directly | FAQ, live Dec 2026 |
| Kiddo | Free to join. **Premium from $19.99/mo** gives 10% off bookings, free urgent requests (normally **$20**) and free ongoing-care requests (normally **$99**). Payment goes through the app and is released after the booking | Pricing page, modified Sep 2026 |
| Babysits | Premium membership for parents. The AUD price couldn't be confirmed (the AU site didn't load, and the global page shows "$24.99/month" with no currency) | babysits.com/pricing |
| Juggle Street | Per job or a subscription (older press). **Current pricing not confirmed** | App Store listing, 2018 press |
| Airtasker | Parents post a budget. CBD hotel babysitting posts have ranged widely, from about $70 to $200 per evening (old one-off posts) | Search snippets |

**Takeaway:** on a platform, parents pay roughly $20–$100 just to find a sitter, then the sitter's rate on top. Melody's "no booking fees, book me directly" is a real advantage, and her own Date Night Club is a better deal than a platform subscription because hours are included.

### 2.3 Melbourne agencies (hourly + booking fees + minimums)

| Agency | Hourly | Booking / service fee | Minimum | Public holiday / peak | After midnight | Short notice | Cancellation | Date / confidence |
|---|---|---|---|---|---|---|---|---|
| **Flourish Babysitting** (Melb + Mornington) | Casual Mon–Sat **from $38.50**; Sunday **$52.50**; ongoing nanny from $42.50 (rates include 12% super) | **$25/booking** ($35 multi-family) | Generally **3 hrs** | **From $65/hr**; extra on NYE, Christmas Day, Easter Sunday | **$50/hr** | **$50 rush fee** under 12 hrs | Full payment can be required inside 48 hrs | Live page (© 2026) |
| **Little Lovelies** | **$38** (over 4 hrs, 1–2 kids); **$40** (3–4 hrs, short notice, or 3 kids); $45 (4–5 kids) | **$39/shift** (1–10 shifts), $32 (11+), **$55 short notice** (<48 hrs), incl. GST | **3 hrs**; needs 4 hrs' notice | **$50** (public holidays and NYE) | n/a | $55 fee + $40/hr | Booking fee non-refundable; **<12 hrs $75, <4 hrs $100, <1 hr full wages** | Live page (© 2021–2026), no effective date |
| **Melbourne Family Hub** | **$30** (up to 3 kids); $35 (4 kids or 2+ under 2); sitter-share $38 | **$20 online / $25 phone**; emergency $25–$30 | Not stated (3-hr minimum charge on late cancellation) | **$50**; Christmas Day and NYE **$60** | "Higher rates" | Emergency fee | **<24 hrs $25; <3 hrs, 3 hrs charged** | Fee table **Jan–Mar 2024** |
| **Melbourne's Leading Nanny Agency** | Evening from **$30**; before/after school from **$35** | **$32/day**; same-day **$45** | **3 hrs** | Not listed | n/a | $45 | $32 (>24 hrs), **$50 (<24 hrs), $75 (<4 business hrs)** | Table "as at 1 Dec **2023**" |
| **Rockmybaby** (national; rates shown apply outside its metro regions) | **$42**; PH $45; NYE/NYD **$60**; Christmas Day **$70** (excl. GST) | **$40/day**; emergency **$50** (excl. GST) + unstated service fee | **3 hrs** | as left | n/a | $50 | <3 hrs: 3-hr minimum charged | Live page |
| Abracadabra Childcare Services | n/a | **$44 booking fee**; $50 + GST inside 48 business hrs | **4 hrs** | n/a | n/a | n/a | n/a | **Search snippets only** (Care for Kids blocked our fetch), unverified |

Agency norms summarised by Find A Babysitter (2026 guide, national): daytime $44–$53/hr + GST, a **$50/day temp booking fee**, a $50 cancellation charge, and **$2,500–$5,500 placement fees** for permanent nannies.

### 2.4 Hotel babysitting

- **Flourish: hotel babysitting from $45/hr** (Melbourne) plus the $25 service fee. Sydney is $55/hr.
- Melbourne Family Hub: parents must **cover the sitter's parking** for hotel jobs (booking page).
- Little Lovelies: carers can attend hotels, but there's no separate hotel rate.
- Big hotels (for example Grand Hyatt Melbourne) arrange babysitting **through the concierge**. **No hotel publishes its babysitting rate**, so I found no in-house price. *Opportunity:* concierges need reliable, bookable sitters. A clear $45/hr page with insurance and WWCC details (once verified) is the pitch.

### 2.5 Overnight, live-in, holiday and travel nannies

- Flourish: **overnight fixed rate (children asleep) from $180** in Melbourne.
- Little Lovelies: baby night nanny $45/hr. **They don't offer overnight care when parents travel overseas.** That is exactly the gap Melody's future live-in offer could fill, so the waitlist is the right move now.
- Find A Babysitter: overnight is often charged hourly until about 7pm, then a flat overnight fee, then hourly again from 6–7am. No amounts given.
- Live-in or holiday nanny weekly rates: **I found no reliable published Melbourne figure.** Au pair listings (pocket money plus board, about $250–$350/week for 25–30 hrs) aren't comparable.
- **Melody can't offer overnight or live-in care yet (see the brief), so the site publishes no price for it, only a waitlist.** Future pricing ideas are in §9.

### 2.6 Surcharge norms (what the market accepts)

| Situation | Market range seen | Melody (recommended) |
|---|---|---|
| Extra child | +$2–$5/hr per child; many include 2 kids in base | **2 kids included; +$5/hr each extra; max 4** |
| Second family sharing a sitter | Flourish $55/hr; MFH sitter-share $38 | **+$10/hr** (so $50/hr) |
| Public holidays | $45–$65/hr | **$60/hr, 4-hr min** |
| NYE / Christmas Day | $60–$70/hr (+ fees) | **$70/hr, 5-hr min** |
| After midnight | $50/hr (Flourish) | **$50/hr after 12am** |
| Short notice | $45–$55 fee (<12–48 hrs) | **$30 if booked <24 hrs ahead; waived for members** |
| Weekends | Kiddo +15–25%; Flourish Sunday $52.50 | **No weekend surcharge** (keeps $40 simple; Friday and Saturday scarcity is managed through member priority instead) |
| Hotel | $45–$55/hr + fee/parking | **$45/hr incl. central travel and parking, 4-hr min** |

### 2.7 Cancellation norms

These run from lenient (MFH 2024: $25 inside 24 hrs) to strict (Flourish: full payment inside 48 hrs; Little Lovelies: $75 / $100 / full wages). Melody is solo, so a Saturday cancelled late is lost income she usually can't replace. A **tiered policy with a "refilled slot" waiver** is fair, sits within market norms and is easier to defend under the unfair contract terms rules (§3.10).

### 2.8 Subscriptions in babysitting: precedent

- **Hours-included babysitting memberships are rare.** The US platforms (UrbanSitter about US$19.95/mo, SitterTree "Sitter Pass" about US$30/mo for unlimited bookings) charge **access fees**, not prepaid hours. Australian platforms charge access or membership fees (Find A Babysitter, Kiddo Premium).
- I found **no Melbourne sitter or agency selling a monthly membership with included hours.** That makes Melody's Date Night Club a genuine point of difference. (This comes from searches, not an exhaustive audit.)

### 2.9 Where $40 sits, all-in (calculated from the published prices above)

| Scenario | Melody | Flourish | Little Lovelies | Note |
|---|---|---|---|---|
| 4-hr date night, 2 kids | **$160** ($40/hr) | $38.50×4 + $25 = **$179** ($44.75/hr) | $40×4 + $39 = **$199** ($49.75/hr) | LL's 3–4-hr rate is $40 |
| 8-hr holiday day | **$300** ($37.50/hr) | $38.50×8 + $25 = **$333** | $38×8 + $39 = **$343** | |
| 3-hr after-school | **$114** ($38/hr regular) | $38.50×3 + $25 = **$140.50** | $40×3 + $39 = **$159** | per afternoon |
| 4-hr hotel | **$180** | $45×4 + $25 = **$205** | n/a | Melody includes central parking |
| 5-hr NYE | **$350** | PH $65×5 + $25 = **$350**+ | $50×5 + $39 = $289 | NYE extras at Flourish not quantified |

Independent sitters on platforms are cheaper ($108–$152 for 4 hrs on Kiddo's Melbourne range). **Positioning:** *agency-level reliability and standards, one familiar face, no fees.* **Don't publish "cheaper than agencies" comparisons naming competitors.** Comparative claims have to be accurate and kept up to date under the ACL. "No booking or agency fees" is true and enough.

### 2.10 Data gaps

- No keyword or search-volume data, so demand is estimated qualitatively.
- Couldn't load Care for Kids (403), Babysits AU (DNS blocked in this environment) or Nanager (empty page). Juggle Street's current parent pricing is unconfirmed.
- Several agency fee tables are undated or 2023–2024, so the agencies may have risen since.

---

## 3. The model

### 3.1 Design principles (most money, least effort)

1. **One simple anchor ($40)** that parents can remember and the calculator can explain.
2. **Get paid up front where possible** (memberships, packs, packages, hotels) to cut chasing and no-shows.
3. **Longer and recurring bookings beat a higher rate.** Every booking carries roughly 45 minutes of unpaid travel and handover, so a 3-hr booking at $40 earns about $32/hr once that's counted. An 8-hr holiday day pays $236–$300 per trip.
4. **Price the scarce slots, not the person.** Public holidays and NYE earn more. Friday and Saturday nights go to members first.
5. **Small, honest discounts (5–10%) buy certainty**: prepaid hours, a fixed weekly schedule, fewer gaps.
6. **Cap anything time-bound** (memberships, Founding Families) at real capacity. That is honest scarcity, not fake scarcity.

### 3.2 Rate card (standard)

| Item | Price |
|---|---|
| **Standard rate**: any day, 7am–midnight, up to 2 children (same family) | **$40/hr** |
| Minimum booking | **3 hrs** (4 hrs hotel and public holidays; 5 hrs NYE and Christmas Day) |
| Booking increments after the minimum | 30 minutes |
| Booking or agency fees | **None** |

### 3.3 Memberships and plans

| Plan | Price | Includes | Effective rate | Best for |
|---|---|---|---|---|
| **Monthly Date Night** (Date Night Club) | **$150/month** | 4 hrs each month + member perks | $37.50/hr | Couples who want one guaranteed night out a month |
| **Fortnightly Date Night** (Date Night Club) | **$290/month** | 8 hrs each month + member perks | $36.25/hr | Parents who go out twice a month, or one long night plus an afternoon |
| **After-School Regular** | **$38/hr**, i.e. **$114 per afternoon** (3 hrs) | 2–5 afternoons/week: school pickup (on foot or public transport unless driving is arranged), snack, homework, play, dinner prep | $38/hr | Working parents who need regular term-time cover |
| **Hour Pack 10** | **$380** | 10 hrs, valid 12 months | $38/hr | Occasional families who want a better rate |
| **Hour Pack 20** | **$740** | 20 hrs, valid 12 months | $37/hr | Regulars, grandparents' backup |
| **Hour Pack 40** | **$1,440** | 40 hrs, valid 12 months | $36/hr | Busy families; holiday cover |
| **Holiday Day** | **$300** | 8 hrs (e.g. 8:30am–4:30pm) during school holidays | $37.50/hr | School-holiday workdays |
| **Holiday Week** | **$1,440** | 5 × 8-hr days, Mon–Fri of one week | $36/hr | Full holiday weeks |
| **Week Away** (While You're Away) | **$570** | 15 hrs over 1 week (e.g. 5 × 3-hr visits) + handover + daily updates | $38/hr | Parents travelling while grandparents or relatives mind the kids |
| **Fortnight Away** (While You're Away) | **$1,080** | 30 hrs over 2 weeks (e.g. 10 × 3-hr visits) + handover + daily updates | $36/hr | The "two weeks in Japan" family |
| **Hotel & Visiting Families** | **$45/hr**, 4-hr min | Care in your hotel room or holiday let; travel and parking included in central Melbourne | $45/hr | Interstate and overseas visitors, wedding guests |
| **Trip-Ready Session** | Standard $40/hr, 3-hr min | Kids looked after and their bags packed from a checklist while you pack, the day before you fly | $40/hr | Pre-departure chaos |

**Date Night Club member perks (both tiers):**
- **Priority booking** for Friday and Saturday nights. Members can book these up to **12 weeks ahead**; everyone else up to **6 weeks ahead**. (This applies to Friday and Saturday nights only. Packages such as While You're Away and Holiday Week can be booked as far ahead as you like, because travelling families plan months out.)
- **No short-notice fee.**
- **Extra hours at $38/hr** (standard-rate time).
- **Price locked for 12 months** from joining.
- **Unused hours roll over for 1 month** (at most one month's hours banked).
- **Pause once every 12 months** for up to 1 month (e.g. while you travel).
- Included hours can be used **any day**, 7am–midnight, not only at night. Public holiday or peak time uses included hours and the member pays the difference ($20 or $30 per hour).
- **If Melody can't offer a suitable time in a month, the hours roll over automatically, or she refunds them. The member chooses.** This protects consumer-guarantee rights and is the honest promise a solo sitter has to make.
- **Cap:** Melody has only about 8–9 Friday and Saturday nights a month. **Open no more than 6 Date Night Club memberships at launch** (config flag; show "Membership waitlist" when full). That is a real capacity limit, so saying "limited places" is honest.

**After-School Regular terms:** term time only; it pauses automatically in Victorian school holidays (Holiday Days can be booked instead). It isn't charged on public holidays or on days Melody cancels. Billed fortnightly in advance. Two weeks' notice to change or stop. The rate is locked for the school year.

**Hour Pack terms:** usable for any standard-rate booking (3-hr minimum still applies). Can be shared within one household, and grandparents or relatives looking after the same children can book with the pack. **Unused hours are refundable at any time at (amount paid − hours used × $40)**, which is fair and stops the pack discount being gamed. Valid 12 months (see the gift-card note in §3.10).

**While You're Away terms:** visits of 3–4 hrs, daytime or after-school only (no overnights yet). Before you leave there's a **free 30-minute handover** with you and the carers (grandparents or relatives). Melody sends **a short daily update to the parents**, with photos only if you've given written consent. Unused hours from the package convert to Hour Pack credit valid 12 months. A **25% deposit** locks the dates, and the balance is due 7 days before the first visit.

### 3.4 Add-ons and surcharges

| Add-on | Price | Notes |
|---|---|---|
| Extra child (3rd, 4th) | **+$5/hr per child** | Max 4 children per booking. More than one child under 2: talk first |
| Second family joining | **+$10/hr** | Max 4 children total; one address; one family pays |
| After midnight | **$50/hr** for time after 12am | Parents arrange a safe trip home (drive her, or pay a rideshare at cost) if she's not driving |
| Victorian public holiday | **$60/hr**, 4-hr min | Metro Melbourne holiday list in config |
| New Year's Eve (from 5pm) and Christmas Day | **$70/hr**, 5-hr min | Members get first pick of these dates |
| Short notice (booked <24 hrs before start) | **+$30 per booking** | Waived for Date Night Club members |
| Outside the usual area | **+$15 per booking** | Area set in config once Melody gives her base suburb (e.g. free within 15 km) |
| Hotel parking/travel | Included in $45/hr hotel rate | Central Melbourne list in config |
| Driving children | By arrangement only | Needs the family's car seats and confirmed car insurance cover (open question) |
| Outing costs (entry, tickets, public transport) | At cost | Parents pay or reimburse |
| **Gift a Date Night** voucher | **$160** (4 standard hrs) | **3-year expiry printed on the voucher** (gift card law). Good for grandparents and baby showers |

**Included in every booking (commitments):** a quick handover, meals or snacks you've left or simple kids' dinners, play, bath and bedtime routine, homework help, a tidy-up of the kids' mess, and a short end-of-booking note.

### 3.5 Minimum booking length

- **3 hrs** standard, including after-school (3:00–6:00 fits naturally).
- **4 hrs** hotel and public holidays.
- **4 hrs** Friday and Saturday evenings from 5pm, for non-members (added Dec 2026). It's one family per night on Melody's scarcest slots, so a 3-hour Saturday shouldn't block the whole night. Members already get 4-hour bookings. Config: `pricing.weekendEvening`.
- **5 hrs** NYE and Christmas Day.

This matches the Melbourne agency norm of 3 hrs (Flourish, Little Lovelies, MLNA, Rockmybaby) and protects the travel overhead.

### 3.6 Cancellation policy

**Standard, member and hotel bookings**
- **48+ hrs' notice:** free. Member hours go back to your balance.
- **24–48 hrs:** 50% of the booked time.
- **Under 24 hrs, or no-show:** 100% of the booked time (minimum 3 hrs).
- **If Melody can fill the slot with another booking, she waives the fee.**
- **Sick child:** if your child is unwell and you tell her **12+ hrs** before, she'll move the booking within 14 days at no charge.
- **If Melody has to cancel** (illness or emergency), you pay nothing. Members get the hours back **plus one bonus hour**.

**Packages (Holiday Week, Week Away, Fortnight Away, multi-day Holiday Days)**
- A **25% deposit** secures the dates. The balance is due 7 days before the first day.
- **14+ days before the first day:** full refund.
- **7–13 days:** the deposit is kept, **or you can move your dates once within 6 months at no cost**.
- **Under 7 days:** 50% of the package. **Under 48 hrs:** affected days are charged in full.
- If Melody can't provide the service, you get a full refund of anything not delivered.

**Memberships**
- **Cancel any time** before your next billing date, by email or the link in your receipt. There are **no exit fees**. Hours already paid for stay usable until the end of the paid month (plus rollover).

### 3.7 Late pickup / running over

- **10 minutes' grace.** After that, time is charged in **30-minute blocks** at the booking's rate (after-midnight rates apply after 12am).
- Please text if you're running late. Late arrivals don't usually incur penalty fees (just the time). Don't use per-minute fines: they're adversarial and a poor fit for UCT rules.

### 3.8 Payments

- **Now:** **PayID** (Melody's mobile or ABN registered as a PayID; the payer sees her name before confirming) or bank transfer. Cash is accepted, but PayID is preferred for clean records.
  - Casual bookings: pay at the end of the booking or **within 24 hrs** of the invoice.
  - Memberships, packs, packages and hotel bookings: **paid up front.**
  - Overdue more than 7 days: new bookings pause until it's sorted (no late fees).
  - Every payment gets a receipt. Melody will **never** ask for payment to new bank details by text (scam safety line).
- **Later: Stripe** (cards, Apple Pay and Google Pay, subscriptions).
  - Standard Stripe AU domestic card fee is **1.65% + A$0.30 since 1 Oct 2026** (was 1.70%). International cards are **3.5% + A$0.30, falling to 2.8% + A$0.30 on 1 Apr 2027**. Stripe Billing for subscriptions (pay-as-you-go) is **+0.7%** of billing volume.
  - Example: a $160 booking costs about **$2.94 (1.8%)**. A $150 membership costs about **$3.83 (2.6%)** including Billing.
  - **Card surcharges are banned from 1 October 2026** (eftpos, Mastercard and Visa no-surcharge rules; Amex, UnionPay and PayPal followed). **Absorb the fees. Same price whichever way you pay.** (The RBA FAQ notes that public holiday surcharges and fees that apply regardless of payment method aren't card surcharges, so Melody's PH rates are fine.)
  - **Prioritise Stripe for hotel and visiting families**: overseas visitors usually can't use PayID.
  - **Implementation (website, Dec 2026):** Stripe **Payment Links** need no code. Paste them into `src/lib/payment-links.ts` (server only: never shown on the site; the new-request email includes the matching link so Melody can paste it into her confirmation after checking she's free), then set `pricing.cardPayments = true` so the site says "Card, PayID or bank transfer". Until then the site says "PayID or bank transfer" and asks overseas visitors to say so when they enquire, with no "coming soon" promise.
  - **Launch the Date Night Club only with a Stripe subscription link** (monthly and fortnightly), so monthly billing, receipts, the 14-day price-change notice and one-click cancellation are automatic. Chasing monthly PayID transfers by hand doesn't scale and makes the 1 July 2027 subscription rules harder to meet.

### 3.9 GST and tax

- **GST:** registration is required once **GST turnover reaches $75,000** (current 12 months, or projected next 12 months), and you must register **within 21 days** of knowing you'll pass it. Below that it's optional. If not registered, Melody **doesn't add GST** and can't issue tax invoices.
  - Site and invoice wording: *"No GST is charged. Melody's Babysitting is not registered for GST."* (Don't say "GST-free"; that's a technical term.)
  - $75,000 ÷ $40 ÷ 52 ≈ **36 booked hours a week, every week**. The 30-hr/week scenario lands about $55k–$62k a year (§5), so she's under. **Review monthly once she averages 30+ hrs/week or adds a second sitter.** If she registers, consumer prices must be shown GST-inclusive: either absorb 1/11 or reprice.
- **Child Care Subsidy:** CCS is only paid to *approved* services (centre-based, family day care, OSHC, In Home Care). An independent babysitter isn't an approved service, so **parents can't claim CCS**. Say so plainly in the FAQ.
- **Income tax and super:** as a sole trader Melody pays income tax on profit and has no compulsory super. She should get a registered tax agent's advice on setting money aside. (Note: private or domestic workers doing **30 hours or less a week** for one family generally fall outside compulsory super. Keep any single family under 30 hrs/week unless Melody has had advice.)

### 3.10 Consumer-law guard-rails (ACL)

- **Price display:** show the **total** for the calculator's quote, including add-ons. Don't hide fees in fine print. New drip-pricing disclosure rules start 1 July 2027.
- **Subscriptions:** the *Competition and Consumer Amendment (Unfair Trading Practices) Act 2026* passed on 2 July 2026. Its **subscription-trap ban and subscription obligations start 1 July 2027**: key information before sign-up, notices at key points, easy cancellation. **Build to that standard now:** clear terms before checkout, a renewal receipt each month, 14 days' notice of any price change, and one-click or email cancellation.
- **Unfair contract terms:** Melody's terms are standard-form consumer contracts. Since Nov 2023, unfair terms are illegal and carry penalties. Cancellation fees should reflect genuine loss, which is why the "refilled slot" waiver and the sick-child reschedule are there. Get the T&Cs reviewed.
- **Gift vouchers:** gift cards need a **minimum 3-year expiry, shown on the card**, and most post-purchase fees are banned. "Gift a Date Night" vouchers follow this. **Hour packs bought for your own family** are a prepayment with a 12-month validity and a pro-rata refund, but **ask the lawyer to confirm** they don't count as gift cards. If they do, extend validity to 3 years.
- **Scarcity:** "limited to 10 Founding Families" and "membership places limited" are fine only because they're real and tracked. **No countdown timers, no invented "only 2 left".**
- **Referral or launch incentives are never conditional on a review** (brief rule 3).
- **Hotel concierge referral fees:** if Melody ever pays one, do it openly with the hotel's knowledge. Secret commissions are an offence in Victoria.

---

## 4. Launch offer: Founding Families (honest, real terms)

**Offer (revised 1 Dec 2026):**
1. **$40 off your first booking of 4 hours or more**, including Holiday Days, Holiday Weeks and While You're Away packages (not hotel, public holiday or peak rates). Worked example: Saturday 6–10pm, $160 − $40 = **$120**. The cost to Melody is the same $40 per family as the old "first hour free", but it no longer makes a 3-hour, $80 casual booking the best deal: it steers new families towards longer, higher-value first bookings.
2. **Your rate is locked at $40/hr until 31 December 2027**, even if Melody's prices go up for new families.

*(Superseded: "first hour free on a first standard-rate booking, minimum 3 hrs". Config: `pricing.foundingOffer.discount`, `minHours`, `appliesToPlans` in `src/data/pricing.ts`.)*

**Terms:**
- Open to the **first 10 households** that complete a paid booking, **made on or before 31 March 2027**, whichever comes first. The site turns the offer off when 10 is reached (config `foundingOffer.active`). Melody updates the places-left count by hand; if it can't be kept current, show only "Limited to 10 families".
- New families only, one per household. Applies to a first booking of 4+ hours at standard rates, or to a Holiday Day, Holiday Week, Week Away or Fortnight Away package (not public holiday, peak or hotel rates).
- Families claim it with the "Become a Founding Family" button (`/book?type=booking&offer=founding`), so each request is marked `details.offer = "founding"` and the notification subject says `FOUNDING`. That keeps the 10-household count honest.
- Doesn't combine with the referral credit for the same first booking (you get whichever is better).
- **Not conditional on leaving a review, sharing, or referring.** Melody may ask for honest feedback afterwards, and saying no changes nothing.
- The price lock covers the $40 standard rate and the extra-child and after-midnight add-on prices as listed at signup. Membership and pack prices are locked for 12 months from purchase, as for everyone.

**Cost to Melody:** at most 10 × $40 = **$400** in free hours, plus forgone rises for 10 families in 2027. That is cheap acquisition.

**Referral programme (always on): "Give an hour, get an hour."** When a family you refer completes their first paid booking, you **both get $40 credit** (one standard hour). Credits are valid 12 months, with a cap of 6 referral credits per family per year. Not tied to reviews.

**Free meet-and-greet:** a 20-minute video call, or in person within Melody's area. One per family, before the first booking. This is the biggest fear-reducer, so it's free.

---

## 5. Income model: 10 / 20 / 30 booked hours a week

Assumptions (stated, not measured): 4.33 weeks per month. Annual figures assume **48 working weeks** (4 weeks off). Unpaid overhead of **0.75 hr per trip** (travel plus handover). **Gross revenue before tax and costs** (insurance, WWCC, first-aid renewal, phone, transport, Stripe fees later). Mixes are illustrative.

| Scenario | Booking mix (per month) | Hours/mo | Gross/mo | Blended rate | Trips/mo | Gross per trip | Effective $/hr incl. overhead | Annual (48 wks) |
|---|---|---|---|---|---|---|---|---|
| **10 hrs/wk (launch)** | 1 After-School Regular family × 2 afternoons (26 h, $988) · 2 Monthly Date Night members (8 h, $300) · 2 casual date nights × 4.5 h ($360) | 43 | **$1,648** | $38.33 | 12.7 | $130 | $31.39 | **≈ $18,300** |
| 10 hrs/wk, all short casual (comparison) | 14 × 3-hr casual bookings | 43 | $1,733 | $40.00 | 14.4 | $120 | $32.00 | ≈ $19,200 |
| **20 hrs/wk** | 2 After-School families filling 5 afternoons (65 h, $2,470) · 3 Monthly + 1 Fortnightly Date Night (20 h, $740) · 2 casual weekend × 4 h ($320) · extra-child add-on on one family ($130) | 93 | **$3,660** | $39.35 | 28.7 | $128 | $31.97 | **≈ $40,500** |
| 20 hrs/wk, all short casual (comparison) | 29 × 3-hr casual bookings | 87 | $3,467 | $40.00 | 28.9 | $120 | $32.00 | ≈ $38,400 |
| **30 hrs/wk, term month** | After-School 5 afternoons (65 h, $2,470) · 4 Monthly + 2 Fortnightly Date Night (32 h, $1,180) · weekday daytime help 5 h/wk (21.7 h, $867) · 3 hotel × 4 h ($540) · 2 Saturday × 4 h ($320) · extra-child + short-notice fees ($168) | 139 | **$5,545** | $39.99 | 39 | $142 | $33.02 | **≈ $61,400** |
| **30 hrs/wk, school-holiday month** (e.g. January) | 2 Holiday Weeks ($2,880) · 3 Holiday Days ($900) · Date Night Club (32 h, $1,180) | 136 | **$4,960** | $36.47 | 21 | $236 | $32.69 | (≈ $54,900 if every month looked like this) |

**What the model shows**
- At the same number of hours, the **membership mix earns about the same per hour as pure casual** (within about 3%). **The membership doesn't win on rate. It wins on certainty and effort.** Hours are prepaid, the calendar is filled weeks ahead, payments aren't chased, and there are far fewer one-off enquiries to answer.
- **What decides real income is hours actually filled.** At launch, the hard part is finding 43 hours a month of casual demand. Recurring plans lock in a base load.
- **Long blocks nearly double income per trip** ($236 per holiday trip vs $120 per 3-hr booking).
- Even the 30-hr scenario stays **under the $75k GST threshold**.

### 5.1 Least effort, most money: the levers, ranked

1. **Fill the week with recurring base load first.** After-School Regular (up to 15 hrs/week on weekday afternoons, a slot that doesn't clash with date nights) plus Date Night Club. Then top up with casual, hotel and holiday work.
2. **Minimum lengths** (3 / 4 / 5 hrs). Never take 1–2-hr jobs: same travel, half the pay.
3. **Prepaid everything** (packs, memberships, packages, hotel). Less chasing, fewer cancellations.
4. **Long-block products in school holidays** (Holiday Day/Week, Fortnight Away). Highest income per trip, lowest admin per dollar.
5. **Raise the rate when demand exceeds capacity.** Trigger: prime slots (Friday and Saturday nights, after-school) fully booked for 4+ weeks *and* turning away about 3+ requests a month. Then **raise standard to $45/hr for new families** (still about agency all-in level). Founding and locked families keep their rate. At 30 hrs/wk, +$5 on about 30 casual hours a month adds about $150/mo now and more as the mix shifts. More importantly, every new family comes in at the higher rate.
6. **Charge for scarcity, not effort:** PH $60, NYE and Christmas $70. Members get first choice, which is itself a sales point.
7. **Geographic clustering:** a defined service area (§3.4) and a travel fee outside it. Fewer kilometres, more booked hours.
8. **Referrals** ("give an hour, get an hour"): the cheapest new families there are.
9. **Two-family shares** (+$10/hr): $50/hr for one sitter. Easy upsell for friends' date nights.
10. **Automate admin** (phase 2): Stripe subscriptions and payment links, booking form to calendar, receipts. Each minute saved per booking is income at about $40/hr.

---

## 6. Stripe-ready plan definitions (for later)

Currency `aud`, amounts in cents. Not GST-registered, so no tax rates; set `tax_behavior: "inclusive"` only if she registers later. Use `lookup_key`s so prices can be versioned (`_v1` → `_v2`) without code changes. Subscriptions use Stripe Billing (+0.7%). Pause subscriptions with `pause_collection`.

| Product (name) | lookup_key | Type | unit_amount | Interval | Metadata (inclusions) |
|---|---|---|---|---|---|
| Monthly Date Night (Date Night Club) | `dnc_monthly_v1` | recurring | 15000 | month | `hours_included=4`, `rollover_months=1`, `member_extra_hour_cents=3800`, `priority_weeks=12`, `short_notice_fee_waived=true`, `price_lock_months=12` |
| Fortnightly Date Night (Date Night Club) | `dnc_fortnightly_v1` | recurring | 29000 | month | `hours_included=8`, same perks as above |
| After-School Regular (per weekly afternoon) | `after_school_v1` | recurring, `quantity` = afternoons/week (2–5) | 22800 | week, `interval_count=2` | `hours_per_afternoon=3`, `rate_cents=3800`, `term_time_only=true`, `notice_weeks=2` |
| Hour Pack 10 | `pack_10_v1` | one_time | 38000 | – | `hours=10`, `valid_months=12`, `refund_basis_cents=4000` |
| Hour Pack 20 | `pack_20_v1` | one_time | 74000 | – | `hours=20`, `valid_months=12` |
| Hour Pack 40 | `pack_40_v1` | one_time | 144000 | – | `hours=40`, `valid_months=12` |
| Holiday Day | `holiday_day_v1` | one_time | 30000 | – | `hours=8`, `school_holidays_only=true` |
| Holiday Week | `holiday_week_v1` | one_time | 144000 | – | `hours=40`, `days=5` |
| Week Away | `week_away_v1` | one_time | 57000 | – | `hours=15`, `handover=true`, `daily_updates=true` |
| Week Away: deposit (25%) | `week_away_deposit_v1` | one_time | 14250 | – | `balance_cents=42750`, `balance_due_days_before=7` |
| Fortnight Away | `fortnight_away_v1` | one_time | 108000 | – | `hours=30`, `handover=true`, `daily_updates=true` |
| Fortnight Away: deposit (25%) | `fortnight_away_deposit_v1` | one_time | 27000 | – | `balance_cents=81000` |
| Holiday Week: deposit (25%) | `holiday_week_deposit_v1` | one_time | 36000 | – | `balance_cents=108000` |
| Standard hour | `hour_standard_v1` | one_time, adjustable qty (min 3) | 4000 | – | Payment Link for casual bookings |
| Founding standard hour | `hour_founding_v1` | one_time | 4000 | – | Same price; the locked-rate marker for founders. First free hour handled as a one-off `amount_off: 4000` coupon `FOUNDING-FIRST-HOUR`, `max_redemptions: 10` |
| Hotel hour | `hour_hotel_v1` | one_time, adjustable qty (min 4) | 4500 | – | `includes_parking=true` |
| Public holiday hour | `hour_public_holiday_v1` | one_time (min 4) | 6000 | – | |
| Peak hour (NYE / Christmas Day) | `hour_peak_v1` | one_time (min 5) | 7000 | – | |
| After-midnight hour | `hour_after_midnight_v1` | one_time | 5000 | – | |
| Extra child (per hour) | `addon_extra_child_hour_v1` | one_time | 500 | – | |
| Second family (per hour) | `addon_extra_family_hour_v1` | one_time | 1000 | – | |
| Short-notice fee | `fee_short_notice_v1` | one_time | 3000 | – | Waived for members |
| Out-of-area travel | `fee_travel_v1` | one_time | 1500 | – | |
| Gift a Date Night | `gift_date_night_v1` | one_time | 16000 | – | `hours=4`, `expiry_years=3` (print the expiry date) |
| Referral credit | coupon `REFER-40` | `amount_off: 4000`, once | – | – | Applied to the next invoice |

---

## 7. Cost-calculator data (for builders)

Put this in `src/data/pricing.ts` (or under `pricing` in `src/site.config.ts`). Every number should come from here, never hard-coded in components.

```ts
export const pricing = {
  currency: "AUD",
  effectiveFrom: "2026-12-01",       // update when prices change
  gstRegistered: false,              // shows "No GST is charged" line
  rates: {
    standard: 40,                    // 07:00–24:00 any day, up to 2 children
    member: 38,                      // Date Night Club extra hours
    afterSchoolRegular: 38,
    hotel: 45,
    publicHoliday: 60,
    peak: 70,                        // NYE from 17:00, Christmas Day
    afterMidnight: 50,               // 00:00–07:00
  },
  minimumHours: { standard: 3, hotel: 4, publicHoliday: 4, peak: 5 },
  incrementMinutes: 30,
  childrenIncluded: 2,
  extraChildPerHour: 5,
  maxChildren: 4,
  extraFamilyPerHour: 10,
  shortNoticeFee: 30,                // booked < 24h before start; waived for members
  shortNoticeHours: 24,
  travelFeeOutsideArea: 15,          // area defined below once Melody confirms
  serviceArea: { baseSuburb: "TBC", freeRadiusKm: 15 },
  peakRules: [
    { label: "New Year's Eve", month: 12, day: 31, fromTime: "17:00" },
    { label: "Christmas Day", month: 12, day: 25, fromTime: "00:00" },
  ],
  // Metro Melbourne public holidays. Verify against business.vic.gov.au before go-live.
  publicHolidays: [
    "2026-12-25", "2026-12-26", "2026-12-28",
    "2027-01-01", "2027-01-26", "2027-03-08", "2027-03-26", "2027-03-27",
    "2027-03-28", "2027-03-29", "2027-04-25", "2027-06-14",
    "2027-09-24", // AFL Grand Final Friday: TBC by the Victorian Government
    "2027-11-02", "2027-12-25", "2027-12-26", "2027-12-27", "2027-12-28",
  ],
  // Victorian school holidays (derived from vic.gov.au term dates), used for Holiday Day/Week availability
  schoolHolidays: [
    { from: "2026-12-19", to: "2027-01-27" },
    { from: "2027-03-26", to: "2027-04-11" },
    { from: "2027-06-26", to: "2027-07-11" },
    { from: "2027-09-18", to: "2027-10-03" },
    { from: "2027-12-18", to: "2028-01-26" }, // end date TBC: check vic.gov.au 2028 terms
  ],
  plans: [
    { id: "dnc_monthly", name: "Monthly Date Night", price: 150, interval: "month", hours: 4 },
    { id: "dnc_fortnightly", name: "Fortnightly Date Night", price: 290, interval: "month", hours: 8 },
    { id: "after_school", name: "After-School Regular", pricePerAfternoon: 114, hoursPerAfternoon: 3, minAfternoons: 2, maxAfternoons: 5, billing: "fortnightly" },
    { id: "pack_10", name: "Hour Pack 10", price: 380, hours: 10, validMonths: 12 },
    { id: "pack_20", name: "Hour Pack 20", price: 740, hours: 20, validMonths: 12 },
    { id: "pack_40", name: "Hour Pack 40", price: 1440, hours: 40, validMonths: 12 },
    { id: "holiday_day", name: "Holiday Day", price: 300, hours: 8 },
    { id: "holiday_week", name: "Holiday Week", price: 1440, hours: 40 },
    { id: "week_away", name: "Week Away", price: 570, hours: 15, depositPct: 25 },
    { id: "fortnight_away", name: "Fortnight Away", price: 1080, hours: 30, depositPct: 25 },
    { id: "hotel", name: "Hotel & Visiting Families", ratePerHour: 45, minHours: 4 },
  ],
  memberships: { dateNightClubCap: 6, waitlistWhenFull: true },
  foundingOffer: {
    active: true, householdsCap: 10, householdsTaken: 0, // update by hand, honestly
    closesOn: "2027-03-31", firstHourFree: true, lockedRate: 40, lockUntil: "2027-12-31",
  },
  referralCredit: 40,
  giftVoucher: { price: 160, hours: 4, expiryYears: 3 },
};
```

**Calculator logic (one booking):**
1. Inputs: date, start time, end time, number of children (1–4), second family (yes/no), booking type (home / hotel), "Booking less than 24 hours ahead?", "Date Night Club member?", "Founding Family first booking?", "Outside usual area?"
2. Split the booking into 30-minute segments. Each segment's rate = **max** of the applicable rates: base (standard 40 / hotel 45) → public holiday 60 if the date is in `publicHolidays` → peak 70 if a `peakRules` match (NYE ≥ 17:00 continues through the whole booking) → after-midnight 50 for 00:00–07:00.
3. Billable hours = max(actual hours, minimum for the highest category hit). Extend the extra minimum hours at the booking's first-segment rate.
4. Add (children − 2) × $5 × billable hours, plus $10 × billable hours if a second family joins, plus $30 if short notice and not a member, plus $15 if outside the area.
5. Founding first booking: subtract one hour at the standard rate ($40) once (standard-rate bookings only).
6. Output the **total, with an itemised breakdown and the effective $/hr.** Footer: "No booking fees. No GST is charged." Then a nudge: "Going out monthly? Monthly Date Night is $150 for 4 hours ($37.50/hr) plus priority on Friday and Saturday nights."
7. Second calculator tab, **"Which plan suits us?"**: inputs are nights out per month, hours per night, after-school afternoons per week, and holiday days per year. It compares annual cost on casual vs Date Night Club vs packs vs After-School Regular and highlights the cheapest without overclaiming.

**Worked examples (for tests):**
- Sat 7pm–11pm, 2 kids, home, 3 weeks ahead: 4 × $40 = **$160**.
- Fri 7pm–12:30am, 3 kids: 5 hrs × $40 + 0.5 hr × $50 + 5.5 × $5 = $200 + $25 + $27.50 = **$252.50**.
- 31 Dec 6pm–12:30am, 2 kids: 6.5 × $70 = **$455**.
- Hotel, Tue 6pm–9pm, 1 child: minimum 4 hrs × $45 = **$180**.
- Sun 2pm–4pm, booked same morning, non-member: minimum 3 × $40 + $30 = **$150**.
- Founding first booking, Sat 6pm–9pm: 3 × $40 − $40 = **$80**.

---

## 8. Paste-ready copy for the pricing page

### Intro
> **Simple, honest pricing.** $40 an hour for up to two children. No booking fees, no agency fees, no surprises. Want a regular night out, after-school help or cover while you travel? A plan gets you a better rate and first pick of dates.

### Plan cards (title / price / line / bullets / who it's for)
- **Casual**: $40/hr. *"Book when you need me."* 3-hour minimum · up to 2 children · any day, 7am–midnight. *For: trying me out, occasional nights.*
- **Monthly Date Night**: $150/month. *"One night out, every month."* 4 hours included ($37.50/hr) · priority Friday and Saturday nights · no short-notice fee · extra hours $38 · cancel any time. *For: couples who want a standing date.*
- **Fortnightly Date Night**: $290/month. *"Two nights out, every month."* 8 hours included ($36.25/hr) · all member perks. *For: parents who like to get out twice a month.*
- **After-School Regular**: $114 per afternoon. *"School pickup to dinner time."* 3 hours ($38/hr) · 2–5 afternoons a week · term time only · billed fortnightly. *For: working parents.*
- **Hour Packs**: from $380. *"Prepay, save, use any time within 12 months."* 10 hrs $380 · 20 hrs $740 · 40 hrs $1,440 · grandparents can book with your pack. *For: regular-but-irregular families.*
- **School Holidays**: Holiday Day $300 (8 hrs) · Holiday Week $1,440 (5 days). *For: working through the holidays.*
- **While You're Away**: Week Away $570 (15 hrs) · Fortnight Away $1,080 (30 hrs). *"Daytime help for the grandparents while you travel."* Handover before you leave · daily update to you · 25% deposit holds your dates. *For: parents heading overseas while family minds the kids.*
- **Hotel & Visiting Families**: $45/hr, 4-hour minimum. *"Care in your hotel or holiday rental."* Central Melbourne travel and parking included. *For: interstate and overseas visitors.*
- **Overnight & live-in care**: *Coming later. Join the waitlist.* (no price)

### Add-ons table copy
| | |
|---|---|
| 3rd or 4th child | +$5/hr each (max 4 children) |
| Friends' kids joining (second family) | +$10/hr |
| After midnight | $50/hr |
| Victorian public holidays | $60/hr (4-hr min) |
| New Year's Eve (from 5pm) and Christmas Day | $70/hr (5-hr min) |
| Booked less than 24 hours ahead | +$30 (free for members) |
| Outside my usual area | +$15 per booking |
| Gift a Date Night voucher | $160 for 4 hours (3-year expiry) |

### Policies copy
- **Minimum booking:** 3 hours (4 for hotels and public holidays; 5 for New Year's Eve and Christmas Day).
- **Cancelling:** free with 48+ hours' notice. 24–48 hours: 50%. Under 24 hours: full booking. If I can fill your slot, there's no fee. Sick child? Tell me 12+ hours ahead and we'll move it, no charge. If I ever cancel on you, you pay nothing.
- **Running late?** 10 minutes' grace, then 30-minute blocks at your booking's rate. Just text me.
- **Paying:** PayID or bank transfer at the end of the booking (or within 24 hours). Plans, packs and hotel bookings are paid up front. Cards coming soon, at the same price.
- **GST:** No GST is charged. I'm not registered for GST.
- **Memberships:** billed monthly, cancel any time before your next billing date, no exit fees. Unused hours roll over one month. If I can't offer you a suitable time, your hours roll over or I'll refund them. Your choice.

### Founding Families copy
> **Founding Families: my launch thank-you.** I'm new, and I'd love to earn your trust. The first 10 families to book (by 31 March 2027) get **their first hour free** and **$40/hr locked in until the end of 2027**. One per household, standard-rate bookings, and it never depends on leaving a review.

### FAQ (pricing page)
1. **Why $40 an hour?** It covers up to two children and there are no booking or agency fees on top, so $40 is what you pay. You also get the same familiar person every time.
2. **Are there any booking fees?** No. You pay for the hours I'm with your kids, plus any add-on you choose (like a third child or a public holiday).
3. **What's the minimum booking?** 3 hours. Hotels and public holidays are 4; New Year's Eve and Christmas Day are 5.
4. **How does the Date Night Club work?** You pay monthly and get 4 or 8 hours to use any day. You get first pick of Friday and Saturday nights, and unused hours carry over one month. Cancel any time before your next billing date.
5. **What if you're not free on the night we want?** Members book up to 12 weeks ahead. If I genuinely can't offer you a time that month, your hours roll over or I refund them.
6. **Can grandparents book using our hours?** Yes. Hour Packs and While You're Away hours can be booked by the relative looking after your children.
7. **Do you do overnights or live-in care?** Not yet. Join the waitlist and you'll be first to hear.
8. **Can I claim the Child Care Subsidy?** No. CCS only applies to government-approved services, and private babysitting isn't one.
9. **Do you charge GST?** No. I'm not registered for GST.
10. **How do I pay?** PayID or bank transfer now. Card payments are coming, and it'll be the same price whichever way you pay.
11. **What if we're home late?** 10 minutes' grace, then 30-minute blocks. Text me and it's no drama.
12. **Do you charge more for more children?** Two are included. Each extra child is $5/hr, up to four children.

---

## 9. Roadmap pricing (not on the site yet)

- **Overnight (future, waitlist):** benchmark is Flourish at $180+ fixed for sleeping hours. Suggested later: **$40/hr until 9pm, a $200 flat 9pm–7am sleeping-kids rate, then $40/hr after 7am**. Waking or newborn care quoted separately.
- **Live-in / travel nanny (future):** quote day rates once demand is proven via the waitlist. Benchmark agency placement fees run $2,500–$5,500, so a vetted-team model can charge an agency margin later.
- **Team model (scale):** when adding sitters, keep the $40+ client rate, pay sitters at or above the relevant award (Miscellaneous Award casual Level 3 was about $36.81/hr per Find A Babysitter, so check Fair Work for current figures), and **register for GST** once turnover approaches $75k.
- **Annual price review:** each 1 July (in line with award changes). Give members 14+ days' notice. Locked prices are honoured.

---

## 10. Open questions for Melody / the owner

See the `open_questions` list returned with this doc. In short: base suburb and travel radius; car or driving; availability and latest finish; age (18+?); ABN, PayID and bank; credentials and insurance status; comfort with caps, cancellation tiers and public holiday work; Stripe timing; T&Cs review.

---

## 11. Sources

Competitors and benchmarks
- Flourish Babysitting, Melbourne services and pricing: https://www.flourishbabysitting.com.au/services-pricing-melbourne
- Little Lovelies, Melbourne babysitters: https://www.littlelovelies.com.au/find-a-babysitter/melbourne
- Little Lovelies, emergency babysitter: https://www.littlelovelies.com.au/emergency-babysitter
- Melbourne Family Hub, fees: https://www.melbournefamilyhub.com.au/about-us/fees/ (booking page mirror: https://melbournefamilyhub.morty.brightlabs.com.au/babysitters/book-a-babysitter/)
- Melbourne's Leading Nanny Agency, pricing: https://melbournesleadingnannyagency.com.au/pricing/
- Rockmybaby, babysitting fees: https://rockmybaby.com.au/babysitting-fees-australia
- Abracadabra Childcare Services (Care for Kids listing, unverified): https://www.careforkids.com.au/child-care-agencies/kz6ql/abracadabra-childcare-services
- Kiddo, babysitter rates Australia: https://kiddoapp.com.au/babysitter-rates-australia/ · Kiddo pricing: https://kiddoapp.com.au/pricing/
- Find A Babysitter, rates: https://www.findababysitter.com.au/articles/what-should-i-pay-a-babysitternanny · nanny cost: https://www.findababysitter.com.au/articles/how-much-does-a-nanny-cost · FAQ: https://findababysitter.com.au/faq
- Care.com AU, babysitter pay rate (2022 data): https://www.care.com/c/en-au/babysitter-pay-rate
- Indeed, babysitter/nanny salaries Melbourne: https://au.indeed.com/salaries/babysitter/nanny-Salaries,-Melbourne-VIC
- Babysits Melbourne listings: https://www.babysits.uk/babysitter/melbourne--Australia · Babysits pricing: https://www.babysits.com/pricing/
- Juggle Street (App Store): https://apps.apple.com/au/app/juggle-street/id1586742271
- SitterTree Sitter Pass (US precedent): https://www.sittertree.com/blog/sitter-pass-subscription-benefi
- Grand Hyatt Melbourne babysitting (Tripadvisor): https://www.tripadvisor.com/Hotel_Feature-g255100-d256833-zft9668-Grand_Hyatt_Melbourne.html

Payments, tax, law
- Stripe AU card pricing changes (Oct 2026 / Apr 2027): https://support.stripe.com/questions/updates-to-card-pricing-in-australia-from-october-2026
- Stripe Billing pricing: https://stripe.com/au/billing/pricing (0.7% pay-as-you-go; also https://wise.com/au/blog/stripe-fees)
- RBA, removal of card surcharges from 1 Oct 2026 (FAQ): https://www.rba.gov.au/payments-and-infrastructure/review-of-retail-payments-regulation/2026-03/conclusions-paper/faqs/index.html
- Treasury, unfair trading practices and subscription traps banned from 1 July 2027: https://ministers.treasury.gov.au/ministers/andrew-leigh-2025/media-releases/unfair-trading-tricks-and-traps-be-banned
- ATO, registering for GST: https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/registering-for-gst · business.gov.au: https://business.gov.au/registrations/register-for-taxes/register-for-goods-and-services-tax-gst
- ACCC, unfair contract terms: https://www.accc.gov.au/business/treating-customers-fairly/unfair-contract-terms (not fetchable from this environment)
- Consumer Affairs Victoria, gift vouchers and gift cards: https://www.consumer.vic.gov.au/businesses/fair-trading/vouchers-gift-cards-and-lay-bys/gift-vouchers-and-gift-cards · ACCC gift card rules: https://www.accc.gov.au/business/treating-customers-fairly/rules-for-gift-cards
- NAB, PayID for business: https://www.nab.com.au/business/online-banking/payid
- Services Australia, who can get Child Care Subsidy: https://www.servicesaustralia.gov.au/who-can-get-child-care-subsidy
- Victorian school term dates: https://www.vic.gov.au/school-term-dates-and-holidays-victoria
- Victorian public holidays 2027: https://business.vic.gov.au/business-information/public-holidays/victorian-public-holidays-2027 · Fair Work 2027: https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays
