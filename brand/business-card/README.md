# Business card

Melody's business card, designed to match the website: the same eucalyptus teal, the music-note mark, Apple-style type and spacing. Australian standard size, ready to print.

![Front and back](preview/mockup.png)

| File | What it's for |
| --- | --- |
| `business-card.pdf` | **The print file.** 2 pages (page 1 front, page 2 back), 96 × 61 mm with 3 mm bleed and an exact 90 × 55 mm trim box. All text is converted to outlines, so no fonts are needed. |
| `business-card-front.pdf`, `business-card-back.pdf` | The same pages as one file per side, for printers that ask for separate uploads. |
| `front.svg`, `back.svg` | Vector artwork (96 × 61 mm) for a designer or for the website. |
| `preview/front.png`, `preview/back.png` | What the finished, trimmed card looks like. |
| `preview/front-proof.png`, `preview/back-proof.png` | The full artboard with the bleed (shaded), trim line (magenta) and safe zone (blue dashes). Placeholders are boxed in amber. |
| `preview/mockup.png` | Both sides together, for sharing. |
| `card.json` | **The words on the card.** Edit this, then rebuild. |
| `generate.mjs` | Builds everything above from `card.json`. |

## 1. Fill in your details

Open `card.json` and replace the placeholders. Anything with `XX`, `your-domain` or `example.com` in it counts as a placeholder.

| Field | What to put | Notes |
| --- | --- | --- |
| `phone` | Your mobile, e.g. `0412 345 678` | Placeholder now. Consider a separate business number rather than your personal one. |
| `email` | e.g. `hello@melodysbabysitting.com.au` | Placeholder now. Long addresses are fine; the layout makes room. |
| `url` | The website as printed, without `https://` | Currently `melodysbabysitting.com.au`, the working domain from `src/site.config.ts`. **Register it and make sure it's live before you print.** |
| `qrUrl` | Where the QR code goes | The booking page, tagged `utm_source=card&utm_medium=print` so the site's booking form records that the family found you through your card. Change the domain here too if it changes. |
| `instagram` | Optional, e.g. `@melodysbabysitting` | Leave out or `""` to hide. Shows beside the website. |
| `name`, `role` | `Melody`, `Your Melbourne babysitter` | First name only is fine. |
| `tagline`, `location`, `brand` | Front of the card | Match the website (`brand` in `src/site.config.ts`). |
| `lines`, `price` | Services and price | Keep them in step with `src/data/pricing.ts` and the services on the site. |
| `offer` | Founding Families one-liner | See "The offer" below. Set `"enabled": false` to leave it off. |
| `trustLine` | Optional credentials line | **Only** once you actually hold them, e.g. `WWC Check 01234567A-01 · First aid & CPR (HLTAID012)`. Never list something you're still arranging (BRIEF.md rule 2, and Australian Consumer Law). |

### The offer

The back carries the Founding Families offer from `src/data/pricing.ts`: first hour free for the first 10 families who book by 31 March 2027, with the full terms on the website's pricing page. Because it has an end date:

- The end date is printed on the card, so a card found in a drawer later isn't misleading.
- The generator drops the offer by itself once `expires` has passed. Rebuild before you reprint.
- Order a small run while the offer is on, and only as many as you'll hand out before 31 March 2027.
- If the offer changes on the website, change `card.json` to match. The card and the site must always agree.

## 2. Build it

You need [Node.js](https://nodejs.org) (the LTS version). In a terminal, in this folder:

```sh
npm install
npx playwright install chromium   # first time only, if Playwright asks for a browser
npm run build                     # writes the PDF, SVGs and previews
npm run check                     # the same, but fails until it's ready to print
```

`npm run check` stops you if any placeholder is left, if any line is too long for its space, or if the QR code doesn't scan back to `qrUrl` in a test render. It also confirms the PDF is exactly 96 × 61 mm.

Look at `preview/back-proof.png` after every change: nothing important should cross the blue dashed line.

## 3. Print specs

| | |
| --- | --- |
| Finished size | 90 × 55 mm (Australian standard) |
| Bleed | 3 mm each side, so the artwork is 96 × 61 mm. The teal front runs to the edge and needs it. |
| Safe zone | 5 mm inside the trim. All text and the QR code sit inside it. |
| Sides | Double-sided, full colour both sides. Page 1 front, page 2 back. |
| Paper | **350–400 gsm, matte or uncoated.** Matte looks calm and you can write on it (a booking time, a note for a parent). Avoid gloss: it fingerprints and pens smear on it. |
| Finish | No lamination, or matte lamination at most. Square corners match the design; rounded corners are fine if you like them. |
| Colour | The file is RGB, matching the website. Online printers such as Vistaprint and Officeworks usually convert to CMYK for you. If a printer asks for CMYK, let them convert with their own profile, or have a designer convert it, and ask for a printed proof. |
| QR code | Version 5, 18 mm square (17 mm if a trust line and the offer are both on), about 0.5 mm per module, dark teal on white with clear paper around it. It scans from roughly 15–25 cm with a phone camera. |

**About the teal.** `#0a7468` is the website's accent. CMYK printing, especially on uncoated stock, makes teal print a little darker and duller than on screen. That's normal and still looks good; it's why a proof or a small first run is worth it. Brand colours for reference:

| Use | Hex |
| --- | --- |
| Accent teal (site `--accent`) | `#0a7468` |
| Front gradient (site share image) | `#0a5c53` → `#0a7468` → `#128a7c` |
| Deep teal (QR code, site `--accent-strong`) | `#075e54` |
| Text (site `--label`) | `#1d1d1f` |
| Offer panel (10 % teal) | `#e7f1f0` |

## 4. Where to print in Australia

Any of these take a PDF with 3 mm bleed. Upload `business-card.pdf` (or the front and back files if they want one per side), then check their on-screen preview: the trim line should sit just outside the white margin on the back.

- **Officeworks Print & Copy.** Order online and collect from a Melbourne store. Turnaround is usually quick, which makes it good for a first run; check the pickup date at checkout. Pick their heaviest matte or uncoated card.
- **Vistaprint Australia** (vistaprint.com.au). Upload your own design, choose double-sided and a premium matte or uncoated paper. It's delivered rather than collected, so check the delivery date at checkout. They often run discounts.
- **MOO** (moo.com, ships to Australia). Pricier, with very good thick and uncoated papers if you want something special later.
- **A local Melbourne print shop** (for example a Snap Print & Design store). Handy if you want to feel paper samples and get a printed proof before the full run.

Prices and paper options change, so compare on the day. Before you pay, confirm: 90 × 55 mm, double-sided, 350 gsm or heavier, matte or uncoated, file supplied with 3 mm bleed.

### How many?

- **First order: 100 to 250.** Enough for school gates, kinder and childcare noticeboards, local cafés, your neighbours, hotel concierges and every family you meet. It also keeps the run small while the Founding Families offer (ending 31 March 2027) is on the card.
- **Reprint: 250 to 500** once the offer has ended and you know what works. Rebuild first so the card drops the expired offer and picks up any new details.
- If you're unsure, order the smallest run once, scan the QR code on a real card, and check the colour before ordering more.

## Before you print: checklist

- [ ] Phone and email filled in (`npm run check` passes).
- [ ] The domain is registered, the site is live, and `/book` loads.
- [ ] You've scanned the QR code on a printed proof or a phone screen and it opened the booking page.
- [ ] `price`, `lines` and the offer match the website today.
- [ ] `trustLine` is empty, or lists only checks you actually hold, with the right numbers.
- [ ] No photos have been added. If you add one later it must be a real photo of you, never a stock or AI-generated image (BRIEF.md rule 4).

## Design notes

- **Front:** the site's share-image gradient, the app-icon mark top left, "Melbourne · Victoria" in small tracked capitals top right, and the name and tagline set large at the bottom left. Plenty of empty teal, so it reads as calm and confident from across a table.
- **Back:** white paper for easy reading and writing. It follows the hierarchy a parent needs: who (Melody), what (services), how much ($40/hr), the launch thank-you, then how to reach you. The QR code sits top right with "Scan to book" sharing a baseline with the price.
- **Type:** Inter, the closest openly licensed match to Apple's SF Pro (SF Pro's licence doesn't allow print marketing). Shaped with HarfBuzz for proper kerning, with the website's tight tracking on large text. Most text is 7–7.6 pt; contact details are 7.2 pt (the build shrinks them slightly, never below 6.3 pt, if long details need the room). The smallest text is the 6 pt tracked capitals on the front and the 6.2 pt offer terms.
- **Print safety:** no transparency, no hairlines thinner than 0.5 pt, text outlined, a PDF with exact Media, Bleed and Trim boxes, and the QR code checked automatically on every build.
