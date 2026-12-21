import { NextResponse } from "next/server";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import { checkRateLimit } from "@/lib/integrations";
import { getStore, logActivity } from "@/lib/store";
import { loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`login:${ip}`, 12, 60_000)) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid credentials" }, { status: 400 });
    }

    const store = getStore();
    const user = store.users.find((u) => u.email === parsed.data.email.toLowerCase());
    if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const sessionUser = { id: user.id, email: user.email, name: user.name, role: user.role };
    await setSessionCookie(sessionUser);
    logActivity(user.name, "LOGIN", "Auth", `Signed in as ${user.role}`);
    return NextResponse.json({ user: sessionUser });
  } catch {
    return NextResponse.json({ error: "Unable to process sign-in request" }, { status: 400 });
  }
}

