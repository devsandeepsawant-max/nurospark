# NuroSpark — Premium Psychology Education & Mental Wellness Platform

Complete redesign and full-stack Next.js App Router rebuild of **NuroSpark** (`https://www.nurospark.com`), operated by **Neurospark Counselling Services Private Limited**.

## Highlights

- **Editorial visual system** built with Tailwind CSS v4, `Plus Jakarta Sans` + `DM Sans` (`next/font/google`), bespoke art-directed photography, restrained purple (`#6554C0`), deep navy (`#17233B`), muted teal (`#8AB9B0`), and warm off-white (`#FAF9F6`).
- **17 preserved NuroSpark programs** across Certification, Diploma, Master's, Short Courses, and Professional Development — searchable, filterable, sortable, and side-by-side comparable.
- **Individual course landing pages** (`/courses/[slug]`) with curriculum accordions, eligibility, outcomes, faculty, FAQs, sticky enquiry CTA, Course JSON-LD, and Razorpay checkout modal.
- **Confidential counselling directory & booking flow** (`/counselling`) with language/specialisation filters and date/time/format booking requests.
- **Interactive self-reflection assessments** (`/assessments`) with live progress tracking, scoring, non-diagnostic disclaimers, optional lead capture, and downloadable summary reports.
- **Resources & editorial blogs** (`/resources`, `/resources/[slug]`) with Article JSON-LD, sharing, and downloadable guides.
- **Protected Admin CMS Dashboard** (`/admin` via `/login`) with role-based session auth, Leads CRM + CSV export, Course publishing, Bookings, Payments, Articles, Site Settings, and an explicit **Verification Queue** flagging unverified legacy site claims.
- **Backend security & integrations**: Zod validation, honeypot spam protection, rate limiting, HMAC-SHA256 `HttpOnly` session cookies, server-verified Razorpay checkout + webhook verification, and configurable CRM dispatch (HubSpot / Zoho / Freshsales / webhook).

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`.

### Admin Sign-In Setup

Set these in `.env.local` (or Vercel Environment Variables):

```env
AUTH_SECRET="generate-a-long-random-secret"
ADMIN_EMAIL="admin@nurospark.com"
ADMIN_PASSWORD="your-strong-password"
```

When running in local preview without `ADMIN_PASSWORD` set, the runtime falls back to a preview password — **always configure `AUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in production**.

## Database Setup (PostgreSQL + Prisma)

The app includes a full PostgreSQL schema in [`prisma/schema.prisma`](prisma/schema.prisma). Out of the box, preview deployments run smoothly using the pre-seeded unified store in `src/lib/store.ts` so every form, course filter, booking, assessment, and CMS action works immediately without blocking on database provisioning.

To connect managed PostgreSQL (e.g., Neon, Supabase, or RDS):

```bash
npm install prisma @prisma/client
npx prisma generate
npx prisma db push
```

## Documentation

- [`ARCHITECTURE.md`](ARCHITECTURE.md) — Phase 1 audit, sitemap, design system, verification flags & component map
- [`docs/API.md`](docs/API.md) — REST API endpoint reference
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — Vercel & GitHub production deployment guide
- [`docs/TESTING_CHECKLIST.md`](docs/TESTING_CHECKLIST.md) — QA, accessibility, SEO, security & payment checklist
- [`.env.example`](.env.example) — Required & optional environment variables
