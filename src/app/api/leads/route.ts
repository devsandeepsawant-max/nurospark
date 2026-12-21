import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { checkRateLimit, dispatchLeadToCrm, sendLeadEmailNotification } from "@/lib/integrations";
import { getStore, logActivity } from "@/lib/store";
import type { Lead } from "@/lib/types";
import { generateId } from "@/lib/utils";
import { leadSchema } from "@/lib/validation";

export async function GET() {
  const session = await getServerSession();
  if (!hasAdminAccess(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = getStore();
  return NextResponse.json({ leads: store.leads });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`lead:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many submissions. Please try again shortly." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check the form fields." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const lead: Lead = {
      id: generateId("lead"),
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      whatsapp: parsed.data.whatsapp,
      city: parsed.data.city,
      interestedIn: parsed.data.interestedIn,
      background: parsed.data.background,
      message: parsed.data.message,
      source: parsed.data.source,
      utmSource: parsed.data.utmSource,
      utmMedium: parsed.data.utmMedium,
      utmCampaign: parsed.data.utmCampaign,
      consentGiven: parsed.data.consentGiven,
      status: "NEW",
      followUpNotes: [],
      createdAt: now,
      updatedAt: now,
    };

    const store = getStore();
    store.leads.unshift(lead);
    logActivity("Public Form", "LEAD_CREATED", "Lead", `${lead.fullName} · ${lead.interestedIn || lead.source}`);

    // Dispatch asynchronously to configured CRM and email providers (server-side only)
    const [crmResult] = await Promise.all([
      dispatchLeadToCrm(lead),
      sendLeadEmailNotification(lead),
    ]);

    if (crmResult.synced) {
      lead.crmSyncedAt = new Date().toISOString();
      lead.crmProvider = crmResult.provider;
    }

    return NextResponse.json(
      {
        leadId: lead.id,
        message: "Thank you. Our academic counsellor will connect with you shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Unable to save your enquiry." }, { status: 400 });
  }
}

