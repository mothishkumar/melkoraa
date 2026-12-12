# MELKORAA — Software Engineering & Digital Solutions

The marketing website for MELKORAA, a software engineering and digital solutions studio. Built as a premium, dark, editorial single-page-application with full client-side routing.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — build tool and dev server
- **React Router DOM** — client-side routing
- **Bootstrap 5** — grid and layout utilities
- **Custom CSS** — design system (tokens, components, sections)
- **Framer Motion** — page transitions and scroll reveals
- **Lucide React** — icon set

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check the project
npm run typecheck

# Lint the project
npm run lint

# Create a production build
npm run build

# Preview the production build locally
npm run preview
```

The site will be available at the local dev URL Vite prints (typically `http://localhost:5173`).

## Project Structure

```
src/
├── components/
│   ├── home/           # Homepage-specific visual components
│   ├── layout/         # Navbar, Footer, page Layout shell
│   ├── projects/       # Reusable project card + visuals
│   ├── Reveal.tsx      # Scroll-reveal animation wrapper
│   ├── SectionHeading.tsx
│   ├── Seo.tsx         # Per-page document titles and meta
│   └── ScrollToTop.tsx
├── data/
│   └── content.ts      # ALL site content: services, solutions,
│                       #   projects, tech stack, process, nav, form options
├── pages/              # Route pages (Home, Services, Solutions, Portfolio,
│                       #   ProjectDetail, About, Contact, NotFound)
├── services/
│   └── enquiryService.ts  # Contact form API placeholder
└── styles/
    ├── global.css      # Design tokens, base styles, buttons, forms
    ├── sections.css    # Page-section layouts (hero, timeline, CTA)
    └── components.css  # Component styles (nav, footer, cards, filters)
```

## Editing Content

All copy and structured content lives in `src/data/content.ts` — services, solution categories, portfolio projects, technology groups, process steps and the navigation. Edit that file to update the site; no component changes are required for content updates.

## Design System

Design tokens are defined as CSS custom properties in `src/styles/global.css`:

| Token             | Value     | Use                    |
| ----------------- | --------- | ---------------------- |
| `--bg-primary`    | `#090A0C` | Main background        |
| `--bg-secondary`  | `#111317` | Alternate sections     |
| `--bg-card`       | `#171A20` | Cards and surfaces     |
| `--text-primary`  | `#F5F5F2` | Headings and body text |
| `--text-secondary`| `#969BA5` | Supporting text        |
| `--accent-gold`   | `#C6A16B` | Accent, CTAs, highlights |
| `--border`        | `#282C34` | Borders and dividers   |

Fonts: **Manrope** (headings) and **Inter** (body), loaded from Google Fonts in `index.html`.

## Contact Form

The enquiry form on `/contact` is handled by `src/services/enquiryService.ts`:

- **With an endpoint** — copy `.env.example` to `.env` and set `VITE_ENQUIRY_ENDPOINT` to any service that accepts a JSON POST (Formspree, Web3Forms, Getform or your own API). Enquiries are posted there and the visitor sees a confirmation. Set the same variable in your hosting provider's environment settings before building.
- **Without an endpoint** — submitting opens the visitor's email app with the enquiry pre-filled and addressed to `contactEmail` (in `src/data/content.ts`). Nothing claims to have been sent when it wasn't.

Contact details (WhatsApp, phone, email), founder details and links live at the top of `src/data/content.ts`. WhatsApp and phone links appear in the header menu, hero, footer, contact page and a floating WhatsApp button.

## Routes

| Path                          | Page                          |
| ----------------------------- | ----------------------------- |
| `/`                           | Home                          |
| `/services`                   | Services (six detailed services) |
| `/solutions`                  | Solutions by business need    |
| `/portfolio`                  | Portfolio with category filters |
| `/portfolio/melkoraa-flow`   | MELKORAA FLOW (in development) |
| `/portfolio/melkoraa-website` | MELKORAA Website (live) |
| `/about`                      | About MELKORAA                |
| `/contact`                    | Contact / enquiry form        |
| `/privacy`                    | Privacy policy                |

## SEO

- Per-page document titles, meta descriptions and Open Graph tags (via `src/components/Seo.tsx`)
- Semantic HTML and accessible alt/aria labelling
- `public/robots.txt` and `public/sitemap.xml` included (add new routes to the sitemap)
- Canonical URL set per page; the 404 page is marked `noindex`

> Note: this is a client-rendered SPA. For full search-engine indexing of every route, host behind a provider that prerenders or serves the SPA shell correctly (e.g. Netlify/Vercel with SPA fallbacks).

## Deployment

1. `npm run build` — produces a `dist/` folder.
2. Host the contents of `dist/` on any static hosting provider (Netlify, Vercel, Cloudflare Pages, S3 + CDN, Nginx).
3. Hosted on **Vercel**: `vercel.json` rewrites every route to `index.html` so deep links work. On other hosts, configure a single-page-app fallback so all routes serve `index.html` (e.g. `_redirects` with `/* /index.html 200` on Netlify, or `try_files $uri /index.html;` in Nginx).

## Honesty Statement

Portfolio lists only real MELKORAA work, labelled **Live** or **In Development**. No clients, testimonials, statistics or deployments are fabricated anywhere on the site. Contact details are placeholders to be replaced with real accounts when available.
