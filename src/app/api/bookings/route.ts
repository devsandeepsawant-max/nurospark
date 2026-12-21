import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { checkRateLimit } from "@/lib/integrations";
import { getStore, logActivity } from "@/lib/store";
import { generateId } from "@/lib/utils";
import { bookingSchema } from "@/lib/validation";

export async function GET() {
  const session = await getServerSession();
  if (!hasAdminAccess(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ bookings: getStore().bookings });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`booking:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many booking requests. Please wait." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required booking details." },
        { status: 400 }
      );
    }

    const store = getStore();
    const counsellor = store.counsellors.find((c) => c.id === parsed.data.counsellorId);
    if (!counsellor) {
      return NextResponse.json({ error: "Selected counsellor not found." }, { status: 404 });
    }

    const booking = {
      id: generateId("bk"),
      counsellorId: counsellor.id,
      counsellorName: counsellor.name,
      clientName: parsed.data.clientName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      sessionFormat: parsed.data.sessionFormat,
      preferredDate: parsed.data.preferredDate,
      preferredTime: parsed.data.preferredTime,
      concerns: parsed.data.concerns,
      consentGiven: parsed.data.consentGiven,
      status: "PENDING" as const,
      createdAt: new Date().toISOString(),
    };

    store.bookings.unshift(booking);
    logActivity("Public Booking", "COUNSELLING_BOOKED", "Booking", `${booking.clientName} · ${counsellor.name}`);

    return NextResponse.json(
      {
        booking,
        message: "Your session request has been recorded. Our care coordinator will confirm via WhatsApp or email.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Unable to process booking request." }, { status: 400 });
  }
}

