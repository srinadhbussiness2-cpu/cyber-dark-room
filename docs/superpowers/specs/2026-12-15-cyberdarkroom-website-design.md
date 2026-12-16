# CyberDarkRoom Website – Design

## Intent
Public website for CyberDarkRoom, a cybersecurity services (B2B) and training (B2C) company. Source of truth: "CyberDarkRoom Complete Website Blueprint" (24 pages). Goal: a deployable Next.js codebase the owner can fill with confirmed business details and put live.

## Goals
- 19 routes per blueprint section 3: /, /about, /services (+6 detail), /courses (+4 detail), /team, /blog, /contact, /faq, /privacy-policy, /terms, /cookies.
- Homepage with all 14 sections from blueprint section 4.
- Equal prominence for Services and Courses; separate Business and Student enquiry routes.
- Minimal corporate design: navy #122238, green #159B72, white, light grey #EEF3F6, body #1D2935, secondary #5D6B78; Inter font; subtle motion only.
- Business and student enquiry forms with client + server validation, honeypot, rate limiting, privacy consent.
- SEO: per-page metadata, canonical URLs, sitemap.xml, robots.txt, JSON-LD (Organization only).
- Security headers (CSP, HSTS, etc.), accessibility (semantic landmarks, labels, focus, contrast, keyboard menus).

## Non-goals (this phase)
- Admin dashboard, student portal, LMS, payments (blueprint roadmap phases 4/7). Forms store/send via pluggable adapters; admin comes later.
- Real logo, photos, team photos.

## Anti-goals
- No invented prices, durations, fees, certificates, placement claims, testimonials, team members, client logos, stats, 24/7 claims, or contact details. Unconfirmed items render as clear "To be confirmed" states driven from one config file.

## Constraints
- Stack per blueprint: Next.js (App Router) + React + TypeScript + Tailwind + Framer Motion + Lucide.
- Content lives in typed data files (`lib/content/*`) so confirmed facts are a one-file edit.
- Email via Resend and storage via Supabase are optional, env-driven adapters; without env vars forms log and return success in demo mode.

## Approaches considered
1. Next.js with typed content files + route handlers for forms (chosen; matches blueprint, user wants deployable code).
2. Next.js + headless CMS from day one (heavier, needs accounts; deferred to admin phase).
3. Static HTML (cannot receive enquiries; rejected).

## Decisions
- User chose: Next.js codebase to deploy.
- Static-export preview published separately for click-through; forms run in demo mode there.
- Placeholders centralised in `lib/site-config.ts` (contact, social, legal name, course duration/fee/mode/certificate).
- Logo: original SVG wordmark + restrained shield mark, drawn by me.

## Left to builder
Visual details, copy refinement within blueprint wording, blog starter articles (original, short, factual, no unsupported claims).
