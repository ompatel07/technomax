# Techno Max Enterprise — Website

Marketing site for Techno Max Enterprise, a fire protection engineering,
supply and service company based in Ahmedabad. Built with React, Vite and
Tailwind CSS and deployed as a static SPA.

## Stack

- React 18 + Vite 6
- React Router 6 (client-side routing)
- Tailwind CSS 3
- lucide-react icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

Production build and local check of the built output:

```bash
npm run build
npm run preview
```

`npm run build` generates `public/sitemap.xml` from the solutions catalogue
and then builds into `dist/`.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home (hero, stats, why, certifications, products, chairman, contact) |
| `/about` | About — chairman's message, foundation, locations |
| `/products` | Full solutions catalogue |
| `/products/:slug` | Individual solution detail page (9 slugs) |
| anything else | 404 page (served `noindex`) |

Because routing is client-side, the host must rewrite all unmatched paths
to `index.html`. That rule ships three ways so it works anywhere:
`netlify.toml`, `public/_redirects`, and `public/.htaccess` for Apache.

## Deploying to Netlify

`netlify.toml` is committed, so connecting the repo needs no manual build
configuration:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 20

**One environment variable matters:** `VITE_SITE_URL` must be the exact live
HTTPS origin with no trailing slash, e.g. `https://technomaxenterprise.in`.
It drives canonical URLs, Open Graph URLs, JSON-LD `@id` values and the
generated sitemap. It is committed in `.env.production` as a default; set it
in the Netlify build environment to override for a different domain (or for
a `*.netlify.app` preview URL). If it is unset entirely, the sitemap step is
skipped with a warning and canonical URLs fall back to `window.location.origin`.

## Contact form

`src/components/CTAContact.jsx` validates client-side, then POSTs the enquiry
to [FormSubmit](https://formsubmit.co) at
`https://formsubmit.co/ajax/<company.email>` — no SMTP credentials are exposed
in this public frontend. It then opens WhatsApp pre-filled with the same
details, and always renders a WhatsApp link in the result banner so the
enquiry survives a popup blocker or an email outage.

> **Activation required:** FormSubmit only starts delivering after the
> recipient inbox confirms the one-time activation email, triggered by the
> first submission. Send one test enquiry after going live and click the
> confirmation link in `technomaxenterprise2812@gmail.com`.

The recipient address is `company.email` in `src/data/siteData.js` — the same
value shown in the hero and footer, so the three can never drift apart.

## Project structure

```
src/
  components/          # Header, Hero, Stats, WhyTechnomax, Certifications,
                       # Products, ChairmanMessage, CTAContact, Footer,
                       # FloatingButtons, Logo, SEO, ScrollToTop
    about/             # About-page sections
    products/          # Products hero, catalogue grid, solution detail
  data/siteData.js     # All site copy & content, separate from markup
  hooks/               # useScrollReveal — IntersectionObserver fade-up
  pages/               # HomePage, AboutPage, ProductsServicesPage, NotFoundPage
  index.css            # Tailwind layers + reveal/nav/hero animation CSS
scripts/
  generate-sitemap.mjs # Pre-build sitemap, derived from the solutions data
public/                # Static assets, certificates, robots.txt, redirects
```

## Customizing content

Nearly everything — copy, phone numbers, addresses, nav links, the products
and solutions catalogue, stats — lives in `src/data/siteData.js`. Update it
there rather than editing the components. Adding a solution there
automatically adds its detail route, its catalogue card and its sitemap entry.

## Notes on assets

- Product photography and the chairman portrait are local WebP files in
  `public/images/`.
- The hero background is currently a remote Unsplash URL
  (`hero.backgroundImage` in `siteData.js`). Since it is the largest-contentful
  element, replacing it with a local optimized WebP would improve load
  performance and remove the third-party dependency.
- Fonts: Oswald (headings) + Inter (body), loaded via Google Fonts in
  `index.html`.
- See `SEO-CHECKLIST.md` for the post-launch search-console steps.
