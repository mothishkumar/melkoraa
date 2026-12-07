# Project memory

## Product intent & audience

- MELKORAA is a software engineering and digital solutions studio (repositioned from an earlier textile brand); target audience is businesses seeking custom software.
- Full multi-page marketing site, production-quality: Home, Services, Solutions, Portfolio (+3 case studies), About, Contact, 404.
- Honesty is a hard constraint: all portfolio projects are labelled "Concept" or "Demonstration"; no fabricated clients, stats, testimonials, founding year, team size, or contact/social details (placeholders only).

## Brand personality & voice

- Premium, restrained, confident engineering studio tone; editorial and business-first, not salesy or hype-driven.
- Messaging emphasizes engineering discipline, scalability, security, transparent communication, practical delivery.
- Avoids unsupported claims; describes capabilities and deliverables concretely.

## Visual design & UX direction

- Dark, editorial aesthetic; typography-, spacing-, and layout-led rather than decorative; no stock photography (abstract/network visuals and custom mockups instead).
- Styling uses Bootstrap 5 + custom CSS design-system tokens (Tailwind config removed); `.bolt/prompt` package rules still apply.
- Site content centralized in a typed data layer for maintainability.
- Interactions: subtle scroll reveals, hover animations on service cards, interactive project cards, functional mobile menu, page transitions, accessible focus states.
- Timelines/process sections: horizontal on desktop, vertical on mobile; responsive across desktop/tablet/mobile.
- Contact form: full client-side validation with loading/success/error states; submission API is an explicitly documented placeholder — nothing pretends to be sent/stored.

## Decisions, constraints & rationale

- Vite + React + TypeScript with strong typing; React Router routes as specified (`/services`, `/solutions`, `/portfolio/:slug`, `/about`, `/contact`).
- SEO: per-page titles/meta/OG, semantic HTML, robots.txt, lazy-loaded non-critical images, dynamic copyright year.
- Case studies follow a fixed structure: overview, challenge, solution, features, tech stack, mockups, status.
- Tech stack presented in grouped categories (Frontend/Backend/Database/Architecture) without implying all are used per project.
- README covers install, dev, deployment, and wiring the form backend later.
- Verified: typecheck, lint, and production build pass.

## Open questions & assumptions

- Contact form backend not yet implemented — needs a real API to deliver enquiries.
- Contact email, LinkedIn, and GitHub URLs are placeholders awaiting real values.
- Portfolio project 01 (Fashion E-commerce Experience) is based on the previous MELKORAA textile site; whether it becomes a verified real deployment is unconfirmed.
- Whether the visual direction (dark, Bootstrap-based) should persist across all future pages or if the client may request alternates is untested.