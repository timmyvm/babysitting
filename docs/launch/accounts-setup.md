# Accounts setup: a checklist for Melody to do herself

Written 1 December 2026 by the trust & safety agent. Read it with `docs/research/trust.md` (credentials and policies) and `docs/launch/reputation-playbook.md` (getting honest reviews).

> **Why Melody has to do these herself**
> - Every account below ties to **her identity and her phone**. Google verifies the person who runs the business, and Gmail's programme policies say you may not create accounts "by automated means" ([Gmail programme policies](https://google.co.uk/intl/en_uk/gmail/about/policy)). Nobody (no developer, agency or AI agent) should create or verify these accounts for her.
> - **Never share passwords.** When a developer needs access, add them as a **manager** (Google Business Profile, Facebook Page) and remove them when the job is done.
> - Turn on **2-step verification** everywhere. Keep logins in a password manager (Bitwarden, 1Password, or Apple/Google Passwords) and store the recovery codes offline.

**Rough order and time:** 1 Gmail (15 min) → 2 ABN + business name (30 min) → 3 Google Business Profile (45 min, then up to 5 business days for verification) → 4 Bing and Apple (20 min) → 5 Instagram and Facebook (45 min) → 6 Trustpilot, *once the website domain is live* (20 min) → 7 directories (an hour or two, spread out).

---

## What to have ready before you start

- [ ] Your own mobile number. A separate business number (second SIM or eSIM) is optional; it's nice for privacy but not required.
- [ ] Photo ID.
- [ ] The website address, once the developer confirms the domain.
- [ ] **Business facts kept identical everywhere** (search engines and AI answers trust consistency):
  - Name: **Melody's Babysitting** (exactly; no extra keywords)
  - Phone: one number, written the same way each time (e.g. 04xx xxx xxx)
  - Website: `https://{domain}`
  - One-sentence description (below)
  - Service areas: the same suburb list as `src/site.config.ts` (up to 20)
  - Hours you actually work
- [ ] **Real photos only:** a clear, friendly photo of you, plus your logo and brand illustration from `brand/`. **No photos of other people's children, ever. No AI-generated photos of you or of children.**
- [ ] Credentials you actually hold, with numbers and expiry dates. These go into the site config. Don't claim anything you don't yet hold.

**One-sentence description (use everywhere):**
> Melody's Babysitting: independent babysitting in Melbourne for date nights, after-school care, school holidays and visiting families, plus daytime help for grandparents while parents travel. You meet Melody free before your first booking, and it's the same familiar face every time.

---

## 1. A dedicated free Gmail (Google Account)

1. On your phone or computer, go to **accounts.google.com/signup**. If asked what the account is for, choose **"For work or my business"**, which makes Business Profile setup easier ([Create a Google Account](https://support.google.com/mail/answer/56256)).
2. Use your real first and last name. Pick an address like `melodysbabysitting@gmail.com` (or the closest available). Avoid numbers that look random.
3. Add **your** mobile as the recovery phone and a personal email as the recovery email.
4. Turn on **2-step verification** (Google Account → Security), and add a passkey if your phone offers it.
5. Use this account for: Google Business Profile, YouTube (if ever), Search Console access (the developer will ask to be added), and business email.
6. **Later, optional:** an email on your own domain (e.g. `hello@{domain}`). It looks more professional and makes Trustpilot setup one step shorter. The developer can set up forwarding, or you can buy Google Workspace. It's not needed to launch.

---

## 2. ABN and business name (do before Google verification)

1. Apply for an **ABN for free** through the Australian Business Register or the Business Registration Service ([business.gov.au](https://www.business.gov.au/registrations/register-for-an-australian-business-number-abn)). Ignore websites that charge to "get your ABN"; they just lodge the same free form.
2. Because you'll trade as "Melody's Babysitting" rather than under your own full name, **register the business name with ASIC** ([ASIC](https://asic.gov.au/for-business/registering-a-business-name/)). From 1 July 2026, secondary sources quote **$47 for 1 year or $108 for 3 years**. Check the current fee on ASIC before paying. You can do the ABN and business name together.
3. Keep the PDF confirmation. It's useful evidence for Google verification. Your ABN then appears on [ABN Lookup](https://abr.business.gov.au/), where parents can check it.
4. Give the developer the ABN for the site footer and set the `abn` credential to verified.

---

## 3. Google Business Profile (the most important listing)

Official help: [Add your business](https://support.google.com/business/answer/2911778), [Service-area businesses](https://support.google.com/business/answer/9157481), [Verify your business](https://support.google.com/business/answer/7107242), [Verify with a video recording](https://support.google.com/business/answer/14271705).

### 3.1 Create it
1. Signed in to your new Gmail, go to **business.google.com/add**. It's free.
2. **Business name:** `Melody's Babysitting`, exactly. No suburbs or keywords in the name.
3. **Category:** type "Babysitter" and pick it if offered. If it isn't, choose the closest **true** category, never "Child care agency" or "Day care centre". You can add "Nanny" as a secondary category only if you genuinely offer nanny-style regular care.
4. **"Do you want to add a location customers can visit?" → No.** You go to families; they don't come to you. **Your home address stays hidden.** Google says that if you don't serve customers at your address, you remove it from the profile ([Google](https://support.google.com/business/answer/9157481)).
5. **Service areas:** add up to **20** suburbs or postcodes from the config list. You can't set a radius. Keep the whole area within about 2 hours' drive of your base, and don't add the whole state.
6. **Phone and website:** use your business phone and `https://{domain}/?utm_source=gbp&utm_medium=organic`.
7. Finish the prompts. Choose **Get verified** when you're ready (see 3.2).

### 3.2 Verify it
- Google decides which methods you're offered: phone/SMS, email, **video recording**, live video call or postcard ([Google](https://support.google.com/business/answer/7107242)). Service-area businesses are often offered **video**.
- **Video recording checklist** ([Google](https://support.google.com/business/answer/14271705)):
  - [ ] **One continuous, unedited take**, at least 30 seconds, recorded and uploaded from your phone in the Business Profile app or screen.
  - [ ] **Where you are:** start outside and show your street sign and nearby landmarks. For a home-based business, neighbourhood signs and landmarks are fine. Your address stays private on the profile.
  - [ ] **That the business is real:** your babysitting bag, first-aid kit, printed handover pack or business cards with your logo, and your activity box.
  - [ ] **That you run it:** your ASIC business name confirmation or an invoice in the business name (cover any ID or tax numbers), or log in to the business email or Business Profile on screen.
  - [ ] **Avoid:** other people's faces (especially children), bank details, tax and ID numbers. **Don't** put up temporary signs to look like a shopfront; Google warns against it.
- Reviews of verification take **up to 5 business days**. If a video is rejected, Google says why. Re-record to fix that specific gap.
- **While waiting, don't change the name, category or address.** That can reset verification.

### 3.3 Complete the profile (after verification)
- **Description:** use the one-sentence description plus two lines about holiday and travel help. No claims you can't prove: say "WWC Check" only once it's verified, and no "best" or "#1".
- **Hours:** only the hours you really work. Add **special hours** for public holidays.
- **Services:** add each service with the price from the site config (e.g. Date night babysitting $40/hr; Hotel and holiday-let babysitting $45/hr, 4-hr minimum; School-holiday day; While-you're-away packages; Free meet-and-greet). Keep these in sync when prices change.
- **Booking link:** `https://{domain}/book?utm_source=gbp&utm_medium=organic&utm_campaign=booking`
- **Photos:** logo, cover image (brand illustration), 2–3 real photos of you, your kit (first-aid kit, activity box, handover pack). **No children, no AI images, no stock photos pretending to be you.**
- **Review link:** on your profile, choose **Ask for reviews** (or "Get more reviews") and copy the short link. The site and the playbook scripts use it ([Google](https://support.google.com/business/answer/3474122)).
- **Add the developer as a Manager** (not Owner) if they need access.

---

## 4. Bing Places and Apple Business Connect (20 minutes)

- **Bing Places for Business** (bingplaces.com): choose "import from Google Business Profile" once Google is verified. Check the hidden address carries over as hidden.
- **Apple Business Connect** (businessconnect.apple.com): sign in with an Apple ID, add the business with the same name, phone, website and description, and hide the address. This puts you on Apple Maps, which many parents use.

---

## 5. Instagram and a Facebook Page

Instagram help: [Professional accounts](https://help.instagram.com/138925576505882/) · [Set up a professional account](https://help.instagram.com/502981923235522) · [Connect to a Facebook Page](https://www.facebook.com/business/help/898752960195806)

1. **Facebook Page:** from your personal Facebook profile (Meta requires one to own a Page), choose **Pages → Create new Page**. Name: `Melody's Babysitting`. Pick the closest true childcare category, add the same description, phone and website, and set your service area without a street address.
2. **Instagram:** create `@melodysbabysitting` (or the closest available). Then **Settings → Account type and tools → Switch to professional account → Business**. **Business accounts are public and can't be made private**, so post accordingly.
3. **Connect Instagram to the Facebook Page** during setup or later from Edit profile. Anyone with access to one can then manage both.
4. **Bio:** "Independent babysitter, Melbourne · Date nights, after-school, school holidays, hotels · Meet me free first · Same face every time". Link: `https://{domain}/?utm_source=instagram`.

**Posting rules (non-negotiable):**
- **No children in any photo or video.** Not client children, not friends' children, not "from behind". Post hands, craft results (with permission, no names), your kit, parks without people, illustrations, and you.
- **Location tags off.** Never post from a family's home, street or hotel while you're there; post later, generically.
- No client details, no "guess where I am tonight".
- No AI-generated images of you or of children.
- **Good content:** "what's in my babysitting bag", rainy-day activity ideas, school-holiday plans, water-safety and safe-sleep reminders (link to Red Nose and Royal Life Saving), how the meet-and-greet works, your credentials (once verified) with "check it yourself" links, and honest Founding Families posts with their end date.

**Local Facebook parent groups:** follow each group's rules (many allow business posts only in a weekly thread). **Never** ask friends to post "Can anyone recommend a babysitter?" and then tag you. That's astroturfing, and it is misleading.

---

## 6. Trustpilot Business (free), after the domain is live

**Priority: lower than Google.** In our search we found almost no Melbourne babysitters with active Trustpilot profiles, and parents mostly check Google. Set it up when the site is live, if you want a second review source. Google comes first.

1. Go to **business.trustpilot.com** → **Create free account**. It's free with no card ([Trustpilot plans](https://business.trustpilot.com/pricing)). Enter the website domain, your name and an email.
2. **Verify the domain** ([Trustpilot help](https://support.trustpilot.com/hc/en-us/articles/360019072354-Verify-your-domain)). Any one of:
   - an email address on your domain (e.g. `hello@{domain}`), which makes verification automatic;
   - an **HTML file** or **meta tag** the developer adds to the site;
   - a **DNS TXT record** at the domain registrar.
   Using a Gmail address means doing one of the last three. Trustpilot says it **never** asks you to verify through email links or outside requests, so treat unexpected "verify your domain" emails as phishing.
3. **Inviting reviews:** the free plan includes **50 invitations a month** (Trustpilot's own figure). Use Trustpilot's **own invitation tool** (Get reviews → Invitations) to invite **every** family after their first booking, the same way each time. Don't pick and choose ([Trustpilot guidelines](https://corporate.trustpilot.com/legal/for-businesses/guidelines-for-businesses)).
4. **Reply to every review** from the Trustpilot business dashboard (scripts are in the playbook).
5. Don't add a Trustpilot widget to the website until there are real reviews. Never copy Trustpilot reviews onto the site as if they were Google reviews.

---

## 7. Directory listings worth doing

Do these after Google is verified, with the same name, phone, website and description. Check each one still accepts individual sitters before you spend time on it.

| Listing | Why | Notes |
|---|---|---|
| **Kiddo, Find A Babysitter, Babysits, Juggle Street** (carer profiles) | Parents search these apps, and they add ID/WWC badges and on-platform reviews | **Read each platform's terms on taking bookings off-platform before linking to your site.** Platform reviews stay on the platform; never copy them as website testimonials without the platform's and reviewer's permission. Platform insurance covers platform bookings only. |
| **Yellow, True Local, Hotfrog** | Basic citation consistency for Google and AI answers | Free basic listings; decline paid upsells |
| **Word of Mouth** (wordofmouth.com.au) | Australian review directory | Real customers only |
| **Melbourne Playgrounds, "Babysitters & Nannies"** | Melbourne parent audience | Already ranks for agency names (see `seo-geo.md` §8.3) |
| **Care for Kids** | Major Australian childcare directory | Check the rules for individual sitters |
| **School, kinder and community newsletters, library and community noticeboards** | Local demand | A simple flyer with a QR code to `/book` |
| **Hotel and serviced-apartment concierges (CBD, Southbank, Docklands)** | Visiting families | **Only after WWC, first aid and public liability insurance are verified.** Bring the certificate of currency. |

---

## 8. Do NOT do (and why)

These break platform rules and can break Australian law. The consequences: reviews removed, profiles restricted or flagged, a public warning on your Trustpilot page, and ACCC action. For a childcare business, the trust damage is worse than any of those.

| Don't | Why | Source |
|---|---|---|
| **Ask family members (or partners, housemates, close friends) to review you**, even if they have seen you with kids | Google bans content "based on a conflict of interest", including family ties. Trustpilot bans reviews from anyone with a "special relationship", including "immediate family". The ACCC says posting fake or misleading reviews is against the law "even as a favour to friends or family", and undisclosed personal connections are a problem. | [Google Maps content policy](https://support.google.com/contributionpolicy/answer/7400114) · [Trustpilot guidelines](https://corporate.trustpilot.com/legal/for-businesses/guidelines-for-businesses) · [ACCC: online reviews must be genuine](https://www.accc.gov.au/business/selling-products-and-services/small-business-toolkit/misleading-conduct-and-advertising/online-reviews-must-be-genuine) |
| **Post pet-sitting, house-sitting, tutoring or cleaning feedback as babysitting reviews**, or let those clients review the babysitting business as if they'd had babysitting | A review must reflect a genuine experience of *this* service. Presenting other feedback as babysitting testimonials misleads parents about the very thing they're buying. The ACL bans false or misleading testimonials (s 29(1)(e)–(f)) and misleading conduct (s 18). | ACCC (above) · [Trustpilot: "genuine experience"](https://corporate.trustpilot.com/legal/for-businesses/guidelines-for-businesses) |
| **Buy reviews, swap reviews with other businesses, or use review "services"** | Google bans "reviews or ratings that have been paid for, directly or in kind". Trustpilot: "Fake reviews undermine trust and are illegal." | Google · Trustpilot (above) |
| **Review-gate:** only ask families you know were happy, or send a "how did we do?" survey first and only send 4–5-star people to Google | Google bans merchants who "selectively solicit positive reviews from customers". Trustpilot bans being "selective with invitations" and inviting "only those people who you know have had a positive experience". | Google · Trustpilot (above) |
| **Offer anything for a review:** a discount, free hour, raffle entry or gift, even "for an honest review" | Google bans offering "payment, discounts, free goods and/or services" for reviews. Trustpilot: "We don't allow incentivized reviews." The ACCC expects any incentivised review to be clearly disclosed. Founding Families and referral credits are **never** tied to a review (see `pricing.md` §4). | Google · Trustpilot · ACCC (above) |
| **Tell people what to write**, suggest keywords ("mention hotel babysitting Melbourne!"), or write it for them | Google: merchants may not ask for specific review content. Ghost-written reviews aren't the reviewer's genuine opinion. | Google (above) |
| **Pressure people:** ask at the door, hand them your phone, or keep reminding them | Google: merchants "should not require or pressure users to leave ratings". One reminder at most (see the playbook). | Google (above) |
| **Offer a refund or favour in exchange for removing or changing a negative review** | Google bans incentives for "revisions, or removals of negative reviews". The ACCC flags preventing or removing negative reviews. | Google · ACCC |
| **Create a second Google profile, use a fake or virtual-office address, or stuff keywords into the name** | Against Google's Business Profile guidelines; risks suspension. | [Service-area guidance](https://support.google.com/business/answer/9157481) |
| **Post AI-generated "photos" of yourself or children, or stock photos posing as clients** | Misleading (BRIEF rule 4), and a privacy risk for children. | BRIEF |
| **Add star-rating or `Review` markup to the website about your own business** | Google treats self-serving reviews on your own business as ineligible (see `seo-geo.md` §6, structured data). | — |

**If a relative posts a review anyway:** thank them privately and ask them to remove it. If they won't, you can flag it in Business Profile as a conflict of interest. Don't leave it up and hope.

---

## 9. Booking notifications: make sure every request reaches you (15 minutes)

The website saves each request to Supabase **and** emails you, so you never have to remember to check a dashboard. Either one on its own is enough for requests to arrive; both is best.

**Option A: Resend (recommended, free tier is plenty)**
1. Sign up at [resend.com](https://resend.com) with your business Gmail. Turn on 2-step verification.
2. API Keys → Create API key (sending access only). Your developer adds it in Vercel as `RESEND_API_KEY`, plus `NOTIFY_EMAIL` = the inbox you want requests in. Never paste the key into chat or email.
3. Once the domain is live: Resend → Domains → add it and copy the DNS records into your domain settings. Then set `NOTIFY_FROM`, e.g. `Melody's Babysitting <bookings@yourdomain.com.au>`. This lets the site send each parent a short "I've got your request" acknowledgement. Without it, only you get emailed.
4. Send yourself a test request from the live site. The email subject reads like `[Booking · FOUNDING] Date night Sat 19 Dec 7pm, 4h, 2 kids (4y, 6y), Brunswick, est $160`, and it has one-tap "Yes, I'm free" and "Sorry, I'm booked" replies.

**Option B (no code): a Supabase Database Webhook**
If you'd rather not use Resend, Supabase can notify you itself: Supabase dashboard → Database → Webhooks → Create a webhook on `booking_requests`, event **Insert**, sending to an email or automation service you already use (for example a Zapier or Make "catch hook" that emails you). Keep the payload private: it contains families' contact details.

**Where to see every request:** Supabase → Table Editor → `booking_requests_inbox` (newest first; created by `supabase/migrations/0002_gift_voucher_whatsapp.sql`). Set `outcome` on the main `booking_requests` table as you go (`contacted`, `booked`, `declined`).
