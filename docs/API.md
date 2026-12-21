# NuroSpark API Documentation

All routes live under `src/app/api/**`.

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `POST` | `/api/auth/login` | Public | Verify credentials (`scrypt`) and set signed `HttpOnly` cookie |
| `POST` | `/api/auth/logout` | Session | Clear session cookie |
| `GET` | `/api/auth/me` | Session | Return current session user |
| `GET` | `/api/courses` | Public | Filterable catalog (`?category=`, `?q=`, `?all=true` for admin drafts) |
| `POST` | `/api/courses` | Admin / Editor | Create new course |
| `GET` | `/api/courses/[id]` | Public | Fetch single course by id or slug |
| `PATCH` | `/api/courses/[id]` | Admin / Editor | Update fee, batch date, publish state, verification flag |
| `DELETE` | `/api/courses/[id]` | Super Admin | Delete course |
| `GET` | `/api/leads` | Staff | List all CRM leads |
| `POST` | `/api/leads` | Public (rate-limited) | Validate (Zod + honeypot), store lead, dispatch CRM webhook & email |
| `PATCH` | `/api/leads/[id]` | Staff | Update lead status & append follow-up note |
| `GET` | `/api/bookings` | Staff | List counselling session requests |
| `POST` | `/api/bookings` | Public (rate-limited) | Request counselling session |
| `POST` | `/api/assessments/submit` | Public (rate-limited) | Score assessment, record optional consented lead |
| `POST` | `/api/payments/create-order` | Public | Authoritative server-side fee calculation & Razorpay order creation (falls back to signed demo mode if keys omitted) |
| `POST` | `/api/payments/verify` | Public | Server-side HMAC-SHA256 signature verification |
| `POST` | `/api/payments/webhook` | Razorpay Signature | Signed webhook handler (`payment.captured`, `payment.failed`, `refund.processed`) |
| `GET` / `POST` | `/api/articles` | Public / Editor | List or publish editorial resources |
| `GET` / `PATCH` | `/api/settings` | Public / Editor | Read or update announcement bar, trust metrics, contact & SEO |
| `GET` | `/api/admin/overview` | Staff | Dashboard KPIs, entities, activity log, verification queue |

