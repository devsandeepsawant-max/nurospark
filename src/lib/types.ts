export type UserRole = "SUPER_ADMIN" | "EDITOR" | "COUNSELLOR_MANAGER" | "STUDENT";

export type CourseCategory =
  | "CERTIFICATION"
  | "DIPLOMA"
  | "MASTERS"
  | "SHORT_COURSE"
  | "PROFESSIONAL_DEVELOPMENT";

export type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "ENROLLED" | "CLOSED_LOST";
export type PaymentStatus = "CREATED" | "PAID" | "FAILED" | "REFUNDED" | "PARTIALLY_REFUNDED";
export type BookingStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export interface CurriculumModule {
  moduleNumber: string;
  title: string;
  duration: string;
  topics: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  sortOrder: number;
  published: boolean;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  category: CourseCategory;
  tagline: string;
  overview: string;
  duration: string;
  format: string;
  level: string;
  language: string;
  feeInr: number;
  installmentAvailable: boolean;
  installmentNote?: string;
  featured: boolean;
  published: boolean;
  needsVerification: boolean;
  verificationNote?: string;
  imageUrl: string;
  eligibility: string[];
  whoShouldEnrol: string[];
  outcomes: string[];
  curriculum: CurriculumModule[];
  certificationInfo: string;
  internshipInfo?: string;
  nextBatchDate: string;
  seoTitle?: string;
  seoDescription?: string;
  facultyIds: string[];
  faqs: { question: string; answer: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface Faculty {
  id: string;
  slug: string;
  name: string;
  role: string;
  qualification: string;
  specialisation: string;
  experienceYears: string;
  bio: string;
  featured: boolean;
  needsVerification: boolean;
  verificationNote?: string;
  initials: string;
  accent: string;
}

export interface Counsellor {
  id: string;
  slug: string;
  name: string;
  title: string;
  qualifications: string;
  specialisations: string[];
  languages: string[];
  experienceYears: string;
  sessionFormats: ("Video Call" | "Audio Call" | "Chat")[];
  feeInr: number;
  bio: string;
  availability: string[];
  initials: string;
  accent: string;
  isActive: boolean;
  needsVerification?: boolean;
}

export interface CounsellingBooking {
  id: string;
  counsellorId: string;
  counsellorName: string;
  clientName: string;
  email: string;
  phone: string;
  sessionFormat: string;
  preferredDate: string;
  preferredTime: string;
  concerns?: string;
  consentGiven: boolean;
  status: BookingStatus;
  createdAt: string;
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  options: { label: string; score: number; trait?: string }[];
}

export interface AssessmentBand {
  min: number;
  max: number;
  label: string;
  tone: "calm" | "moderate" | "elevated";
  summary: string;
  recommendations: string[];
  suggestedCourseSlug?: string;
}

export interface Assessment {
  id: string;
  slug: string;
  title: string;
  category: string;
  durationMin: number;
  summary: string;
  purpose: string;
  limitations: string;
  questions: AssessmentQuestion[];
  bands: AssessmentBand[];
  isCareerMatcher?: boolean;
  published: boolean;
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  assessmentTitle: string;
  score: number;
  maxScore: number;
  bandLabel: string;
  leadName?: string;
  leadEmail?: string;
  consentGiven: boolean;
  createdAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  type: "Blog" | "eBook" | "Guide" | "Video" | "News";
  authorName: string;
  authorRole: string;
  readTimeMin: number;
  tags: string[];
  imageUrl: string;
  downloadLabel?: string;
  featured: boolean;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  courseTitle: string;
  quote: string;
  permissionGranted: boolean;
  verified: boolean;
}

export interface FollowUpNote {
  id: string;
  note: string;
  author: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  whatsapp: string;
  city?: string;
  interestedIn?: string;
  background?: string;
  message?: string;
  source: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  consentGiven: boolean;
  status: LeadStatus;
  followUpNotes: FollowUpNote[];
  crmSyncedAt?: string;
  crmProvider?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  courseId?: string;
  courseTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  amountInr: number;
  paymentPlan: "FULL" | "INSTALLMENT";
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  receiptNumber: string;
  status: PaymentStatus;
  mode: "live" | "demo";
  createdAt: string;
}

export interface TrustMetric {
  id: string;
  label: string;
  value: string;
  helper: string;
  verified: boolean;
}

export interface AnnouncementSettings {
  enabled: boolean;
  badge: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface SiteSettings {
  announcement: AnnouncementSettings;
  trustMetrics: TrustMetric[];
  accreditationNote: string;
  accreditationItems: {
    id: string;
    label: string;
    status: string;
    verified: boolean;
  }[];
  contact: {
    legalName: string;
    email: string;
    phonePrimary: string;
    phoneSecondary: string;
    whatsappNumber: string;
    address: string;
    hours: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
  };
}

export interface ActivityLog {
  id: string;
  actorName: string;
  action: string;
  entity: string;
  details: string;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

