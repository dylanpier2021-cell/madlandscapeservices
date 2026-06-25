# Pre-launch checklist — M.A.D Landscape Services

Everything below is what I need from you (or quick swaps) before this site goes live.

## 1. Domain (required)
- [ ] Confirm the final domain. The whole site currently uses the placeholder
      `https://www.madlandscapeservices.com`. If the real domain differs, find/replace that string
      across all files (it appears in canonicals, Open Graph, JSON-LD, sitemap.xml, robots.txt).
- [ ] Point DNS at your host (Netlify / Vercel / cPanel) and enable HTTPS.

## 2. Contact form endpoint (required for leads)
- [ ] Create a free Formspree form (or similar) and replace `FORM_ENDPOINT` in the form `action`
      at `contact/index.html` (search for `formspree.io/f/FORM_ENDPOINT`). Until this is set, the
      form validates and shows a success message but does not deliver email.
- [ ] Send a test submission and confirm it arrives at `valadezgustavo25@gmail.com`.

## 3. Real photos (recommended)
Replace the labeled placeholder SVGs in `/assets/img/` with the company's own photos from your
Facebook and Instagram. Keep the same filename (or update the `src` extension). Suggested shots:
- [ ] `hero-home` — strong wide shot of a finished lawn or crew at work (used as the homepage hero)
- [ ] `service-lawn-care`, `service-landscape-design`, `service-stump-grinding`,
      `service-tree-removal`, `service-yard-cleanup`, `service-snow-removal` — one per service
- [ ] `gallery-1` through `gallery-6` — recent project photos (Home + Services hub gallery)
- [ ] `location-urbana` … `location-philo` — any local job photos (one per town, can reuse)
- [ ] `blog-*` — featured images for each post
- [ ] `about-team`, `about-truck`, `why-quality` — about/value sections
- [ ] Keep alt text accurate after swapping (it is already keyword-aware).

## 4. Brand icons / social preview (recommended)
- [ ] `assets/img/og-default.jpg` — a 1200x630 JPG/PNG for link previews (Facebook, texts, etc.).
      A placeholder SVG exists but social platforms prefer JPG/PNG. Until added, link previews show no image.
- [ ] `assets/img/apple-touch-icon.png` — 180x180 PNG for iOS home-screen icon.
- [ ] `assets/img/icon-192.png` and `icon-512.png` — referenced by `site.webmanifest` (optional PWA polish).
- [ ] A real SVG favicon is already in place (`assets/img/favicon.svg`); replace if you have a logo.

## 5. Verify business details (required)
- [ ] Business hours — I used Mon to Fri 7am to 6pm, Sat 8am to 2pm, Sun closed. Confirm or correct
      (appears in the footer of every page, the contact page, and the LocalBusiness JSON-LD on Home).
- [ ] Phone `(217) 550-4328` and email `valadezgustavo25@gmail.com` — confirm correct everywhere.
- [ ] Reviews: the homepage shows sample testimonials and the LocalBusiness schema lists
      `ratingValue 4.8` with a placeholder `ratingCount 37`. Replace the testimonials with real,
      named, verifiable reviews (Angi/Google) and set the true review count, or remove the count.
      Do not publish unverifiable review counts.

## 6. Post-deploy SEO (do once live)
- [ ] Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] Create / claim the Google Business Profile for Urbana, IL and match the NAP exactly
      (Name, Address, Phone) to the site.
- [ ] Run the live URLs through the Google Rich Results Test to confirm LocalBusiness, Service,
      FAQ, Article, and Breadcrumb structured data are detected.
- [ ] Quick Lighthouse pass (should score high already: static, lazy images, single CSS/JS).

## Notes
- All 28 content pages are indexable (no `noindex`). The 404 page is intentionally `noindex`.
- No em dashes anywhere, per brand style.
- `BUILD-PARTIALS.md` documents the shared header/footer so future pages stay consistent.
