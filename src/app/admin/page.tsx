import { redirect } from "next/navigation";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession();
  if (!hasAdminAccess(session)) {
    redirect("/login");
  }
  return <AdminDashboardClient user={session!} />;
}

