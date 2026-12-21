import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { getStore, logActivity } from "@/lib/store";

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const store = getStore();
  const course = store.courses.find((c) => c.id === id || c.slug === id);
  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }
  return NextResponse.json({ course });
}

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getServerSession();
  if (!hasAdminAccess(session, ["SUPER_ADMIN", "EDITOR"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const store = getStore();
  const course = store.courses.find((c) => c.id === id);
  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    if (typeof body.title === "string" && body.title.trim()) course.title = body.title.trim();
    if (typeof body.tagline === "string") course.tagline = body.tagline.trim();
    if (typeof body.duration === "string") course.duration = body.duration.trim();
    if (typeof body.format === "string") course.format = body.format.trim();
    if (typeof body.nextBatchDate === "string") course.nextBatchDate = body.nextBatchDate.trim();
    if (typeof body.feeInr === "number" && Number.isFinite(body.feeInr) && body.feeInr >= 0) {
      course.feeInr = Math.round(body.feeInr);
    }
    if (typeof body.published === "boolean") course.published = body.published;
    if (typeof body.featured === "boolean") course.featured = body.featured;
    if (typeof body.needsVerification === "boolean") course.needsVerification = body.needsVerification;
    if (typeof body.installmentAvailable === "boolean") {
      course.installmentAvailable = body.installmentAvailable;
    }
    course.updatedAt = new Date().toISOString();

    logActivity(session!.name, "COURSE_UPDATED", "Course", course.title);
    return NextResponse.json({ course });
  } catch {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getServerSession();
  if (!hasAdminAccess(session, ["SUPER_ADMIN"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const store = getStore();
  const idx = store.courses.findIndex((c) => c.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }
  const [removed] = store.courses.splice(idx, 1);
  logActivity(session!.name, "COURSE_DELETED", "Course", removed.title);
  return NextResponse.json({ ok: true });
}

