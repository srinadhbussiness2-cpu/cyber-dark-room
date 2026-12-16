# CyberDarkRoom website

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide · zod · vitest.
Built from *CyberDarkRoom Complete Website Blueprint*.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: add keys to receive enquiries
npm run dev                  # http://localhost:3000
npm test                     # unit tests (validation, API routes, rate limit, content rules)
npm run build && npm start   # production
```

## What is included

| Area | Routes |
|---|---|
| Homepage (all 14 blueprint sections) | `/` |
| Services | `/services`, `/services/{vapt, ethical-hacking, bug-bounty, network-security, soc, incident-response}` |
| Academy | `/courses`, `/courses/{ethical-hacking, web-vapt, api-security, soc-l1-ai}` (12-module syllabi) |
| Company | `/about`, `/team`, `/blog`, `/faq`, `/contact` |
| Legal | `/privacy-policy`, `/terms`, `/cookies` (drafts — see below) |
| Enquiries | `POST /api/enquiry/business`, `POST /api/enquiry/student` |
| SEO | per-page metadata + canonical, `/sitemap.xml`, `/robots.txt`, FAQ / breadcrumb / Organization JSON-LD |

## Before you launch (blueprint section 12)

Nothing is invented. Anything unconfirmed shows as **"To be confirmed"** or is hidden. Fill these in:

1. **`lib/site-config.ts`** — legal name, emails, phone, WhatsApp, address, hours, social links, and `legalReviewed`.
2. **`lib/content/courses.ts`** — each course's `details` (level, duration, mode, schedule, fee, prerequisites, certificate). Cards and pages update automatically.
3. **`lib/content/team.ts`** — add real, consenting team members (the homepage team section and `/team` appear automatically) and genuine testimonials (the homepage section appears automatically).
4. **`lib/content/blog.ts`** — add `posts` when you have articles.
5. **Logo** — `components/Logo.tsx` is an original placeholder wordmark + shield; replace with the final logo and add a favicon at `app/icon.png`.
6. **Legal pages** — drafts. Have a qualified professional review them, complete retention/provider/refund items, then set `legalReviewed: true`.
7. Set `NEXT_PUBLIC_SITE_URL` to your real domain (used for canonical URLs, sitemap, robots).

## Receiving enquiries

Without env vars the forms validate and return success but **send nothing** (demo mode). To go live:

- **Email**: create a Resend account, then set `RESEND_API_KEY`, `EMAIL_FROM`, `ENQUIRY_TO_BUSINESS`, `ENQUIRY_TO_STUDENT`.
- **Storage**: create a Supabase project, run `database/schema.sql`, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server only — never expose this key to the browser). Row Level Security is on with no public policies.
- **Rate limiting** is in memory (`lib/ratelimit.ts`). On serverless hosting (e.g. Vercel) swap it for a shared store such as Upstash Redis; the `allow()` signature stays the same.

## Security notes

Security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, nosniff) are set in `next.config.mjs`. Confirm HTTPS works on your domain before relying on HSTS. The CSP allows inline scripts that Next.js needs; tighten with nonces if you add middleware. Forms validate on client and server, use a honeypot, a body-size cap, rate limiting and a consent checkbox, and never log personal data.

## Colors and accessibility

Brand colors are the blueprint's. `#159B72` is kept for icons/accents; buttons and green text use a darker shade of the same hue (`brand-dark #0E7A59`) so white-on-green reaches WCAG AA (5.3:1). Menus, accordions and forms are keyboard operable, errors are text (not color alone), and motion respects `prefers-reduced-motion`.

## Not built yet (blueprint phases 4 and 7)

Admin dashboard, student portal, LMS, payments and certificate workflows. Enquiries are stored/emailed via the adapters above; the admin dashboard is the natural next phase (Supabase Auth + a protected `/admin`).

## Static preview build

`NEXT_PUBLIC_DEMO_MODE=1 STATIC_EXPORT=1 npm run build` (remove `app/api` first) produces a static `out/` folder with forms in demo mode.
