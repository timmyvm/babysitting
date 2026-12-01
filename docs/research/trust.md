# Trust & safety: Melody's Babysitting (Melbourne, Victoria)

Researched 1 December 2026 by the trust & safety agent. Companion docs: `docs/launch/accounts-setup.md` (accounts Melody sets up herself) and `docs/launch/reputation-playbook.md` (honest first reviews). Prices are AUD. The BRIEF's honesty rules override anything here.

> **Honesty notes for everyone using this doc**
> - Nothing below says Melody *holds* any credential. Every credential renders as "verified" only when `src/site.config.ts` holds real details **and** `verified: true` (BRIEF rule 2). Until then the site shows what she *commits to*.
> - **The fear ranking is a qualitative judgement, not survey data.** Reddit (r/AusParents, r/melbourne, r/Parenting) blocked our research tools (HTTP 403), so I couldn't quote threads. The ranking draws on Australian government parenting guidance, a 2026 Australian parent study, 2025 Australian research on childcare withdrawals, agency trust pages, and older US surveys (dated where used). Melody should read those subreddits herself (read-only, no self-promotion) to hear parents in their own words.
> - Nothing here is legal advice. Where the law is unclear (for example whether a privately arranged babysitter needs a WWC Check), I quote the official source and say it is unclear.

---

## 1. TL;DR

1. **The positioning: "Don't take my word for it. Check it."** Agencies ask parents to trust *their* vetting. Melody can let parents verify her themselves: a Victorian WWC Clearance they can check online in 30 seconds, a first-aid certificate from a registered training organisation they can look up, an ABN on ABN Lookup, and a free meet-and-greet before any booking. And it's **the same person every time**, which an agency can't promise.
2. **Melbourne parents are more alert to child-safety risk than usual right now.** In July 2025 a Melbourne childcare worker was charged with child sexual abuse offences ([The New Daily, 18 Jul 2025](https://www.thenewdaily.com.au/news/crime-news/2025/07/18/childcare-parents-crime)). Victoria accepted all 22 recommendations of its Rapid Child Safety Review on 20 Aug 2025 ([vic.gov.au](https://www.vic.gov.au/early-childhood-update-september-2025/Child-safety-updates)), banned personal devices in early-childhood services ([vic.gov.au](https://www.vic.gov.au/child-safe-practices-digital-technologies-and-personal-electronic-devices)), and changed the WWC Check scheme in July and October 2026 (§3.1). Minderoo research reported in Sept 2025 that about **1 in 10 parents had withdrawn a child from early learning and 16% had cut hours** ([Women's Agenda](https://womensagenda.com.au/latest/how-many-parents-really-have-the-option-of-pulling-out-of-early-learning/)). **Never mention any case in marketing.** It is context, not a hook. Exploiting it would be distasteful and would damage trust.
3. **Parents want information, not adjectives.** A 2026 University of the Sunshine Coast study of 300+ Australian parents found **more than 85% wanted more safety information**: supervision practices, incident management, training, and who is caring for their child ([The Sector, 19 Aug 2026](https://thesector.com.au/article/what-parents-want-childcare-safety-information)). So the `/safety` page should be specific and written down: rules, emergency plan, update cadence.
4. **Credential stack and approximate 2026–27 costs** (§3): WWC Clearance (Employee) **$139.20**, includes the new free ~45-minute child-safety training. HLTAID012 first aid **about $85–$195** in Melbourne. National Police Check **$91.50** (Victoria Police). Public liability insurance: **no babysitter-specific price published; get quotes**. ABN **free**. Business name **about $47 for 1 year** (confirm on ASIC). Year-one total, excluding insurance: **about $270–$475** (WWC + first aid + business name, plus the optional police check at the top end).
5. **Policies Melody controls are true from day one** (§4): same face every time, no guests, no photos without opt-in and never online, no driving unless agreed in writing, arm's-reach water supervision, Red Nose safe sleep, written medicine instructions only, an incident note every time, no alcohol or vaping.
6. **The free meet-and-greet is the single biggest fear-reducer** (§5). It matches `pricing.md`: 20 minutes, video or in person within her area, one per family, before the first booking. At the meeting the parent checks her WWC card live.

---

## 2. Parent fears, ranked, and the signal that answers each one

Ranked by how often the fear comes up across the sources below and how much it seems to weigh. Where something is a **verifiable** signal, a third party confirms it. A **commitment** is a policy Melody controls. A **process** is something parents see happen.

| # | The fear, in a parent's words | The signal that answers it | Signal type | Where it goes |
|---|---|---|---|---|
| 1 | "Is this person safe to be alone with my child? Could they hurt them?" | Victorian WWC Clearance (Employee), checkable on Service Victoria. National police check (dated). Written child-safe rules (§4.3). Free meet-and-greet. Drop in or call any time. Non-family references. | Verifiable + commitment | Homepage trust strip, top of `/safety`, `/about`, booking confirmation |
| 2 | "What if there's an emergency: choking, allergic reaction, asthma, a fall?" | HLTAID012 first aid (includes CPR, asthma and anaphylaxis) with completion date. Written emergency plan (§7). Handover with allergy and asthma action plans (§6). | Verifiable + process | Trust strip, `/safety` "If something goes wrong", FAQ |
| 3 | "Will they actually watch the kids, or sit on their phone? What about the bath or the pool?" | Phone rule. Active supervision rule. Arm's-reach water rule (Royal Life Saving Keep Watch). Red Nose safe sleep. Update cadence (§8). End-of-booking note. | Commitment + process | `/safety` "My rules", homepage |
| 4 | "Who is actually going to turn up at my door?" | **The same person every time.** No subcontracting, no "sending a friend". Real photo of Melody (once supplied). Photo ID at the meet-and-greet, and the name matches the WWC card. | Commitment + verifiable | Homepage hero, `/about`, `/safety` |
| 5 | "My kids won't settle with a stranger. Will she follow our routine?" | Meet-and-greet with the children. Written handover. "Your routine, not mine." Optional short first booking while a parent is home ([Raising Children Network](https://raisingchildren.net.au/grown-ups/work-child-care/nannies-and-babysitters/babysitters) suggests a paid introductory session). | Process | Homepage "How booking works", `/services/*`, FAQ |
| 6 | "Will she cancel last minute or turn up late?" | Written confirmation plus a reminder the day before. Punctuality commitment. Honest note that she's a solo sitter, with her cancellation commitment (see `pricing.md`). | Commitment | `/pricing`, `/faq`, terms |
| 7 | "Will she snoop, bring someone over, post our kids online, or share our details?" | No-guests rule. Photo policy (opt-in only, never online). Privacy policy. Minimum data on public forms (ages, not names). Confidentiality. | Commitment | `/safety` "Your family's privacy", `/privacy`, booking form |
| 8 | "Will she drive my kids? Is that safe?" | No driving by default. If agreed in writing: the family's correctly fitted car seats (Victorian law), her full licence, insurance confirmed. Walks and public transport only with permission. | Commitment | `/safety`, FAQ |
| 9 | "What if something breaks or someone gets hurt? Is she a real business?" | Public liability insurance (insurer, cover amount, expiry) once verified. ABN on ABN Lookup. Clear written prices and terms. | Verifiable | `/safety`, footer, `/pricing` |
| 10 | "She's new. Nobody vouches for her." | Honest "I'm new" message. Founding Families offer. **References clearly labelled as references.** Real Google reviews as they come. No invented numbers. | Process (honesty) | Homepage, `/about`, testimonials area (empty by default) |
| 11 | *Hotels and visiting families:* "We don't know anyone in Melbourne." | Video meet-and-greet before they travel. She shows ID at the front desk. Insurance and WWC details (once verified) for concierges. | Verifiable + process | `/services/hotel-babysitting` |
| 12 | *While parents travel:* "We'll be overseas. What if something goes wrong and we can't be reached?" | A named local emergency contact, a written authority letter for the carers, a daily update timed to the parents' time zone, and a plan for which adult decides what (§7.4). | Process | `/services/holiday-cover` |

**Evidence behind the ranking**
- **Trust is the top barrier.** In Care.com's 2017 US survey of 800+ parents, two-thirds said hiring a sitter was stressful because they couldn't find someone they trusted, and **66% would pay more for a sitter with CPR and first aid** ([Care.com](https://www.care.com/c/hiring-a-babysitter-challenging-survey)). The survey is US and old, so treat it as directional.
- **Safety rejections.** In the American Red Cross 2012 poll, nearly 30% of parents had rejected a sitter over safety concerns ([PR Newswire](https://www.prnewswire.com/news-releases/survey-shows-parents-struggling-to-find-trusted-babysitters-and-would-pay-more-for-well-trained-teens-150746205.html)). US and old.
- **Australian government guidance** ([Pregnancy, Birth and Baby](https://www.pregnancybirthbaby.org.au/choosing-a-babysitter), reviewed March 2024) says to look for "someone you can trust and someone your child is comfortable with". It also says to check references, ask about first aid, and screen any sitter you haven't met. Leave emergency contacts and the nearest cross streets, medicine and allergy instructions, and house rules. Make sure the sitter understands safety in the bath, at bedtime and in the car.
- **What Australian parents want now** (USC 2026, above): their biggest worries were staff conduct with children and supervision, and more than 85% wanted more information.
- **What agencies lead with** (checked Dec 2026): Little Lovelies says its sitters are "screened, background-checked, interviewed face-to-face and vetted" ([site](https://www.littlelovelies.com.au/)). Flourish lists "Working with Children Checks, police checks, CPR, first aid, reference checks, mandatory training" ([site](https://www.flourishbabysitting.com.au/)). Kiddo and Juggle Street lead with "WWCC verified" and ID verification (see `seo-geo.md` §2). **Melody's difference:** parents can verify her themselves and meet her first, and it's one consistent person rather than "a carer from our books".

---

## 3. Credentials: legal position, cost, how to get them, how parents verify

### 3.1 Working with Children (WWC) Check, Victoria

| Item | Detail |
|---|---|
| **Is it legally required for Melody?** | **Unclear for a privately arranged sitter, so treat it as essential anyway.** Victoria's list of child-related work includes "**Babysitting or child minding services arranged by a commercial agency**" ([vic.gov.au, child-related work](https://www.vic.gov.au/child-related-work-defined)). A sitter booked directly isn't clearly covered by that line. NSW, by contrast, says private babysitting arrangements don't need a check ([OCG NSW](https://ocg.nsw.gov.au/working-children-check/who-needs-check)), but that is NSW law. **It becomes clearly required** once Melody works through an agency or platform that requires it, or once she arranges other sitters herself (at that point she *is* an agency). Parents and platforms expect it either way. |
| **Which type** | **Employee** Clearance. Paid work needs the Employee type, which also covers volunteering ([vic.gov.au, WWC Check explained](https://www.vic.gov.au/WWC-Check-explained)). |
| **Cost (1 Jul 2026 – 30 Jun 2027)** | Employee **$139.20**. Renewal **$105.30**. Volunteer free, but not valid for paid work ([vic.gov.au](https://www.vic.gov.au/WWC-Check-explained)). |
| **New since 19 Oct 2026** | **Mandatory child-safety training** for new applicants and renewals. It takes about 45 minutes online, costs nothing extra, and must be completed before the application can be finalised. Topics: respectful behaviour with children, recognising grooming, and responding to concerns ([vic.gov.au](https://www.vic.gov.au/mandatory-child-safety-training-working-children-clearance-holders)). |
| **Also changed (28 Jul 2026)** | The Social Services Regulator can now act on wider "child safety risk information" (not only convictions) and impose interim bars or suspensions ([vic.gov.au](https://www.vic.gov.au/changes-working-children-check-from-july-2026)). **Ongoing monitoring** is what makes a WWC Clearance stronger than a one-off police check. |
| **Validity** | **5 years**, unless it's suspended, cancelled or surrendered ([vic.gov.au](https://www.vic.gov.au/WWC-Check-explained)). |
| **How to apply** | Online through Service Victoria: [Apply for a WWC Check](https://service.vic.gov.au/services/working-with-children). Have her ID documents ready. The card has a photo. A digital card can be added to the Service Victoria app ([digital card](https://service.vic.gov.au/find-services/digital-wallet/working-with-children-check-digital-card)). |
| **How a parent verifies** | (a) [WWC status checker](https://service.vic.gov.au/services/working-with-children-check-status-checker/home): enter the first 8 characters of the card number and the holder's surname, spelled exactly. It shows only the name and status. (b) **Scan the QR code** on Melody's digital card with the Service Victoria app, which shows current or expired. A cancelled or suspended card can't be scanned ([vic.gov.au](https://www.vic.gov.au/WWC-Check-explained); [business.vic.gov.au](https://business.vic.gov.au/news-and-updates/2023/making-it-easy-to-validate-a-working-with-children-check)). |
| **On the site** | Once verified: "Victorian Working with Children Clearance (Employee). Card {number}, expires {Month YYYY}. **Check it yourself →**" with a link to the status checker. **Open question:** is Melody comfortable showing her card number and surname publicly? That's the most verifiable option. Otherwise: "Card number shown at your meet-and-greet; check it on the spot." |
| **Config key** | `wwcc` |

### 3.2 First aid: HLTAID012 *Provide First Aid in an Education and Care Setting*

| Item | Detail |
|---|---|
| **Required?** | Not legally required for a private sitter. Parents rank it near the top (Care.com, above), and it's the course education and care services use. |
| **What it covers** | The unit covers asthma and anaphylaxis emergencies, and its assessment includes **infant CPR** and managing child casualties with anaphylaxis and asthma ([training.gov.au, HLTAID012](https://training.gov.au/Training/Details/HLTAID012)). It supersedes HLTAID004. Providers bundle CPR (HLTAID009). |
| **Cost and length (Melbourne, Dec 2026)** | CBD College **$115**, 3.5 hours, sessions in Dec 2026 and Jan 2027 ([CBD College](https://www.cbdcollege.edu.au/courses/childcare-first-aid/melbourne)). Third-party listings for Melbourne-area RTOs: **$138–$195**. Red Cross shows "from $85" on an undated page ([Red Cross](https://firstaid.redcross.org.au/provide-first-aid-in-an-education-and-care-setting-one-day/)). **Budget about $115–$195.** |
| **Renewal** | Providers say the first aid component is generally renewed **every 3 years** and **CPR every 12 months** (provider guidance; I didn't find an ACECQA page confirming this). **Melody's commitment: CPR refresher every year.** |
| **How a parent verifies** | Ask to see the statement of attainment. It names the unit code, the RTO and its RTO number, and the date. Look the RTO up on [training.gov.au](https://training.gov.au/). |
| **Nice extras (optional, low cost)** | Download the [ASCIA Action Plan for Anaphylaxis](https://www.allergy.org.au/hp/anaphylaxis/ascia-action-plan-for-anaphylaxis) and [National Asthma Council asthma first aid](https://www.nationalasthma.org.au/asthma-first-aid) charts for the babysitting bag. |
| **Config key** | `firstAid` |

### 3.3 National Police Check

| Item | Detail |
|---|---|
| **Required?** | No. For child-related work, **the WWC Clearance is the legal screen**. You need it even if you already hold a police check ([vic.gov.au](https://www.vic.gov.au/WWC-Check-explained)). Some families still ask for a police check. |
| **Limitation** | A police check is accurate **only on the date it is issued**, with no ongoing monitoring, and you can't "pass" or "fail" it ([vic.gov.au](https://www.vic.gov.au/WWC-Check-explained); [Victoria Police](https://www.police.vic.gov.au/national-police-certificates)). Show the **issue date**, never "police checked" without a date. |
| **Cost** | Victoria Police standard check **$91.50** (GST exempt; page updated 30 June 2026; fees rise each 1 July) ([Victoria Police fees](https://www.police.vic.gov.au/national-police-check-fees-charges)). Apply online via Service Victoria; processing takes at least 10 business days ([Victoria Police](https://www.police.vic.gov.au/apply-national-police-check)). ACIC-accredited private providers also issue national police checks at their own prices. |
| **How a parent verifies** | Victoria Police advises viewing the original certificate (the PDF emailed by Service Victoria). Validity enquiries go to policecheckvic@police.vic.gov.au ([Victoria Police](https://www.police.vic.gov.au/national-police-certificates)). |
| **Recommendation** | **Optional extra, worth doing once, then yearly.** It's cheap reassurance for hotel concierges and anxious families. **Never publish the certificate.** Show "National Police Check, issued {Month YYYY}" and the original at the meet-and-greet on request. |
| **Config key** | `policeCheck` |

### 3.4 Public liability insurance

| Item | Detail |
|---|---|
| **Required?** | Not by law. **Hotels and concierges are likely to ask for it** (see `seo-geo.md` §8.3). It protects Melody if she is found liable for injury or property damage. |
| **Cost** | **I found no published babysitter or nanny price in Australia.** General small-business guides put basic public liability at roughly **$400–$1,500 a year**, and a low-risk sole trader at typically **under $1,000 for $5m cover**. These are general estimates, not childcare quotes ([Sprintlaw](https://sprintlaw.com.au/articles/public-liability-insurance-costs-what-you-can-expect/); [BizCover sole trader guide](https://www.bizcover.com.au/blog/sole-traders-guide-public-liability-insurance/)). **Get 2–3 written quotes that name "babysitting in clients' homes and hotels".** |
| **Watch-outs** | A home and contents policy isn't designed to cover someone earning a living from babysitting ([Care for Kids](https://www.careforkids.com.au/childcarenews/2011/december/insurance.html), 2011, so confirm). **Ask the insurer in writing:** (1) Is paid childcare in clients' homes, hotels and holiday lets covered? (2) What are the exclusions? Ask specifically about abuse or molestation, "care, custody and control", and professional advice. (3) Is professional indemnity included? (4) What's the cover amount ($5m, $10m or $20m)? (5) Does it cover outings and public transport? (6) Driving is **not** covered by public liability; that's motor insurance. Some platforms insure bookings made **through the platform only** (for example [Sittr](https://sittr.com/insurance)). That cover doesn't extend to direct bookings. |
| **How a parent verifies** | There's no public register. The parent asks to see the **certificate of currency** (insurer, policy period, cover amount). |
| **On the site** | Once verified: "Public liability insurance, {cover amount}, with {insurer}, current to {Month YYYY}. Certificate of currency on request." |
| **Config key** | `insurance` |

### 3.5 ABN and business name

| Item | Detail |
|---|---|
| **ABN** | **Free** from the Australian Business Register ([business.gov.au](https://www.business.gov.au/registrations/register-for-an-australian-business-number-abn)). Paid "ABN services" just charge to lodge the same form. |
| **Business name** | Trading as "Melody's Babysitting" (not her first name plus surname) means **registering the business name with ASIC** ([ASIC](https://asic.gov.au/for-business/registering-a-business-name/)). From 1 July 2026, secondary sources quote **$47 for 1 year or $108 for 3 years**. ASIC's own page renders the fee dynamically, so confirm before paying. ABN and business name can be done together through the Business Registration Service. |
| **How a parent verifies** | [ABN Lookup](https://abr.business.gov.au/) shows the ABN, its status and the registered business names. |
| **On the site** | Footer: "ABN {number}". Link to ABN Lookup once verified. |
| **Config key** | `abn` |

### 3.6 References (not reviews)

- **2–3 non-family referees** who have seen Melody care for children: a family she has genuinely babysat for, a teacher, coach, employer or program coordinator.
- On the site they appear **only** in a section headed **"References"**, each with name (or first name plus initial, with their permission), relationship ("Melody babysat our two children in 2025") and how long they've known her. **Never stars, never `Review` schema, never mixed into testimonials**, and only with written permission.
- Contact details are given privately after the meet-and-greet, with the referee's permission.
- **Not allowed as references:** relatives, partners, or housemates. Pet-sitting or house-sitting clients can be **character** references, labelled exactly that ("Character reference: Melody minded our dog"), and never as babysitting feedback.

### 3.7 Credential checklist and year-one budget

| # | Credential | Legally required for Melody? | Cost 2026–27 | Renew | Do it by |
|---|---|---|---|---|---|
| 1 | WWC Clearance (Employee), including 45-min training | Unclear for direct bookings; yes via agency/platform or if she hires | $139.20 | 5 yrs ($105.30) | **Before the first booking** |
| 2 | HLTAID012 first aid + CPR | No | ~$115–$195 | CPR yearly; first aid 3 yrs | **Before the first booking** |
| 3 | ABN (+ business name) | ABN no (but needed to invoice as a business); business name yes if trading as "Melody's Babysitting" | $0 + ~$47 | Name yearly or 3-yearly | Before Google Business Profile verification |
| 4 | Public liability insurance | No | Quote (general guides ~$400–$1,500) | Yearly | Before hotel work; ideally before launch |
| 5 | National Police Check | No | $91.50 | Re-do yearly (point-in-time) | Optional, in month 1 |
| 6 | 2–3 references | No | $0 | Refresh yearly | Before launch |
| **Total excl. insurance** | | | **~$270–$475** (police check is the optional top end) | | |

### 3.8 When Melody grows into a team (future scale)

- **WWC becomes clearly mandatory** for every sitter she arranges, because the business becomes "babysitting... arranged by a commercial agency".
- Since 19 Oct 2026, **organisations must check workers' clearances and connect them through WWC Connect**, keeping records current within 7 days ([vic.gov.au](https://www.vic.gov.au/early-childhood-update-28-october-2026/working-children-check-changes-effect)).
- **Victoria's Child Safe Standards apply to a sole trader once she engages any contractors, employees or volunteers** ([vic.gov.au](https://www.vic.gov.au/who-child-safe-standards-apply)). Until then, using the 11 Standards as a voluntary framework is good practice. The regulator is now the Social Services Regulator.
- Employer obligations (WorkCover, super, award rates) need professional advice at that point.

---

## 4. Melody's safety policies (commitments she controls)

These are true **by choice**, so they can be shown from day one, as long as Melody agrees to each one (see open questions). Write them in first person on `/safety`.

### 4.1 Who and how
1. **The same person every time.** I never send a friend, a stand-in or a subcontractor. If I can't make it, I tell you as early as I can, and you choose what happens next.
2. **We meet first**, free (§5). No first booking without a meet-and-greet, by video or in person.
3. **A written handover** before the first booking (§6), checked again at the door every time.
4. **You can call, video call or drop in any time.** Home cameras are fine. Please tell me where they are; I'd rather everything is open.

### 4.2 Supervision
5. **Children are never left alone.** That includes in the bath, in the car, and asleep at home while I "pop out". I don't leave the house unless we've agreed an outing.
6. **My phone is for you.** I use it to send your updates, reach you, and call for help. No scrolling or social media while children are awake.
7. **Water: within arm's reach, every time.** I follow Royal Life Saving's Keep Watch approach: actively supervise children within arm's reach around water, and keep barriers closed ([Royal Life Saving](https://www.royallifesaving.com.au/about/news-and-updates/news/2025/nov/keep-watch-warning-be-prepared-and-always-supervise-children-around-water)). I never leave a bath, even for a second, and I empty it straight after. Pool, beach or spa swimming only if we've agreed it in writing beforehand (**open question: Melody's swimming confidence**). Pool gates stay shut.
8. **Safe sleep for babies.** I follow Red Nose's safe sleep recommendations for every sleep, day and night, from birth to 12 months: on their back, face and head uncovered, in their own cot on a firm, flat surface clear of loose items, and smoke-free ([Red Nose](https://rednose.org.au/article/red-nose-six-safe-sleep-recommendations)). I don't co-sleep. If a baby falls asleep in a pram or car seat, I move them to their cot. I check on sleeping children at the times we agree.

### 4.3 Child-safe behaviour
9. **Respect and kindness only.** No smacking, no yelling, no threats, no food used as punishment. I redirect calmly and use your house rules.
10. **No secrets.** I tell children, "we don't keep secrets from Mum and Dad, only surprises." Anything a child tells me that worries me, I tell you.
11. **Personal care only as needed and as you've told me.** I help with toileting, nappies, bathing and dressing the way you've shown me and the child needs, and I encourage independence where children can manage.
12. **If a child is in danger, I act.** I call 000 if the danger is immediate. If a child tells me something that suggests harm, I listen calmly, don't question them, and follow Victorian advice: Child Protection takes reports from anyone, and the identity of the person reporting is protected ([Better Health Channel](https://www.betterhealth.vic.gov.au/health/servicesandsupport/child-protection-service); [Victoria Police](https://www.police.vic.gov.au/report-child-abuse)). *(Website copy keeps this short; see the FAQ in the builder brief.)*

### 4.4 Your home and family
13. **No guests, ever.** No partner, friend or visitor comes into your home. I don't open the door to anyone who isn't on your list, and I don't accept deliveries unless you've told me to.
14. **No alcohol, drugs, smoking or vaping**, before or during a booking.
15. **Photos are opt-in.** By default I take none. If you opt in (in writing), I send photos **only to you**, with location turned off, then delete them from my phone. **I never post children online**, never use them for marketing, and never put them into apps or AI tools. (eSafety warns that photos shared privately can be copied and reposted, and that public photos can be misused by AI tools ([eSafety](https://www.esafety.gov.au/parents/issues-and-advice/privacy-child)).)
16. **Your privacy.** I collect only what I need to care for your children safely. I keep it private, never share it, and delete it when you ask or when we stop working together (see `/privacy`). The public booking form asks for children's **ages, not names**.
17. **Medicines only with written instructions.** You give me the name, dose and time in writing, and I log what I gave and when in my end-of-booking note. Emergency medicines (adrenaline autoinjector, reliever puffer) are given per the child's action plan.
18. **Food: only what you've approved.** I check labels for your child's allergens, and I don't bring food containing them into your home.
19. **Transport: no driving by default.** If we agree in writing that I'll drive, I use your correctly fitted car seats, which Victorian law requires for children under 7 (rear-facing under 6 months; rear- or forward-facing to 4; forward-facing seat or booster from 4 to 7) ([Better Health Channel](https://www.betterhealth.vic.gov.au/health/healthyliving/child-safety-in-the-car); [Transport Victoria](https://transport.vic.gov.au/road-rules-and-safety/child-car-seats-and-restraints/child-car-seat-and-restraint-road-rules)), plus my full licence and confirmed insurance. Walks, parks and public transport only with your OK, and I text you when we leave and when we're back.
20. **If I'm unwell, I won't come.** That includes for 48 hours after vomiting or diarrhoea. I'll tell you as early as I can.
21. **Every bump gets written down.** You hear about any injury, incident or worry the same day, in writing, even if it seems small. Nothing is hidden.

### 4.5 What I'll never do (short list for the homepage and the `/safety` intro)
- Leave your children alone, even for a minute.
- Bring anyone into your home.
- Post your children online.
- Drive your children unless we've agreed it in writing.
- Drink, vape or smoke on the job.
- Keep a secret from you about your child.

---

## 5. Free meet-and-greet: the process

Matches `pricing.md` §4: **free, about 20 minutes, by video or in person within Melody's area, one per family, before the first booking.**

1. **You enquire.** Use the booking form with dates, suburb and children's ages (not names). Melody replies personally. *(No response-time claims unless she sets and keeps one.)*
2. **Pick a time and place.** Your home (best, so she sees the layout), a local park or café, or a video call. **Visiting families and hotels:** a video call before you travel.
3. **At the meet-and-greet, Melody will:**
   - show **photo ID** and her **WWC card**. You can scan the digital card's QR code with the Service Victoria app or use the status checker on your phone, right there.
   - show her **first-aid certificate** (unit HLTAID012, the provider and the date)
   - meet the children and play for a few minutes
   - go through the **handover checklist** (§6) with you
   - answer every question (give parents the "Questions to ask any babysitter" list, §10)
   - if it's at your home: look at exits, the first-aid kit, where medicines live, pool and spa gates, and anything you want her to know about the house.
4. **Afterwards there's no obligation either way.** Melody sends a short follow-up with the handover form link and her references' details (with their permission). Either side can say "not the right fit" with no awkwardness.
5. **Optional practice run.** Make the first booking a short one while a parent is home or nearby, so the children get used to her (Raising Children Network suggests a paid introductory session). It's charged at the normal rate and is the parent's choice.

**Before every booking:** Melody arrives about 10 minutes early for a quick handover update (any changes, medicines today, bedtime, when you'll be home).

---

## 6. Parent handover checklist (form fields)

Use this for the private handover form sent after the meet-and-greet, **not** the public booking form. It's stored privately and deleted on request.

**Parents and contacts**
- Parent or guardian names, mobiles, where you'll be tonight, expected home time.
- **Two emergency contacts** who can come over and make decisions if you can't be reached (name, relationship, mobile, how far away).
- Family GP and practice phone. Nearest hospital emergency department.
- Exact home address, nearest cross street, and access notes (gate code, which door, parking) ([Pregnancy, Birth and Baby](https://www.pregnancybirthbaby.org.au/choosing-a-babysitter)).
- People allowed to collect children or visit (name, photo ID shown). Everyone else is a no.

**Each child**
- First name or nickname, age, and what they call parents and siblings.
- Routines: meals, snacks, bath, teeth, bedtime and wake times, comfort items, how they like to be settled.
- Food: what they eat and what's off-limits.
- **Allergies** (with the ASCIA action plan attached) and where the adrenaline autoinjector is.
- **Asthma** (with the asthma action plan) and where the reliever puffer and spacer are.
- Other medical conditions, and **medicines due tonight in writing** (name, dose, time).
- Sleep (babies): cot or bassinet location, sleeping bag, monitor.
- Toileting and nappies, and how much help they need.
- What helps when upset, and what doesn't.
- Interests and favourite activities.

**House rules**
- Screens (what, how long), treats, bath or no bath, rooms or areas that are off-limits, rules about pets.

**The home**
- Where things are: first-aid kit, torch, fire blanket or extinguisher, smoke alarms, fuse box, spare keys.
- Wi-Fi, alarm code, how doors lock.
- Hazards: pool or spa (gate rules), stairs, balconies, medicines, cleaning products, button batteries, blind cords, pets.
- Fire meeting point outside.

**Permissions** (tick boxes, each one off by default)
- Photos sent privately to parents (opt-in).
- Outings (where and how: walking, pram, public transport).
- Driving (only if agreed: whose car, which seats).
- Swimming, pool or spa (only if agreed).
- Giving the medicines listed above.
- **Authority to seek emergency medical treatment** if parents can't be reached. A signed note with Medicare details is helpful.

**Hotels and holiday lets (extra)**
- Hotel name, room number, front-desk number, the hotel's visitor and babysitting rules, how Melody gets to the room.

**While you're away (extra, for the holiday-cover service)**
- Who's in charge day to day (grandparent or relative), and their contact details.
- Parents' time zone and the best window for a daily update.
- A **local adult with written authority** for everyday and medical decisions. Get legal advice if there are parenting orders. (Not legal advice; see FAQ 19 in `seo-geo.md`.)

---

## 7. What happens in an emergency

### 7.1 The order Melody follows
1. **Make the area safe and give first aid.** Follow the child's action plan: adrenaline autoinjector for anaphylaxis, asthma first aid for asthma ([ASCIA](https://www.allergy.org.au/hp/anaphylaxis/ascia-action-plan-for-anaphylaxis); [National Asthma Council](https://www.nationalasthma.org.au/asthma-first-aid)).
2. **Call 000** for anything life-threatening (not breathing, unconscious, severe allergic reaction, serious bleeding, seizure, a suspected broken bone with severe pain, any doubt). Calling 000 comes **before** calling parents.
3. **Call the parents**, then the emergency contacts if parents don't answer.
4. **Stay with the children.** No child is ever left alone. If one child goes to hospital, the other children come too or wait with a named emergency contact.
5. **Write it down the same day:** what happened, when, the first aid given, who was called, and the outcome. Give a copy to the parents.

### 7.2 Who Melody calls for what
| Situation | Number |
|---|---|
| Life-threatening emergency, fire, intruder | **000** |
| Possible poisoning or medicine mistake (24/7, Australia-wide) | **Poisons Information Centre 13 11 26** ([Better Health Channel](https://www.betterhealth.vic.gov.au/health/serviceprofiles/victorian-poisons-information-centre-service)) |
| Non-urgent health question (24/7, Victoria) | **NURSE-ON-CALL 1300 60 60 24** ([health.vic.gov.au](https://www.health.vic.gov.au/primary-care/nurse-on-call)) |
| A child's immediate safety at risk from someone, after hours | 000. Victorian After Hours Child Protection Emergency Service **13 12 78** ([Better Health Channel](https://www.betterhealth.vic.gov.au/health/servicesandsupport/child-protection-service)) |
| Then | Parents, then emergency contacts |

### 7.3 Specific situations
- **Fire or smoke:** get everyone out, then call 000 from outside, meet at the agreed meeting point, and never go back in.
- **Someone at the door:** don't open it unless they're on the parents' list. If anyone tries to get in or threatens anyone, call 000.
- **Lost child on an outing:** search the immediate area, tell venue staff straight away, and call 000 if the child isn't found within minutes. Then call the parents.
- **Parents not home on time and not answering:** Melody stays with the children and keeps trying the parents, then the emergency contacts. She never leaves. If she still can't reach anyone, she asks police for advice.
- **Power outage or heat:** keep children cool and hydrated, use the torch, and call the parents.

### 7.4 While parents are overseas (holiday-cover service)
- The grandparent or relative in charge is the decision-maker on the day. The named local emergency contact is the backup.
- Melody calls 000 first and then the carer in charge. Parents get a message at once for anything serious, and in the daily summary for anything minor.
- The written authority letter and Medicare details are kept with the handover pack.

---

## 8. Updates: what parents hear and when

Agreed at the meet-and-greet. **Photos only if the parent has opted in.**

| Booking type | Default updates |
|---|---|
| Date night (evening) | Text on arrival → "dinner done, all happy" → "asleep at {time}" → anything unusual, straight away (call for anything serious) |
| After-school | "Got them" at pickup or arrival → a short mid-afternoon note → wrap-up at handover |
| School-holiday day | Morning plan → midday check-in (one opt-in photo) → late-afternoon summary |
| Hotel / visiting family | Arrival → asleep → anything unusual |
| Holiday cover (parents overseas) | One **daily summary** at a time that suits the parents' time zone, plus the carer-in-charge kept informed in person |
| Every booking | **End-of-booking note** (written, left or texted): food eaten, sleep time, any medicines given (name, dose, time), any bumps or incidents, mood, anything to know for tomorrow |
| "No news is good news" families | Arrival and asleep messages only, unless something needs them |

---

## 9. Privacy and children's data

- **Public form:** children's ages, suburb, dates, parent contact. **No children's names, photos or medical details** (BRIEF rule 7).
- **Handover form:** sent privately after the meet-and-greet, stored somewhere access-controlled (not a public link). Deleted 12 months after the last booking, or sooner on request (**confirm retention with Melody**).
- No children's information goes into AI tools, group chats or social media.
- Publish a plain-English privacy policy at `/privacy` (BRIEF rule 7).

---

## 10. "Questions to ask any babysitter" (shareable list for `/safety` and a guide)

This builds trust and earns citations (GEO). It's written neutrally, so it's useful even if the parent doesn't book Melody.
1. Do you hold a Victorian Working with Children Clearance? Can I check it now?
2. What first-aid course have you done (HLTAID012?), and when did you last do CPR?
3. Have you cared for children my child's age, and for more than one child at once?
4. What would you do if my child had an allergic reaction or asthma attack?
5. Who will actually come: you every time, or someone else?
6. What are your rules on phones, photos and social media?
7. Do you drive children? With what car seats?
8. How do you handle tantrums or a child who won't go to bed?
9. What updates will I get, and when?
10. Can I speak to a family you've babysat for?
11. Are you insured? Can I see the certificate of currency?
12. What happens if you're sick or need to cancel?

**Red flags parents can watch for** (also neutral): won't show a WWC card or let you check it; vague about who will turn up; posts children online; pressures you to skip a meet-and-greet; asks to bring a friend; reviews that look copied or come only from relatives.

---

## 11. Rendering rules for trust signals (for builders)

- A credential shows **"Verified"** only if `verified === true`, `number` is set (except references), and `expiry` is empty or in the future. **Show "Checked {Month YYYY}"** from `lastChecked`, never a bare tick.
- **If `expiry` has passed:** drop the verified state, show the commitment text, and fail loudly in the build log (warning). Never show an expired credential as current.
- **Never write:** "fully vetted", "background checked" (unless the police check is verified, and then with its date), "certified" (without the course), "insured" (until verified), "trusted by X families", star ratings, "Melbourne's safest", "100% safe".
- Testimonials: empty array by default. When empty, show the Founding Families block (BRIEF rule 1). References are a **separate** component and never use `Review` schema.
- **No photos of children** anywhere on the site, including "illustrative" stock that looks like client kids. Use illustration until real photos of Melody exist (BRIEF rule 4).

---

## 12. Site copy blocks (full versions; the builder brief has the short form)

### 12.1 Credential config shape (`src/site.config.ts`)

```ts
export type CredentialKey = "wwcc" | "firstAid" | "policeCheck" | "insurance" | "abn";

export interface Credential {
  key: CredentialKey;
  label: string;        // title shown on the site
  detail: string;       // what it is and why it matters (true whatever the status)
  commitment: string;   // shown while not verified
  verified: boolean;    // true ONLY when Melody has supplied the real document and someone has checked it
  number?: string;      // card / certificate / ABN number; empty until real
  showNumber?: boolean; // public display of number (wwcc: Melody decides; abn: true)
  issuer?: string;      // e.g. "Social Services Regulator, Victoria", "{RTO name} (RTO {no.})", "{insurer}"
  issued?: string;      // ISO date
  expiry?: string;      // ISO date; in the past => render as NOT verified + build warning
  lastChecked?: string; // ISO date status was last confirmed => "Checked {Mon YYYY}"
  coverAmount?: string; // insurance only, e.g. "$10 million"
  howToVerify: { label: string; url?: string };
}

export const credentials: Credential[] = [
  {
    key: "wwcc",
    label: "Working with Children Check (Victoria)",
    detail: "Victoria's screening for people who work with children, with ongoing monitoring. Valid for 5 years unless suspended or cancelled.",
    commitment: "I'm committed to holding a current Victorian Working with Children Clearance (Employee) before I care for any child, and you'll check it yourself at our meet-and-greet.",
    verified: false,
    howToVerify: {
      label: "Check a WWC card on Service Victoria (first 8 characters of the card number + surname)",
      url: "https://service.vic.gov.au/services/working-with-children-check-status-checker/home",
    },
  },
  {
    key: "firstAid",
    label: "Childcare first aid & CPR (HLTAID012)",
    detail: "Provide First Aid in an Education and Care Setting: CPR for babies and children, asthma and anaphylaxis. I refresh CPR every year.",
    commitment: "I'm committed to completing HLTAID012 childcare first aid, including CPR, asthma and anaphylaxis, before my first booking, and refreshing CPR every year.",
    verified: false,
    howToVerify: { label: "Ask to see my statement of attainment; look up the training provider", url: "https://training.gov.au/" },
  },
  {
    key: "policeCheck",
    label: "National Police Check",
    detail: "A record of criminal history on the date it's issued. I renew it every year.",
    commitment: "I'm arranging a National Police Check and will show you the original certificate.",
    verified: false,
    howToVerify: { label: "View the original certificate; Victoria Police explains validity", url: "https://www.police.vic.gov.au/national-police-certificates" },
  },
  {
    key: "insurance",
    label: "Public liability insurance",
    detail: "Cover for accidental injury or property damage while I'm working.",
    commitment: "I'm arranging public liability insurance and will show you the certificate of currency.",
    verified: false,
    howToVerify: { label: "Ask me for the certificate of currency (insurer, cover, dates)" },
  },
  {
    key: "abn",
    label: "Registered business (ABN)",
    detail: "Melody's Babysitting is a registered sole-trader business.",
    commitment: "My ABN is being registered.",
    verified: false,
    showNumber: true,
    howToVerify: { label: "Look it up on ABN Lookup", url: "https://abr.business.gov.au/" },
  },
];
```

**Render logic:** `isVerified = c.verified && !!c.number && (!c.expiry || new Date(c.expiry) > now)`. For insurance, `number` may be empty: require `issuer` + `coverAmount` + `expiry` instead. Verified → label, issuer, "Expires {Mon YYYY}", "Checked {Mon YYYY}", number if `showNumber`, and the howToVerify link styled as **"Check it yourself →"**. Not verified → label, then `commitment` in a neutral "My commitment" style (never a tick or green badge).

### 12.2 Homepage trust strip (4 items, icon + one line each)
1. **Check my WWC card yourself.** {verified: "Victorian WWC Clearance, expires {Mon YYYY}." | not: "I'll hold a current Victorian WWC Clearance, and you can check it yourself."}
2. **Childcare first aid & CPR.** {verified: "HLTAID012, {Mon YYYY}." | not: "Completed before my first booking; CPR refreshed yearly."}
3. **Meet me first, free.** "20 minutes, video or in person, before any booking."
4. **The same face every time.** "No stand-ins, no strangers, no guests."

Link under the strip: "See every check and rule I work by →" `/safety`.

### 12.3 `/safety` page

- **H1:** Safety first, and you can check it
- **Intro:** "Leaving your children with someone new is a big deal. So here's exactly what I check, the rules I follow on every booking, and what happens if something goes wrong. Wherever I can, I've shown you how to check it yourself."
- **H2 Checks and credentials:** credential cards from config (12.1), plus the "References" component (empty until real).
- **H2 How to check a Victorian WWC card (any sitter's):** "1. Ask for their card number and surname. 2. Go to Service Victoria's WWC status checker. 3. Enter the first 8 characters of the card number and the surname, exactly as on the card. 4. Or scan the QR code on their digital card with the Service Victoria app; a cancelled or suspended card won't scan."
- **H2 My rules on every booking:** the six "never" items (§4.5), then the full list from §4 in groups: Who and how · Supervision · Child-safe behaviour · Your home and family.
- **H2 Meet first, free:** steps from §5.
- **H2 The handover:** "Before the first booking we fill in a private handover together: routines, food, allergies and action plans, medicines, emergency contacts, house rules, and what I'm allowed to do (outings, photos, driving). Everything is off unless you say yes."
- **H2 If something goes wrong:** emergency summary (12.4).
- **H2 Updates while you're out:** the table from §8, in plain sentences.
- **H2 Your family's privacy:** from §9 plus the photo policy.
- **H2 Questions to ask any babysitter:** list from §10.
- **H2 Safety questions:** FAQ (12.5), marked up as `FAQPage` verbatim.

### 12.4 Emergency-plan summary (for `/safety` and the handover pack)
"If anything serious happens, I give first aid and call **000** first, then you, then your emergency contacts. I follow your child's allergy or asthma action plan. For a possible poisoning I call the **Poisons Information Centre (13 11 26)**, and for non-urgent health questions **NURSE-ON-CALL (1300 60 60 24)**. Your children are never left alone: if one child needs hospital, the others come with me or stay with your emergency contact. You get a written note the same day about anything that happened, even a small bump."

### 12.5 Safety FAQ (en-AU, answer-first)
1. **Do you have a Working with Children Check?** *(verified)* "Yes. I hold a current Victorian WWC Clearance (Employee), valid to {Mon YYYY}. You can check it yourself on Service Victoria." *(not verified)* "I'm committed to holding a current Victorian WWC Clearance before I care for any child, and you'll check it yourself at our meet-and-greet."
2. **Do babysitters in Victoria legally need one?** "Victoria lists babysitting 'arranged by a commercial agency' as child-related work that needs a Check. Privately arranged babysitting isn't clearly covered, but a current Check is the most basic safeguard, so ask any sitter for theirs and check it yourself."
3. **How do I check a WWC card?** "Use Service Victoria's status checker with the first 8 characters of the card number and the holder's surname, or scan the QR code on their digital card with the Service Victoria app."
4. **Are you trained in first aid?** *(verified)* "Yes: HLTAID012 Provide First Aid in an Education and Care Setting, completed {Mon YYYY}. It covers CPR for babies and children, asthma and anaphylaxis. I refresh CPR every year." *(not verified)* "I'm committed to completing HLTAID012 before my first booking."
5. **Can we meet before booking? Is it free?** "Yes, and it's free: about 20 minutes by video or in person. You'll meet me, check my WWC card, and we'll go through your routine."
6. **Will anyone else come to our home?** "No. It's me every time. I never bring guests or send a stand-in."
7. **Will you post photos of my children?** "Never. I take photos only if you opt in, send them only to you, and delete them from my phone afterwards."
8. **What happens in an emergency?** (12.4, shortened) "I give first aid and call 000 first, then you. Your children are never left alone, and you get a written note the same day."
9. **My child has allergies or asthma. Can you manage that?** "Yes, with your action plan. I follow the ASCIA or asthma action plan you give me, keep the medicine where we agree, and only give food you've approved."
10. **Do you drive children?** "Not unless we agree it in writing first. If we do, I use your correctly fitted car seats, as Victorian law requires for children under 7."
11. **Can I use a home camera?** "Yes. Please just tell me where it is. I'd rather everything is open."
12. **Are you insured?** *(verified)* "Yes: public liability insurance with {insurer}, {cover}, current to {Mon YYYY}. I'll show you the certificate of currency." *(not verified)* "I'm arranging public liability insurance and will show you the certificate when it's in place."
13. **What if you're sick?** "I won't come if I'm unwell, including for 48 hours after vomiting or diarrhoea, and I'll tell you as early as I can."

---

## 13. Sources

Official (Victoria and Australia)
- WWC: child-related work: https://www.vic.gov.au/child-related-work-defined
- WWC explained (fees 2026–27, validity, police check vs WWC): https://www.vic.gov.au/WWC-Check-explained
- WWC changes from 28 Jul 2026: https://www.vic.gov.au/changes-working-children-check-from-july-2026
- WWC changes in effect, 19 Oct 2026 (WWC Connect): https://www.vic.gov.au/early-childhood-update-28-october-2026/working-children-check-changes-effect
- Mandatory child safety training: https://www.vic.gov.au/mandatory-child-safety-training-working-children-clearance-holders
- Service Victoria, apply: https://service.vic.gov.au/services/working-with-children · status checker: https://service.vic.gov.au/services/working-with-children-check-status-checker/home · digital card: https://service.vic.gov.au/find-services/digital-wallet/working-with-children-check-digital-card
- Validating a WWC card (QR, first 8 characters): https://business.vic.gov.au/news-and-updates/2023/making-it-easy-to-validate-a-working-with-children-check
- NSW comparison: https://ocg.nsw.gov.au/working-children-check/who-needs-check
- Child Safe Standards scope: https://www.vic.gov.au/who-child-safe-standards-apply
- Child safety updates (Rapid Child Safety Review response): https://www.vic.gov.au/early-childhood-update-september-2025/Child-safety-updates
- Personal devices in early childhood services: https://www.vic.gov.au/child-safe-practices-digital-technologies-and-personal-electronic-devices
- Victoria Police NPC fees: https://www.police.vic.gov.au/national-police-check-fees-charges · apply: https://www.police.vic.gov.au/apply-national-police-check · certificates and validity: https://www.police.vic.gov.au/national-police-certificates · report child abuse: https://www.police.vic.gov.au/report-child-abuse
- HLTAID012: https://training.gov.au/Training/Details/HLTAID012
- ABN: https://www.business.gov.au/registrations/register-for-an-australian-business-number-abn · ABN Lookup: https://abr.business.gov.au/ · ASIC business names: https://asic.gov.au/for-business/registering-a-business-name/
- Pregnancy, Birth and Baby, choosing a babysitter (Mar 2024): https://www.pregnancybirthbaby.org.au/choosing-a-babysitter
- Raising Children Network, babysitters: https://raisingchildren.net.au/grown-ups/work-child-care/nannies-and-babysitters/babysitters
- NURSE-ON-CALL: https://www.health.vic.gov.au/primary-care/nurse-on-call · Poisons Information Centre: https://www.betterhealth.vic.gov.au/health/serviceprofiles/victorian-poisons-information-centre-service · Child Protection: https://www.betterhealth.vic.gov.au/health/servicesandsupport/child-protection-service
- Car restraints: https://www.betterhealth.vic.gov.au/health/healthyliving/child-safety-in-the-car · https://transport.vic.gov.au/road-rules-and-safety/child-car-seats-and-restraints/child-car-seat-and-restraint-road-rules
- eSafety, children's privacy: https://www.esafety.gov.au/parents/issues-and-advice/privacy-child

Safety organisations
- Red Nose safe sleep: https://rednose.org.au/article/red-nose-six-safe-sleep-recommendations
- Royal Life Saving Keep Watch: https://www.royallifesaving.com.au/about/news-and-updates/news/2025/nov/keep-watch-warning-be-prepared-and-always-supervise-children-around-water · https://www.royallifesaving.com.au/about/campaigns-and-programs/keep-watch/keep-watch-actions
- ASCIA anaphylaxis action plan: https://www.allergy.org.au/hp/anaphylaxis/ascia-action-plan-for-anaphylaxis · Asthma first aid: https://www.nationalasthma.org.au/asthma-first-aid

Research and news
- USC parent study via The Sector (19 Aug 2026): https://thesector.com.au/article/what-parents-want-childcare-safety-information
- Minderoo research via Women's Agenda (3 Sep 2025): https://womensagenda.com.au/latest/how-many-parents-really-have-the-option-of-pulling-out-of-early-learning/
- The New Daily (18 Jul 2025): https://www.thenewdaily.com.au/news/crime-news/2025/07/18/childcare-parents-crime
- Care.com 2017 survey (US): https://www.care.com/c/hiring-a-babysitter-challenging-survey
- American Red Cross 2012 poll (US): https://www.prnewswire.com/news-releases/survey-shows-parents-struggling-to-find-trusted-babysitters-and-would-pay-more-for-well-trained-teens-150746205.html

Providers and market (prices indicative, checked Dec 2026)
- CBD College HLTAID012 Melbourne: https://www.cbdcollege.edu.au/courses/childcare-first-aid/melbourne · Red Cross HLTAID012: https://firstaid.redcross.org.au/provide-first-aid-in-an-education-and-care-setting-one-day/
- Public liability general cost guides: https://sprintlaw.com.au/articles/public-liability-insurance-costs-what-you-can-expect/ · https://www.bizcover.com.au/blog/sole-traders-guide-public-liability-insurance/ · Care for Kids (2011): https://www.careforkids.com.au/childcarenews/2011/december/insurance.html · Sittr platform cover: https://sittr.com/insurance
- Agencies: https://www.littlelovelies.com.au/ · https://www.flourishbabysitting.com.au/ (note: in Dec 2026 its homepage said "Family-facing access is currently disabled while we complete staged safety and reliability testing")

---

## 14. Open questions (only Melody can answer)

1. Her **legal full name**, and whether she's 18 or over (both appear on the WWC card, the ABN and Google verification).
2. Does she **already hold** a Victorian WWC Clearance? If so: Employee or Volunteer, card number, expiry. If Volunteer, she needs to change it to Employee ($139.20) for paid work.
3. Is she comfortable **publishing her WWC card number and surname** on `/safety`? That's the most verifiable option. The alternative is showing it at the meet-and-greet only.
4. First aid: which course (HLTAID012 or another), which provider, and when? When was her last CPR?
5. Will she get a **National Police Check** ($91.50) and **public liability insurance** (needs quotes)? When?
6. ABN status. Will she register "Melody's Babysitting" as a business name with ASIC?
7. Does she agree to **every policy in §4** as written? In particular: no driving by default; the photo opt-in, send-then-delete rule; the 48-hour sick rule; no guests; the medicines-in-writing rule.
8. **Swimming:** is she a confident swimmer, and will she supervise pool, beach or hotel-pool swimming at all? With what limits (ages, ratio)?
9. Does she **drive**, with a full licence? Would she ever drive children? (Default: no.)
10. Experience with **babies under 12 months**, with adrenaline autoinjectors and asthma puffers, and with children with additional needs: what can she truthfully say?
11. **Meet-and-greet:** confirm free, about 20 minutes, video or in person. Where will she do in-person ones (family home, park, café), and how far will she travel?
12. Who are her **2–3 references** (non-family, have seen her with children)? Will they agree to be named and contacted?
13. Has she **genuinely babysat** for any non-family households before (possible early reviewers)? Has she done **pet-sitting or house-sitting** (these must stay separate)?
14. Business **phone number** (her own mobile, or a second number?) and **email** (new Gmail now, domain email later?).
15. **Update style:** happy with the default update cadence in §8? Will she send opt-in photos at all?
16. **Data retention:** OK to delete handover forms 12 months after the last booking, or sooner on request?
17. **Hours** she actually works and answers enquiries (for Google Business Profile), and her **service-area suburbs** (up to 20).
18. Is she willing to use and display a real **photo of herself** (needed for "who's coming to my door" trust)?
