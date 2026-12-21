import { hashPassword } from "./auth";
import {
  SEED_ACTIVITY,
  SEED_ARTICLES,
  SEED_ASSESSMENTS,
  SEED_COUNSELLORS,
  SEED_COURSES,
  SEED_FAQS,
  SEED_FACULTY,
  SEED_LEADS,
  SEED_PAYMENTS,
  SEED_SETTINGS,
  SEED_TESTIMONIALS,
} from "./seed-data";
import type {
  ActivityLog,
  Article,
  Assessment,
  AssessmentAttempt,
  CounsellingBooking,
  Counsellor,
  Course,
  FAQItem,
  Faculty,
  Lead,
  PaymentRecord,
  SiteSettings,
  Testimonial,
  UserRole,
} from "./types";
import { generateId } from "./utils";

interface StoredUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  passwordHash: string;
}

interface DataStore {
  settings: SiteSettings;
  courses: Course[];
  faculty: Faculty[];
  counsellors: Counsellor[];
  bookings: CounsellingBooking[];
  assessments: Assessment[];
  attempts: AssessmentAttempt[];
  articles: Article[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
  leads: Lead[];
  payments: PaymentRecord[];
  activity: ActivityLog[];
  users: StoredUser[];
}

declare global {
  var __nurosparkStore: DataStore | undefined;
}

function createInitialStore(): DataStore {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@nurospark.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "NuroSpark@Admin2026";

  return {
    settings: structuredClone(SEED_SETTINGS),
    courses: structuredClone(SEED_COURSES),
    faculty: structuredClone(SEED_FACULTY),
    counsellors: structuredClone(SEED_COUNSELLORS),
    bookings: [],
    assessments: structuredClone(SEED_ASSESSMENTS),
    attempts: [],
    articles: structuredClone(SEED_ARTICLES),
    testimonials: structuredClone(SEED_TESTIMONIALS),
    faqs: structuredClone(SEED_FAQS),
    leads: structuredClone(SEED_LEADS),
    payments: structuredClone(SEED_PAYMENTS),
    activity: structuredClone(SEED_ACTIVITY),
    users: [
      {
        id: "usr_admin",
        email: adminEmail,
        name: "NuroSpark Administrator",
        role: "SUPER_ADMIN",
        passwordHash: hashPassword(adminPassword),
      },
      {
        id: "usr_editor",
        email: "editor@nurospark.com",
        name: "Content Editor",
        role: "EDITOR",
        passwordHash: hashPassword(adminPassword),
      },
    ],
  };
}

/**
 * Runtime store backed by process memory when DATABASE_URL is not attached.
 * Swap individual methods to Prisma Client (`prisma/schema.prisma`) when connecting PostgreSQL.
 */
export function getStore(): DataStore {
  if (!globalThis.__nurosparkStore) {
    globalThis.__nurosparkStore = createInitialStore();
  }
  return globalThis.__nurosparkStore;
}

export function logActivity(actorName: string, action: string, entity: string, details: string) {
  const store = getStore();
  store.activity.unshift({
    id: generateId("act"),
    actorName,
    action,
    entity,
    details,
    createdAt: new Date().toISOString(),
  });
  if (store.activity.length > 100) {
    store.activity.length = 100;
  }
}

export function getVerificationQueue() {
  const store = getStore();
  const items: { id: string; type: string; title: string; note: string }[] = [];

  for (const m of store.settings.trustMetrics) {
    if (!m.verified) {
      items.push({
        id: m.id,
        type: "Trust Metric",
        title: m.label,
        note: m.helper,
      });
    }
  }
  for (const a of store.settings.accreditationItems) {
    if (!a.verified) {
      items.push({
        id: a.id,
        type: "Accreditation / Association",
        title: a.label,
        note: a.status,
      });
    }
  }
  for (const f of store.faculty) {
    if (f.needsVerification) {
      items.push({
        id: f.id,
        type: "Faculty Profile",
        title: f.name,
        note: f.verificationNote || "Verify name and credential details",
      });
    }
  }
  for (const c of store.counsellors) {
    if (c.needsVerification) {
      items.push({
        id: c.id,
        type: "Counsellor Profile",
        title: c.name,
        note: "Confirm formal degree, licensing status, and consultation fee",
      });
    }
  }
  for (const crs of store.courses) {
    if (crs.needsVerification) {
      items.push({
        id: crs.id,
        type: "Course Fee / Batch",
        title: crs.title,
        note: crs.verificationNote || "Confirm current fee, installment schedule, and upcoming batch date",
      });
    }
  }
  for (const t of store.testimonials) {
    if (!t.verified) {
      items.push({
        id: t.id,
        type: "Testimonial",
        title: t.courseTitle,
        note: "Attach signed student consent and verified review quote",
      });
    }
  }
  return items;
}

