# M.A.D Landscape Services & More LLC — Website

A fast, fully static marketing site (HTML, CSS, vanilla JS). No framework, no build step.
Deployable as-is to Netlify, Vercel, or cPanel.

## File tree

```
/
├── index.html                         Home
├── about/index.html                   About
├── services/
│   ├── index.html                     Services hub
│   ├── lawn-care-maintenance/index.html
│   ├── landscape-design-installation/index.html
│   ├── stump-grinding/index.html
│   ├── tree-removal-trimming/index.html
│   ├── yard-cleanup-debris-removal/index.html
│   └── snow-removal/index.html
├── locations/
│   ├── index.html                     Service areas hub
│   ├── urbana-il/index.html
│   ├── champaign-il/index.html
│   ├── savoy-il/index.html
│   ├── mahomet-il/index.html
│   ├── st-joseph-il/index.html
│   ├── tolono-il/index.html
│   ├── rantoul-il/index.html
│   ├── monticello-il/index.html
│   ├── sidney-il/index.html
│   └── philo-il/index.html
├── blog/
│   ├── index.html                     Blog index
│   ├── lawn-care-schedule-central-illinois/index.html
│   ├── stump-grinding-vs-stump-removal/index.html
│   ├── prepare-champaign-urbana-lawn-for-winter/index.html
│   ├── signs-a-tree-should-be-removed/index.html
│   ├── landscaping-ideas-that-add-value-illinois-homes/index.html
│   └── what-to-expect-professional-yard-cleanup/index.html
├── contact/index.html                 Contact + quote form
├── 404.html
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── assets/
│   ├── css/styles.css                 Single stylesheet (design system)
│   ├── js/main.js                     Nav, scroll reveal, form validation
│   └── img/                           Placeholder SVGs + favicon (see below)
├── BUILD-PARTIALS.md                  Canonical header/footer/head reference (dev doc)
└── README.md
```

28 indexable pages + a 404. Every page: one `<h1>`, semantic landmarks, unique title/description,
self-canonical, Open Graph + Twitter, JSON-LD (LocalBusiness, Service, FAQPage, BlogPosting,
BreadcrumbList as appropriate). Verified: 0 em dashes, 0 broken internal links, 60/60 JSON-LD blocks valid.

## Local preview

From this folder, run any static server, for example:

```
python -m http.server 8080
```

Then open http://localhost:8080 . (Root-absolute links like `/services/` need a server; opening
files directly with file:// will not resolve them.)

## Tech notes

- Fonts: Inter (body) + Sora (headings) via Google Fonts, preconnected, `display=swap`.
  To self-host for max speed, download both and swap the `<link>` for `@font-face` rules.
- Images are labeled placeholder SVGs so nothing renders broken. Replace them with the company's
  real photos (same filenames, any web format; update the extension in the `src` if not `.svg`).
- The contact form posts to a placeholder Formspree action. JS validates client-side and shows a
  success state until a real endpoint is connected (see checklist).
- A honeypot field and required-field validation are built in. No third-party JS, no jQuery.
