import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { getStore, logActivity } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ settings: getStore().settings });
}

export async function PATCH(req: Request) {
  const session = await getServerSession();
  if (!hasAdminAccess(session, ["SUPER_ADMIN", "EDITOR"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const store = getStore();
    if (body.announcement) {
      store.settings.announcement = {
        ...store.settings.announcement,
        ...body.announcement,
      };
    }
    if (Array.isArray(body.trustMetrics)) {
      store.settings.trustMetrics = body.trustMetrics;
    }
    if (body.contact) {
      store.settings.contact = {
        ...store.settings.contact,
        ...body.contact,
      };
    }
    if (body.seo) {
      store.settings.seo = {
        ...store.settings.seo,
        ...body.seo,
      };
    }
    logActivity(session!.name, "SETTINGS_UPDATED", "SiteSettings", "Updated site settings / trust metrics");
    return NextResponse.json({ settings: store.settings });
  } catch {
    return NextResponse.json({ error: "Invalid settings payload." }, { status: 400 });
  }
}

