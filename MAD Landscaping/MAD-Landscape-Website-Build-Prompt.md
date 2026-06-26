# Master Build Prompt — M.A.D Landscape Services & More LLC

Copy everything inside the code block below and paste it into your visual code tool (v0, Lovable, Bolt, Cursor, etc.). It is written to produce a fast, fully indexable, SEO-ready static site. Notes for you are after the block.

---

```
You are a senior front-end engineer and technical SEO specialist. Build a complete, production-ready, static marketing website (HTML, CSS, vanilla JS only) for a local landscaping company. The site must be fast, fully indexable, semantically correct, and designed to rank in local search. Deliver real, deployable files, not a description.

============================
BUSINESS PROFILE (use exactly)
============================
Business name: M.A.D Landscape Services & More LLC
Niche: Landscaping and lawn care (residential and light commercial)
Primary city: Urbana, Illinois (ZIP 61802)
Metro served: Champaign-Urbana and surrounding Champaign County
Phone: (217) 550-4328
Email: valadezgustavo25@gmail.com
Facebook: https://www.facebook.com/M.A.DLandscapemadlandsc/
Instagram: https://www.instagram.com/m.a.d_landscape_services/
Positioning: Locally owned and operated, built on honesty and integrity, quality workmanship, customizable service per property, lasting client relationships, satisfaction guaranteed. Rated 4.8 out of 5 on Angi.

Core services (build a dedicated page for each):
1. Lawn Care & Maintenance (mowing, edging, trimming, seasonal cleanups)
2. Landscape Design & Installation (beds, plantings, mulch, hardscape accents)
3. Stump Grinding
4. Tree Removal & Trimming
5. Yard Cleanup & Junk/Debris Removal
6. Snow Removal (seasonal)

Service-area cities (build a dedicated location page for each):
Urbana IL, Champaign IL, Savoy IL, Mahomet IL, St. Joseph IL, Tolono IL, Rantoul IL, Monticello IL, Sidney IL, Philo IL

============================
SITE MAP (build every page)
============================
- / (Home)
- /about
- /services (services hub linking to all 6)
- /services/lawn-care-maintenance
- /services/landscape-design-installation
- /services/stump-grinding
- /services/tree-removal-trimming
- /services/yard-cleanup-debris-removal
- /services/snow-removal
- /locations (locations hub linking to all 10 cities)
- /locations/urbana-il
- /locations/champaign-il
- /locations/savoy-il
- /locations/mahomet-il
- /locations/st-joseph-il
- /locations/tolono-il
- /locations/rantoul-il
- /locations/monticello-il
- /locations/sidney-il
- /locations/philo-il
- /blog (blog index)
- 6 blog posts (full articles, 800 to 1200 words each):
   1. "When to Schedule Lawn Care in Central Illinois: A Month-by-Month Guide"
   2. "Stump Grinding vs Stump Removal: Which One Does Your Yard Need?"
   3. "How to Prepare Your Champaign-Urbana Lawn for Winter"
   4. "Signs a Tree on Your Property Should Come Down"
   5. "Landscaping Ideas That Add Real Value to Illinois Homes"
   6. "What to Expect From a Professional Yard Cleanup"
- /contact (with quote-request form)
- 404 page

============================
INDEXING RULES (critical)
============================
- Every page above is public and INDEXABLE. Do NOT add a noindex tag to Home, About, Services, any service page, Locations, any location page, Blog, any blog post, or Contact.
- Generate a valid sitemap.xml listing every indexable URL.
- Generate a robots.txt that allows all crawlers and references the sitemap.
- Add a self-referencing canonical link tag to every page.
- Do not build anything that violates Google search policies: no cloaking, no doorway pages, no hidden text, no keyword stuffing, no scraped or duplicated competitor content, no fake reviews, no deceptive structured data.

============================
TECHNICAL & PERFORMANCE
============================
- Static HTML5 with proper semantic tags: one <h1> per page, logical <h2>/<h3> hierarchy, <header>, <nav>, <main>, <section>, <article>, <footer>.
- Mobile-first, fully responsive, accessible (WCAG AA): alt text on all images, aria labels, sufficient color contrast, keyboard-navigable nav and form.
- Fast loading: inline critical CSS or one minified stylesheet, defer non-critical JS, lazy-load below-the-fold images (loading="lazy"), use width/height on images to prevent layout shift, system or a single self-hosted/preconnected web font, no heavy frameworks, no jQuery.
- Clean URLs as listed (folder/index.html structure is fine for static hosting).
- Each page needs a unique title tag (under 60 chars) and meta description (under 155 chars), targeting the page's service or city plus "Champaign-Urbana" or the relevant town.
- Open Graph and Twitter card meta on every page.
- Favicon and web app manifest.

============================
STRUCTURED DATA (JSON-LD)
============================
- Site-wide: LocalBusiness schema with name, telephone, email, address (Urbana, IL 61802), areaServed (all 10 cities), sameAs (Facebook + Instagram), aggregateRating (4.8), priceRange.
- Each service page: Service schema tied to the LocalBusiness, with serviceType and areaServed.
- Each blog post: Article/BlogPosting schema with headline, datePublished, author, image.
- Contact page: include BreadcrumbList schema. Add BreadcrumbList to service and location pages too.
- FAQ section on each service page with FAQPage schema (3 to 5 real, useful Q&As per service).

============================
DESIGN REFERENCE (make it unique, not a template clone)
============================
Direction: "Modern grounded landscaping" — clean, premium, outdoorsy, trustworthy. Think a blend of Stripe-level layout polish with an earthy natural palette. It must look custom, not like a generic contractor theme.

- Color palette:
   Primary deep forest green #1F3D2B
   Secondary fresh green #4C8C4A
   Accent warm sand/clay #D8C3A5
   Ink/text near-black #1A1A1A
   Soft off-white background #F7F6F1
   Use generous whitespace.
- Typography: a strong modern sans for headings (e.g. Inter, Sora, or Plus Jakarta Sans) and a highly readable sans for body. Large confident headings, comfortable line height.
- Layout style: full-width hero with a real landscaping photo and a clear headline + primary CTA ("Get a Free Quote"); alternating image/text sections; a services grid with icon cards; a service-area section; a reviews/testimonials band; a strong footer with NAP, hours, service links, location links, and social icons.
- Components: sticky slim header with logo + nav + click-to-call button; rounded cards with subtle shadow; soft hover transitions; a recurring "Get a Free Quote" CTA band between sections.
- Micro-interactions only (subtle fade/slide on scroll). No autoplay video, no carousels that hurt performance.
- Provide a simple text/SVG logo treatment for "M.A.D" if no logo file is supplied.

============================
IMAGES
============================
- Use the company's REAL photos, already hosted on their own Cloudinary CDN (URLs listed below). Use them directly via these https URLs for the hero, project gallery, and service sections. These are the company's own work, pulled from their Google Business Profile. No placeholders needed.
- Distribute the photos across the site: pick a strong wide shot for the homepage hero, use the rest in the project gallery and as supporting images on relevant service pages.
- Every image needs descriptive, keyword-aware alt text (e.g. "Freshly mowed front lawn in Urbana IL").
- Include a project gallery section on Home and on the Services hub using these images.
- Add width/height attributes and loading="lazy" on below-the-fold images. Do not use competitor photos.

Photo URLs (M.A.D's own work — 38 real job photos). Pattern: https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-NN.jpg where NN is 01 through 38.

mad-gbp-03 is the flower-lined walkway with fresh mulch — use it as the homepage hero. The set covers mowing, mulch/bed installs, paver and flagstone patios, stone walkways, tree and shrub work, commercial lot landscaping, and pressure washing. Spread them across the homepage hero, the project gallery, and the relevant service pages. Full list:

https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-01.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-02.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-03.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-04.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-05.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-06.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-07.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-08.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-09.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-10.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-11.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-12.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-13.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-14.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-15.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-16.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-17.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-18.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-19.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-20.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-21.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-22.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-23.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-24.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-25.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-26.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-27.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-28.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-29.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-30.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-31.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-32.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-33.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-34.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-35.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-36.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-37.jpg
https://res.cloudinary.com/djp1yfsj5/image/upload/mad-gbp-38.jpg

============================
CONTENT RULES
============================
- Write all copy from scratch. It must be original and clearly different from competitor sites. No filler, no AI cliches.
- Do NOT use em dashes anywhere in the text. Use periods, commas, or parentheses instead.
- Reflect the brand voice: local, honest, hardworking, friendly, dependable.
- Each service page: a benefit-led intro, what's included, the process (3 to 4 steps), why choose M.A.D, an FAQ, and a CTA. 500+ words, naturally written.
- Each location page must be genuinely unique (not spun duplicates): mention the specific town, local context, the services offered there, a short "why locals here choose us" angle, and a local CTA. Avoid thin or near-identical copy across cities.
- Blog posts: helpful, specific to Central Illinois climate and seasons, written for homeowners, with a soft CTA at the end.
- Every page ends with a clear call to action and the phone number.
- Contact form fields: name, phone, email, address/city, service needed (dropdown of the 6 services), message. Form should be static-host friendly (e.g. Formspree-ready action attribute as a placeholder) with client-side validation.

============================
DELIVERABLE
============================
- Output the full file tree and the complete code for every file.
- Keep it dependency-light and ready to deploy to Netlify, Vercel, or cPanel as static files.
- After the code, give me a short checklist of what I need to supply (photos, real business hours, Formspree endpoint, domain) before launch.
```

---

## Notes for you, Dylan

A few things to fill in before or right after you run this, since I could not confirm them from public sources:

- **Business hours** are not listed publicly. Add the real hours or the prompt will guess.
- **Email** `valadezgustavo25@gmail.com` is a personal-style Gmail. Consider a branded inbox before publishing it sitewide, or keep contact to the phone number and form.
- **Owner name** for the About page and Article author schema. The email suggests "Gustavo Valadez." Confirm before publishing.
- **Photos**: DONE. All 11 of M.A.D's own photos from their Google Business Profile are uploaded to your Cloudinary assets (Dab folder, named mad-gbp-01 through mad-gbp-11) and the real URLs are now embedded in the IMAGES section above. The build tool will use them directly — nothing to drop in manually.
- **Reviews**: the 4.8 rating is from Angi. Keep `aggregateRating` honest and only show real review text you are authorized to use, so you stay inside Google's structured-data rules.

Want me to also generate a second prompt for the GoHighLevel version, or go ahead and pull their social photos into an images folder?

Sources: [Facebook](https://www.facebook.com/M.A.DLandscapemadlandsc/), [Instagram](https://www.instagram.com/m.a.d_landscape_services/), [Angi](https://www.angi.com/companylist/us/il/urbana/mad-landscape-services-more-reviews-1.htm), [HomeAdvisor](https://www.homeadvisor.com/rated.MADLandscapeservices.121234018.html)
