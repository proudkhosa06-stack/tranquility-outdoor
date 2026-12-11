# Owner content checklist — Tranquility Outdoor Restaurant & Catering

Everything the owner can change lives in **one file**:
[`src/lib/owner-content.ts`](src/lib/owner-content.ts). Edit, then rebuild.

## Already live in the preview (from the business's Google Maps listing and its own menu card)
- **Name, address, phone:** Tranquility outdoor restaurant and catering, Rixile Street, Malamulele Section B, 0982, Limpopo; 081 759 1045. Map pin uses the Google coordinates (-22.9970437, 30.7017527).
- **Rating:** 4.6 ★ from 34 Google reviews (Google Maps, 11 Dec 2026).
- **Opening hours (Google Maps):** Mon, Wed–Sat 09:30–19:00; Tue 09:00–19:00; Sunday closed. They drive the live open/closed badge (Africa/Johannesburg time), the table-request form and the Google structured data.
- **Menu and prices:** every item on the printed menu card — ribs & wings, pizzas, African cuisine, sides & starch.
- **Typical spend:** R50–R100 per person, from Google Maps guest reviews (shown as "typical spend", not a menu price).
- **Photos and logo:** real photos from the Google Maps listing in `public/images/`, and the restaurant's own circular logo.
- **Facilities:** outdoor seating, takeaway, wheelchair-accessible entrance, parking and toilet.

## Still needed from the owner
- [ ] **Confirm current menu prices** — the menu card photo may be out of date. Drinks are not on the card, so none are listed.
- [ ] **Is 081 759 1045 active on WhatsApp?** The Call button and the "Request / Send on WhatsApp" links all use this number. If WhatsApp should go to a different number, change `phoneWa` in `BUSINESS`.
- [ ] **Email address and social links** (Facebook, Instagram, TikTok), if any — none were found publicly. Fill `email`, `facebook`, `instagram`, `tiktok` in `BUSINESS`.
- [ ] **Custom domain:** update `BUSINESS.publicUrl` **and** `url` in `src/lib/og/site.json`, then `npm run build` (regenerates `robots.txt` and `sitemap.xml`). The current value `https://tranquilityoutdoor.grok.me` is a placeholder — set it to the real preview/domain. The `grok.me` host adds an `x-robots-tag: noindex` header that disappears on the owner's own domain.
- [ ] **Catering packages and prices:** none are published. Add them (and any guest limits, lead times or areas served) only once the owner confirms them.
- [ ] **Delivery:** some guests mention delivery in reviews, but the listing is not consistent — confirm whether delivery is offered and where.
- [ ] **Public-holiday hours:** Google notes that the Day of Reconciliation (16 Dec) may change hours. Confirm holiday trading and update `HOURS_NOTE` if needed.
- [ ] **Owner-approved guest reviews:** add word-for-word quotes (with permission) to `ownerReviews`. Until then the site shows only the verified Google rating and links to the Google reviews.
- [ ] **Better photos (optional):** originals of the photos in `public/images/`.

> Notes: the evening garden photo is cropped to remove the printed name and phone number on a hired marquee (another organisation's). The evening-gathering photo shows guests — confirm the owner is happy with it, or swap it. The photos on Google Maps are the owner's / guests' own uploads.
