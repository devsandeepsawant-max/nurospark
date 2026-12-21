import { z } from "zod";

export const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  whatsapp: z
    .string()
    .trim()
    .min(8, "Please enter a valid WhatsApp / phone number")
    .max(20),
  city: z.string().trim().max(80).optional(),
  interestedIn: z.string().trim().max(160).optional(),
  background: z.string().trim().max(160).optional(),
  message: z.string().trim().max(1500).optional(),
  source: z.string().trim().max(80).default("website"),
  utmSource: z.string().trim().max(100).optional(),
  utmMedium: z.string().trim().max(100).optional(),
  utmCampaign: z.string().trim().max(100).optional(),
  consentGiven: z.boolean().refine((v) => v === true, {
    message: "Please agree to be contacted regarding your enquiry",
  }),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")), // honeypot
});

export const bookingSchema = z.object({
  counsellorId: z.string().min(1),
  clientName: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(160),
  phone: z.string().trim().min(8, "Please enter a valid phone number").max(20),
  sessionFormat: z.enum(["Video Call", "Audio Call", "Chat"]),
  preferredDate: z.string().trim().min(4, "Please choose a preferred date"),
  preferredTime: z.string().trim().min(3, "Please choose a time slot"),
  concerns: z.string().trim().max(1000).optional(),
  consentGiven: z.boolean().refine((v) => v === true, {
    message: "Please confirm you understand counselling booking guidelines",
  }),
});

export const assessmentSubmitSchema = z.object({
  assessmentId: z.string().min(1),
  answers: z.array(z.number().min(0).max(10)).min(1),
  leadName: z.string().trim().max(120).optional(),
  leadEmail: z.string().trim().email().optional().or(z.literal("")),
  consentGiven: z.boolean().optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(4, "Enter your password"),
});

export const courseMutationSchema = z.object({
  title: z.string().trim().min(3).max(180),
  category: z.enum(["CERTIFICATION", "DIPLOMA", "MASTERS", "SHORT_COURSE", "PROFESSIONAL_DEVELOPMENT"]),
  tagline: z.string().trim().min(5).max(300),
  overview: z.string().trim().min(10).max(4000).optional(),
  duration: z.string().trim().min(2).max(80),
  format: z.string().trim().min(2).max(120),
  level: z.string().trim().min(2).max(80).default("Beginner to Intermediate"),
  feeInr: z.number().int().min(0).max(1000000),
  installmentAvailable: z.boolean().optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  nextBatchDate: z.string().trim().max(80).optional(),
  needsVerification: z.boolean().optional(),
  verificationNote: z.string().trim().max(400).optional(),
});

export const paymentOrderSchema = z.object({
  courseId: z.string().min(1),
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().trim().email().max(160),
  customerPhone: z.string().trim().min(8).max(20),
  paymentPlan: z.enum(["FULL", "INSTALLMENT"]).default("FULL"),
});

export const paymentVerifySchema = z.object({
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

