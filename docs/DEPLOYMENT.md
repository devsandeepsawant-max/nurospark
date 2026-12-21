# Deployment Guide (GitHub + Vercel)

1. **Push repository to GitHub** (`main` branch).
2. **Import into Vercel** and keep framework preset as **Next.js**.
3. **Configure Environment Variables** in Vercel Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SITE_URL=https://www.nurospark.com`
   - `AUTH_SECRET` (random 32+ byte secret)
   - `ADMIN_EMAIL` and `ADMIN_PASSWORD`
   - Optional integrations: `DATABASE_URL`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `CRM_PROVIDER`, `CRM_WEBHOOK_URL` / `HUBSPOT_PRIVATE_APP_TOKEN`, `RESEND_API_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`.
4. **Domain & SSL**: Attach `nurospark.com` and `www.nurospark.com` in Vercel Domains (automatic Let's Encrypt TLS).
5. **Redirects**: Legacy URL redirects (`/course/:slug`, `/blog`, `/about-us`, `/contact-us`, `/therapists`) are pre-configured in `next.config.ts`.
6. **Search Console**: Submit `https://www.nurospark.com/sitemap.xml`.
7. **Post-Deploy Verification**: Log in to `/admin`, review the **Verification Queue**, upload/confirm real trust metrics, faculty names, Noida office address, fees, and student testimonial permissions.

