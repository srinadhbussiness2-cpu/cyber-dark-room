# CyberDarkRoom Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (native, inline execution).

**Goal:** Deployable Next.js site for CyberDarkRoom per the blueprint, with working enquiry forms.

**Architecture:** App Router, server components for pages, typed content in `lib/content/*`, single `lib/site-config.ts` for unconfirmed business facts (renders "To be confirmed"). Form route handlers validate with zod and call pluggable email/storage adapters (Resend, Supabase) that fall back to demo mode when env vars are absent.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, lucide-react, zod, vitest.

**Spec:** docs/superpowers/specs/2026-12-15-cyberdarkroom-website-design.md

## Global Constraints
- Colors: navy #122238, green #159B72, white #FFFFFF, light grey #EEF3F6, body #1D2935, secondary #5D6B78. Font: Inter.
- URLs lowercase per blueprint section 3; one H1 per page; breadcrumbs on service/course pages.
- No invented prices, durations, fees, certificates, placement, testimonials, team, client logos, stats, "24/7", "industry-leading", "certified training".
- Navigation: Home, About Us, Services (6), Courses (4), Our Team, Resources, Contact Us, Get Started.

## Review Focus
- Form submitted with only whitespace in required fields -> rejected with field error.
- Honeypot field filled -> silent success, nothing sent.
- Same IP posts > 5 times/10 min -> 429.
- Unknown service/course slug -> 404, not crash.
- Mobile menu operable by keyboard (Esc closes, focus visible).

## Tasks
1. **Scaffold + design system** — create project, Tailwind tokens, `Navbar`, `Footer`, `Logo`, `Button`, `Section`, `Breadcrumbs`, `PageHeader`. Verify: `npm run build`.
2. **Content + config** — `site-config.ts`, `services.ts` (6), `courses.ts` (4, 12 modules each), `faqs.ts`, `blog.ts`. Test: every course has 12 modules; every slug unique.
3. **Pages** — homepage (14 sections), about, services index/detail, courses index/detail, team, blog (+post), faq, contact, privacy, terms, cookies. Verify: build lists all 19+ routes.
4. **Forms + API** — `lib/validation.ts` (zod), `lib/ratelimit.ts`, `lib/adapters/*`, `app/api/enquiry/business|student/route.ts`, `ContactForm` client component. Tests for Review Focus items 1-3.
5. **SEO + security** — `generateMetadata`, `sitemap.ts`, `robots.ts`, JSON-LD, security headers in `next.config.ts`, `.env.example`, README.
6. **Verify + deliver** — `npm test`, `npm run build`, `npm run lint`, screenshots desktop/mobile, zip, static-export preview.
