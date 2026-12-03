# New Bay Builders Commercial — Static Website

Commercial-construction site for **New Bay Builders Commercial** (commercial division of New Bay Builders, Alameda CA — CSLB #1057737). Plain HTML/CSS/JS, no build tools, ready for GitHub Pages at **https://newbaycommercial.com**.

## Structure

```
├── index.html                 Home — full-screen hero, sectors, delivery methods, why design-build
├── projects.html              Sector-filterable project grid (case-study slots)
├── project-case-study.html    Blank case-study template (noindex; excluded from sitemap)
├── services.html              Services & Delivery — GC, Preconstruction, Design-Build, CM
├── sectors.html               Restaurants, Retail, Office TI, Medical & Dental, Hospitality, Mixed-Use & Light Industrial
├── safety.html                Safety program (commitments/process — no rates published)
├── prequalification.html      License, company info, documentation on request
├── capability-statement.html  Printable one-page capability statement (print CSS)
├── team.html                  Eran Gabay, Idan Cohen, Romain Curtis
├── subcontractors.html        Trade partner / bid-list page
├── contact.html               Project Inquiry form
├── 404.html                   Not-found page
├── styles.css                 Single shared stylesheet (navy #000D2D / gold #A87F3E)
├── script.js                  Mobile nav toggle + project sector filter + footer year
├── sitemap.xml / robots.txt   SEO foundation for https://newbaycommercial.com
└── assets/                    Web-optimized photos + logo
```

## Preview locally

From this directory:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## ⚠️ TODO before launch

1. **Form endpoint (blocking):** `contact.html` posts to `https://formspree.io/f/REPLACE_ME`.
   Create the Formspree form (or choose another provider), replace `REPLACE_ME` with the real
   form ID, and test a submission end-to-end. Until then, the page also shows the
   Info@newbaydesign.com mailto fallback.
2. **Domain:** `newbaycommercial.com` was not yet registered when this site was built.
   Register it, point DNS at GitHub Pages, and confirm the canonical/OG URLs resolve.
3. **GitHub Pages:** publish this directory as the site root (repo root or `/docs`).
   For a custom 404 on deep paths, note that asset paths in `404.html` are relative —
   they resolve correctly at the site root.

## Facts Eran must supply (currently honest placeholders)

The site intentionally publishes **no invented numbers**. These fields are bracketed
placeholders on the Prequalification and Capability Statement pages and must be filled
from real documents before they are quoted to clients:

- [ ] **Bonding capacity** — single-project and aggregate limits from the surety
- [ ] **Insurance limits** — GL / workers' comp / umbrella limits from current COIs
- [ ] **EMR and incident rates (TRIR/DART)** — from the insurer, if they will be published
- [ ] **NAICS codes** — for the capability statement (federal/government work)
- [ ] **Client references** — names that have agreed to be listed
- [ ] **First commercial case studies** — as projects complete, copy
      `project-case-study.html`, fill in owner/architect/sector/delivery/sq ft/scope,
      link it from `projects.html` (replacing a "Case study in preparation" slot),
      and add it to `sitemap.xml`.

## Photography note

All photos come from the cleared "no logo" project-photo set and are used as
sector/ambience imagery only. **No photo is captioned as a specific commercial
project** — do not add project names, clients or locations to these images.
When real commercial projects complete, photograph them and replace the
placeholder slot images on `projects.html`.

## Brand

- Navy `#000D2D`, gold `#A87F3E`, pale gold `#F9EDDA`
- Headings: Fraunces (serif) · Body: Inter — loaded from Google Fonts with system fallbacks
- Company facts used site-wide (verified): founded 2019 · CSLB #1057737 (Class B) ·
  2515 Santa Clara Ave, Suite 207, Alameda, CA 94501 · (510) 295-3205 · Info@newbaydesign.com
