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

The enquiry form on `/contact` is frontend-only. `src/services/enquiryService.ts` simulates a submission — **no data is stored or emailed yet**. To connect a real backend, replace the body of `submitEnquiry` with a POST request to your endpoint.

## Routes

| Path                          | Page                          |
| ----------------------------- | ----------------------------- |
| `/`                           | Home                          |
| `/services`                   | Services (six detailed services) |
| `/solutions`                  | Solutions by business need    |
| `/portfolio`                  | Portfolio with category filters |
| `/portfolio/fashion-ecommerce`| Case study: Fashion E-commerce |
| `/portfolio/business-operations` | Case study: Business Operations Platform |
| `/portfolio/data-analytics`   | Case study: Data Analytics Platform |
| `/about`                      | About MELKORAA                |
| `/contact`                    | Contact / enquiry form        |

## SEO

- Per-page document titles, meta descriptions and Open Graph tags (via `src/components/Seo.tsx`)
- Semantic HTML and accessible alt/aria labelling
- `public/robots.txt` included
- Route structure is sitemap-ready (one URL per page, no hash routes)

> Note: this is a client-rendered SPA. For full search-engine indexing of every route, host behind a provider that prerenders or serves the SPA shell correctly (e.g. Netlify/Vercel with SPA fallbacks).

## Deployment

1. `npm run build` — produces a `dist/` folder.
2. Host the contents of `dist/` on any static hosting provider (Netlify, Vercel, Cloudflare Pages, S3 + CDN, Nginx).
3. Configure a single-page-app fallback so all routes serve `index.html` (e.g. `_redirects` with `/* /index.html 200` on Netlify, or `try_files $uri /index.html;` in Nginx).

## Honesty Statement

Portfolio projects are labelled **Concept** or **Demonstration** in the UI and content. No clients, testimonials, statistics or deployments are fabricated anywhere on the site. Contact details are placeholders to be replaced with real accounts when available.
