import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { getStore, logActivity } from "@/lib/store";
import type { LeadStatus } from "@/lib/types";
import { generateId } from "@/lib/utils";

const VALID_STATUSES: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "ENROLLED", "CLOSED_LOST"];

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getServerSession();
  if (!hasAdminAccess(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const store = getStore();
  const lead = store.leads.find((l) => l.id === id);
  if (!lead) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    if (body.status && VALID_STATUSES.includes(body.status)) {
      lead.status = body.status;
    }
    if (typeof body.note === "string" && body.note.trim()) {
      lead.followUpNotes.unshift({
        id: generateId("note"),
        note: body.note.trim(),
        author: session!.name,
        createdAt: new Date().toISOString(),
      });
    }
    lead.updatedAt = new Date().toISOString();
    logActivity(session!.name, "LEAD_UPDATED", "Lead", `${lead.fullName} → ${lead.status}`);
    return NextResponse.json({ lead });
  } catch {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }
}

