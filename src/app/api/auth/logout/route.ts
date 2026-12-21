import { NextResponse } from "next/server";
import { clearSessionCookie, getServerSession } from "@/lib/auth";
import { logActivity } from "@/lib/store";

export async function POST() {
  const session = await getServerSession();
  if (session) {
    logActivity(session.name, "LOGOUT", "Auth", "Signed out");
  }
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}

