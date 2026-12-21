# NuroSpark Platform — Phase 1 Audit, Sitemap, Design System & Architecture

> **Brand:** NuroSpark (`Neurospark Counselling Services Private Limited`)  
> **Domain:** `https://www.nurospark.com`  
> **Primary Market:** India, with international learners  
> **Head Office:** D-09, Sector-03, Noida, Uttar Pradesh 201301, India (alternative listing notes Sector-2; flagged for admin verification)  
> **Contact:** `+91-9220391856` | `+91-9205688302` | `wecare@nurospark.com`

---

## 1. Existing Website Audit & Content Preservation

### What was preserved from `nurospark.com`
- **Brand identity:** NuroSpark — practical psychology education, counselling services, psychometric assessments, and free eBooks/blogs.
- **Legal entity:** Neurospark Counselling Services Private Limited.
- **Program catalog (17 programs across 4 tracks):**
  - **Master's (1):** Master in Psychology (24 months; existing listing references MIT University, Sikkim — flagged for ongoing MOU verification).
  - **Diplomas (7):** Diploma in Counseling Psychology, Diploma in Counselling & Clinical Psychology, Diploma in Child Psychology and Parenting, Diploma in Industrial & Organizational Psychology, Diploma in Guidance and Counselling, Diploma in Psychotherapy, Diploma in Career Psychology.
  - **Certifications (7):** Certificate in Counselling Psychology (6 months), Certificate in Positive Psychology, Certificate in Life Coaching, Certificate in School Counselling, Certificate in Child Psychology, Certificate in Therapy, Certificate in Applied Psychology & Mental Well-being (3 months).
  - **Short Courses / Professional Development (3):** Relationship & Couples Counseling Skills, Child Behavior Management / Parenting Psychology, Psychology of Leadership & Emotional Intelligence.
- **Faculty & Practitioner profiles referenced on site:**
  - Mrs. Varnica Kotnala Singh (Clinical Psychology, 6+ yrs)
  - Kriti Kamal / Kritika Singh (Counselling Psychology, 10–12+ yrs — *flagged for name/experience reconciliation*)
  - Ms. Radhika Kapoor (Clinical Psychology, TISS Mumbai alumnus, 8 yrs)
  - Dr. Kavita Menon (Child & Developmental Psychology, 10+ yrs)
  - Sudha Bose (Clinical Psychology, 10+ yrs)
  - Additional listed specialists: Mr. Sameer Iqbal, Dr. Ananya Deka, Ms. Shreya Banerjee, Mr. Rajiv Mehta
- **Assessments referenced:** Psychology Career Assessment, Depression Screening Self-Check, Sleep & Mental Health, Digital Stress, Work-Life Balance, Stress Awareness, Parenting Style, General Psychology Quiz.
- **Blog articles preserved:** *Rebuilding Confidence After Failure*, *How Therapy Helps in Managing Digital Stress*, *Psychologist vs. Psychiatrist: Understanding the Key Differences*.
- **Policies preserved:** Privacy Policy (confidentiality, non-sale of data), Refund Policy (digital goods no-refund rule; 50% medical emergency exception minus non-refundable booking fee under ₹5,000), Medical/Educational Disclaimer.

### Content flagged for Admin Verification (No Fabricated Claims)
The platform explicitly **avoids inventing** accreditation logos, exact learner totals, fee schedules, placement percentages, or clinical outcome claims. Items needing final admin sign-off appear in `/admin` under **Verification Queue** and are flagged in the seed data:
1. Total learners, countries reached, faculty count, and learner satisfaction metrics (editable in Admin → Site Settings).
2. Official accreditation / partner institution logos (rendered cleanly as placeholder-free verification slots until approved files are uploaded).
3. Reconciliation of faculty names (`Kriti Kamal` vs `Kritika Singh`) and Noida address (`Sector-03` vs `Sector-02`).
4. Official INR / USD fee schedules and installment plans per course (editable in Admin → Courses).
5. Authentic student testimonials with signed permission before toggling `verified: true`.

---

## 2. Sitemap & Route Architecture

```
/                           Home (Announcement bar, Hero, Trust metrics, Programs, Why NuroSpark, Learning Journey, Faculty, Careers, Testimonials, Accreditations slot, Resources, Lead Capture, FAQs)
/about                      About NuroSpark, Mission, Noida Office, Governance & Ethics
/courses                    Program Discovery (Search, Category Filter, Sort, Compare Drawer)
/courses/[slug]             Individual Course Landing Page (Curriculum, Eligibility, Faculty, Fees/Razorpay Checkout, FAQs, Sticky CTA)
/counselling                Counsellor Directory, Specializations, Interactive Booking (Date/Time/Format)
/assessments                Interactive Assessment Hub (Non-diagnostic self-checks + Career matcher + Report download + Lead capture)
/resources                  Psychology Blogs, Free eBooks, Guides & Videos
/resources/[slug]           Editorial Article View (SEO, Article JSON-LD, Reading Progress, Share, Related)
/contact                    Contact Us, Noida Office, WhatsApp CTA, Enquiry Form
/login                      Secure Session Sign-In (Admin & Learner portal entry)
/admin                      Protected CMS & Operations Dashboard (Role-Based)
/privacy-policy             Privacy & Sensitive Data Notice
/terms                      Terms of Use
/refund-policy              Refund & Cancellation Policy
/disclaimer                 Educational vs Clinical Services Disclaimer
/sitemap.xml                Dynamic XML Sitemap
/robots.txt                 Robots directive
```

### Legacy URL Redirects (configured in `next.config.ts`)
- `/course/:slug` → `/courses/:slug` (301)
- `/blog` → `/resources` (301)
- `/blog/:slug` → `/resources/:slug` (301)
- `/therapists` → `/counselling` (301)
- `/about-us` → `/about` (301)
- `/contact-us` → `/contact` (301)

---

## 3. Design System & Creative Direction

### Aesthetic Principles
Calm, scholarly, human, editorial — inspired by modern international university EdTech and contemporary wellness institutions. Generous whitespace, refined rounded geometry, warm off-white surfaces alternating with crisp white and deep navy anchors. Minimal purple usage reserved strictly for intentional highlights and primary interactive states.

### Palette Tokens
| Token | Hex | Usage |
|-------|-----|-------|
| Deep Navy | `#17233B` | Primary headings, hero/footer anchors, authoritative UI |
| Primary Purple | `#6554C0` | Primary CTAs, active tabs, subtle accents (sparingly) |
| Soft Lavender | `#F0EDFA` | Soft pill backgrounds, subtle highlight panels |
| Warm Off-White | `#FAF9F6` | Page background canvas |
| Muted Teal | `#8AB9B0` | Wellness indicators, secondary calm accents, progress states |
| Charcoal | `#292D36` | Body copy |
| White | `#FFFFFF` | Cards, elevated surfaces |

### Typography (`next/font/google`)
- **Headings:** `Plus Jakarta Sans` (weights 500, 600, 700, 800) — tight editorial tracking (`-0.025em`)
- **Body:** `DM Sans` (weights 400, 500, 600, 700) — comfortable reading measure and line-height (`1.65`)

---

## 4. Component Architecture

```
src/
├── app/                      Next.js App Router pages & REST API route handlers
│   ├── api/
│   │   ├── admin/overview/   Dashboard KPIs & activity feed (auth required)
│   │   ├── articles/         CMS CRUD for resources/blogs
│   │   ├── assessments/      Submit assessment & compute non-diagnostic score
│   │   ├── auth/             login, logout, me (HMAC-signed HttpOnly cookies)
│   │   ├── bookings/         Counselling session bookings
│   │   ├── courses/          Public catalog + admin CRUD
│   │   ├── leads/            Central lead capture + CRM webhook dispatch + admin status
│   │   ├── payments/         Razorpay create-order, HMAC verify, webhook handler
│   │   └── settings/         Site stats, announcement bar, SEO & verification queue
├── components/
│   ├── layout/               AnnouncementBar, Navbar, Footer, StickyWhatsApp
│   ├── ui/                   SectionHeading, Reveal, Badge, Modal, Breadcrumbs
│   ├── home/                 Hero, TrustBand, ProgramExplorer, LearningJourney, FacultyShowcase, LeadSection, TestimonialsSection, FaqAccordion
│   ├── courses/              CourseCard, CourseCatalogClient, CourseDetailClient, CompareDrawer, RazorpayCheckoutModal
│   ├── counselling/          CounsellingClient (filters + profile modal + booking drawer)
│   ├── assessments/          AssessmentsClient (quiz runner + score dashboard + downloadable report)
│   ├── resources/            ResourcesClient, ShareButtons
│   ├── forms/                EnquiryForm (Zod validation, honeypot, UTM, consent)
│   └── admin/                AdminDashboardClient (Overview, Courses, Leads CRM, Payments, Faculty, Articles, Settings, Verification Queue)
└── lib/
    ├── types.ts              Shared TypeScript domain models
    ├── seed-data.ts          Authentic NuroSpark catalog, faculty, counsellors, assessments, articles, FAQs
    ├── store.ts              Unified data access layer (PostgreSQL via Prisma when DATABASE_URL is set, in-memory seed store fallback for instant preview/deploy)
    ├── auth.ts               scrypt password hashing & HMAC-SHA256 signed session cookies
    ├── validation.ts         Zod schemas for all public & admin forms
    ├── integrations.ts       CRM webhook dispatcher (HubSpot/Zoho/Freshsales), Razorpay HMAC verification, email stub
    └── utils.ts              Formatting, slugify, cn, CSV export helpers
```

