import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { getStore, getVerificationQueue } from "@/lib/store";

export async function GET() {
  const session = await getServerSession();
  if (!hasAdminAccess(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = getStore();
  const paidPayments = store.payments.filter((p) => p.status === "PAID");
  const totalRevenue = paidPayments.reduce((sum, p) => sum + p.amountInr, 0);
  const newLeadsCount = store.leads.filter((l) => l.status === "NEW").length;

  return NextResponse.json({
    kpis: {
      totalLeads: store.leads.length,
      newLeads: newLeadsCount,
      totalCourses: store.courses.length,
      registrations: paidPayments.length,
      revenueInr: totalRevenue,
      counsellingBookings: store.bookings.length,
      assessmentAttempts: store.attempts.length,
      pendingVerifications: getVerificationQueue().length,
    },
    courses: store.courses,
    faculty: store.faculty,
    counsellors: store.counsellors,
    leads: store.leads,
    bookings: store.bookings,
    payments: store.payments,
    articles: store.articles,
    faqs: store.faqs,
    testimonials: store.testimonials,
    settings: store.settings,
    activity: store.activity.slice(0, 20),
    verificationQueue: getVerificationQueue(),
    storageMode: process.env.DATABASE_URL ? "postgresql" : "preview-memory",
    razorpayMode: process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET ? "live" : "demo",
  });
}

