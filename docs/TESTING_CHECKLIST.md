# NuroSpark QA & Launch Verification Checklist

- [ ] Responsive layout verified across mobile (375px), tablet (768px), laptop (1280px), and desktop (1440px+).
- [ ] All navigation links, mobile menu drawer, dropdowns, and footer links resolve cleanly with 200 status.
- [ ] Course search, category filtering, sorting, and 3-way comparison modal tested.
- [ ] Course detail page enquiry form & Razorpay checkout flow verified (demo mode + live sandbox keys).
- [ ] Counselling language/focus filters and booking modal verified.
- [ ] Assessment quiz progress bar, score calculation, non-diagnostic notice, and TXT report download verified.
- [ ] Lead capture form validation, honeypot spam guard, UTM capture, and CSV export in `/admin` tested.
- [ ] Admin authentication guard redirects unauthenticated requests from `/admin` to `/login`.
- [ ] Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) active in response headers.
- [ ] `sitemap.xml`, `robots.txt`, Open Graph tags, and JSON-LD schemas (`EducationalOrganization`, `Course`, `Article`, `FAQPage`, `BreadcrumbList`) verified.
- [ ] WCAG 2.2 AA basics: skip link, visible focus rings, contrast ratios, semantic landmarks, alt text, reduced-motion media query.
- [ ] All flagged items inside `/admin → Verification Queue` audited and approved by NuroSpark team before public launch.

