# Shared building blocks — M.A.D Landscape Services & More LLC

Canonical domain placeholder (find/replace before launch): `https://www.madlandscapeservices.com`

All internal links use **root-absolute paths** (e.g. `/services/stump-grinding/`) so nested
folder/index.html pages resolve correctly on Netlify, Vercel, and cPanel.

---

## 1. HEAD TEMPLATE
Replace the ALL-CAPS tokens per page. `CANONICAL_PATH` always ends in a trailing slash (or is `/` for home).

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>PAGE_TITLE</title>
  <meta name="description" content="PAGE_DESCRIPTION" />
  <link rel="canonical" href="https://www.madlandscapeservices.com/CANONICAL_PATH" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#1F3D2B" />

  <!-- Open Graph -->
  <meta property="og:type" content="OG_TYPE" />
  <meta property="og:site_name" content="M.A.D Landscape Services & More LLC" />
  <meta property="og:title" content="PAGE_TITLE" />
  <meta property="og:description" content="PAGE_DESCRIPTION" />
  <meta property="og:url" content="https://www.madlandscapeservices.com/CANONICAL_PATH" />
  <meta property="og:image" content="https://www.madlandscapeservices.com/assets/img/og-default.jpg" />
  <meta property="og:locale" content="en_US" />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="PAGE_TITLE" />
  <meta name="twitter:description" content="PAGE_DESCRIPTION" />
  <meta name="twitter:image" content="https://www.madlandscapeservices.com/assets/img/og-default.jpg" />

  <!-- Icons + manifest -->
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />

  <!-- Fonts: preconnect + single family for headings/body -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600;700&display=swap" />

  <link rel="stylesheet" href="/assets/css/styles.css" />

  <!-- PAGE JSON-LD GOES HERE -->
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <!-- HEADER -->
  <main id="main">
    ... page content ...
  </main>
  <!-- FOOTER -->
  <script src="/assets/js/main.js" defer></script>
</body>
</html>
```

OG_TYPE: `website` for most pages, `article` for blog posts.

---

## 2. HEADER (paste verbatim, set aria-current="page" on the active top-level link)

```html
<header class="site-header">
  <div class="container site-header__bar">
    <a class="brand" href="/" aria-label="M.A.D Landscape Services home">
      <span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 13C12 8.5 8.4 5.5 3.5 5.5 3.5 10 7.1 13 12 13Z"/><path d="M12 12c0-4.5 3.6-7.5 8.5-7.5 0 4.5-3.6 7.5-8.5 7.5Z"/></svg></span>
      <span class="brand__name">M.A.D Landscape<small>Services &amp; More LLC</small></span>
    </a>
    <button class="nav-toggle" aria-label="Open menu" aria-controls="site-nav" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
    </button>
    <nav class="site-nav" id="site-nav" aria-label="Primary">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about/">About</a></li>
        <li><a href="/services/">Services</a></li>
        <li><a href="/locations/">Service Areas</a></li>
        <li><a href="/blog/">Blog</a></li>
        <li><a href="/contact/">Contact</a></li>
      </ul>
    </nav>
    <div class="header-cta">
      <a class="header-call" href="tel:+12175504328" aria-label="Call M.A.D Landscape at (217) 550-4328">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.25 1z"/></svg>
        (217) 550-4328
      </a>
      <a class="btn btn--primary" href="/contact/">Get a Free Quote</a>
    </div>
  </div>
</header>
```

---

## 3. FOOTER (paste verbatim)

```html
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col footer-brand">
        <a class="brand" href="/" aria-label="M.A.D Landscape Services home">
          <span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 13C12 8.5 8.4 5.5 3.5 5.5 3.5 10 7.1 13 12 13Z"/><path d="M12 12c0-4.5 3.6-7.5 8.5-7.5 0 4.5-3.6 7.5-8.5 7.5Z"/></svg></span>
          <span class="brand__name">M.A.D Landscape<small>Services &amp; More LLC</small></span>
        </a>
        <p>Locally owned and operated landscaping and lawn care in Urbana, Illinois, serving Champaign County with honest work and a satisfaction guarantee.</p>
        <div class="socials">
          <a href="https://www.facebook.com/M.A.DLandscapemadlandsc/" aria-label="M.A.D Landscape on Facebook" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>
          </a>
          <a href="https://www.instagram.com/m.a.d_landscape_services/" aria-label="M.A.D Landscape on Instagram" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4a3.7 3.7 0 0 1-1.4-.9 3.7 3.7 0 0 1-.9-1.4c-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 8.5 2.6 8.9 2.6 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1a3.5 3.5 0 0 0-.8-1.3 3.5 3.5 0 0 0-1.3-.8c-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.1-.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0z"/></svg>
          </a>
        </div>
      </div>

      <div class="footer-col">
        <h3>Services</h3>
        <ul>
          <li><a href="/services/lawn-care-maintenance/">Lawn Care &amp; Maintenance</a></li>
          <li><a href="/services/landscape-design-installation/">Landscape Design &amp; Installation</a></li>
          <li><a href="/services/stump-grinding/">Stump Grinding</a></li>
          <li><a href="/services/tree-removal-trimming/">Tree Removal &amp; Trimming</a></li>
          <li><a href="/services/yard-cleanup-debris-removal/">Yard Cleanup &amp; Debris Removal</a></li>
          <li><a href="/services/snow-removal/">Snow Removal</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>Service Areas</h3>
        <ul>
          <li><a href="/locations/urbana-il/">Urbana, IL</a></li>
          <li><a href="/locations/champaign-il/">Champaign, IL</a></li>
          <li><a href="/locations/savoy-il/">Savoy, IL</a></li>
          <li><a href="/locations/mahomet-il/">Mahomet, IL</a></li>
          <li><a href="/locations/st-joseph-il/">St. Joseph, IL</a></li>
          <li><a href="/locations/tolono-il/">Tolono, IL</a></li>
          <li><a href="/locations/rantoul-il/">Rantoul, IL</a></li>
          <li><a href="/locations/monticello-il/">Monticello, IL</a></li>
          <li><a href="/locations/sidney-il/">Sidney, IL</a></li>
          <li><a href="/locations/philo-il/">Philo, IL</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>Contact</h3>
        <address class="nap">
          <span>Urbana, Illinois 61802</span>
          <a href="tel:+12175504328"><strong>(217) 550-4328</strong></a>
          <a href="mailto:valadezgustavo25@gmail.com">valadezgustavo25@gmail.com</a>
        </address>
        <h3 style="margin-top:1.4rem;">Hours</h3>
        <ul>
          <li>Mon&ndash;Fri: 7:00 AM &ndash; 6:00 PM</li>
          <li>Sat: 8:00 AM &ndash; 2:00 PM</li>
          <li>Sun: Closed</li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; <span data-year>2026</span> M.A.D Landscape Services &amp; More LLC. All rights reserved.</p>
      <p><a href="/contact/">Get a Free Quote</a> &middot; <a href="/services/">Services</a> &middot; <a href="/locations/">Service Areas</a></p>
    </div>
  </div>
</footer>
<a class="sticky-call" href="tel:+12175504328" aria-label="Call M.A.D Landscape at (217) 550-4328">
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.25 1z"/></svg>
  Call (217) 550-4328
</a>
```

---

## 4. SITE-WIDE LocalBusiness JSON-LD (include on Home, and any page may include it; Home is enough but harmless elsewhere)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LandscapingBusiness",
  "@id": "https://www.madlandscapeservices.com/#business",
  "name": "M.A.D Landscape Services & More LLC",
  "image": "https://www.madlandscapeservices.com/assets/img/og-default.jpg",
  "url": "https://www.madlandscapeservices.com/",
  "telephone": "+1-217-550-4328",
  "email": "valadezgustavo25@gmail.com",
  "priceRange": "$$",
  "address": { "@type": "PostalAddress", "addressLocality": "Urbana", "addressRegion": "IL", "postalCode": "61802", "addressCountry": "US" },
  "areaServed": [
    {"@type":"City","name":"Urbana, IL"},{"@type":"City","name":"Champaign, IL"},{"@type":"City","name":"Savoy, IL"},
    {"@type":"City","name":"Mahomet, IL"},{"@type":"City","name":"St. Joseph, IL"},{"@type":"City","name":"Tolono, IL"},
    {"@type":"City","name":"Rantoul, IL"},{"@type":"City","name":"Monticello, IL"},{"@type":"City","name":"Sidney, IL"},
    {"@type":"City","name":"Philo, IL"}
  ],
  "sameAs": [
    "https://www.facebook.com/M.A.DLandscapemadlandsc/",
    "https://www.instagram.com/m.a.d_landscape_services/"
  ],
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.8", "bestRating": "5", "ratingCount": "37" },
  "openingHoursSpecification": [
    {"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"07:00","closes":"18:00"},
    {"@type":"OpeningHoursSpecification","dayOfWeek":"Saturday","opens":"08:00","closes":"14:00"}
  ]
}
</script>
```

> Note: ratingCount is a placeholder count to accompany the 4.8 Angi rating. Confirm the true review count before launch (see checklist).
