"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  BookOpen,
  CalendarCheck,
  CreditCard,
  Download,
  FileText,
  LayoutDashboard,
  Loader2,
  LogOut,
  Plus,
  Settings,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import type {
  ActivityLog,
  Article,
  CounsellingBooking,
  Course,
  Lead,
  LeadStatus,
  PaymentRecord,
  SessionUser,
  SiteSettings,
} from "@/lib/types";
import { COURSE_CATEGORY_LABELS, cn, downloadTextFile, formatInr, formatShortDate } from "@/lib/utils";

type Tab = "overview" | "leads" | "courses" | "bookings" | "payments" | "articles" | "settings" | "verify";

interface OverviewPayload {
  kpis: {
    totalLeads: number;
    newLeads: number;
    totalCourses: number;
    registrations: number;
    revenueInr: number;
    counsellingBookings: number;
    assessmentAttempts: number;
    pendingVerifications: number;
  };
  courses: Course[];
  leads: Lead[];
  bookings: CounsellingBooking[];
  payments: PaymentRecord[];
  articles: Article[];
  settings: SiteSettings;
  activity: ActivityLog[];
  verificationQueue: { id: string; type: string; title: string; note: string }[];
  storageMode: string;
  razorpayMode: string;
}

const LEAD_STATUSES: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "ENROLLED", "CLOSED_LOST"];

export function AdminDashboardClient({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  // New Course quick form
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [newCourseFee, setNewCourseFee] = useState("15000");
  const [newCourseDuration, setNewCourseDuration] = useState("6 Months");
  const [newCourseCategory, setNewCourseCategory] = useState<Course["category"]>("CERTIFICATION");

  // New Article form
  const [newArticleTitle, setNewArticleTitle] = useState("");
  const [newArticleExcerpt, setNewArticleExcerpt] = useState("");

  // Settings form
  const [announcementText, setAnnouncementText] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const json = (await res.json()) as OverviewPayload;
      setData(json);
      setAnnouncementText(json.settings.announcement.text);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  async function updateLeadStatus(id: string, status: LeadStatus) {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify(`Lead updated to ${status}`);
      loadData();
    }
  }

  async function createCourse(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newCourseTitle,
        category: newCourseCategory,
        tagline: `Practical faculty-led ${newCourseTitle} program.`,
        duration: newCourseDuration,
        format: "Live Online · Weekend Batches",
        feeInr: Number(newCourseFee) || 15000,
        published: true,
      }),
    });
    if (res.ok) {
      setNewCourseTitle("");
      notify("Course added to catalog");
      loadData();
    } else {
      const err = await res.json();
      notify(err.error || "Unable to add course");
    }
  }

  async function toggleCoursePublished(course: Course) {
    const res = await fetch(`/api/courses/${course.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !course.published }),
    });
    if (res.ok) {
      notify(`${course.title} ${course.published ? "unpublished" : "published"}`);
      loadData();
    }
  }

  async function createArticle(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newArticleTitle,
        excerpt: newArticleExcerpt,
        content: newArticleExcerpt,
        type: "Blog",
        published: true,
      }),
    });
    if (res.ok) {
      setNewArticleTitle("");
      setNewArticleExcerpt("");
      notify("Article published");
      loadData();
    }
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!data) return;
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        announcement: { ...data.settings.announcement, text: announcementText },
      }),
    });
    if (res.ok) {
      notify("Site settings saved");
      loadData();
    }
  }

  function exportLeadsCsv() {
    if (!data) return;
    const rows = [
      ["Name", "Email", "WhatsApp", "City", "Interested In", "Status", "Source", "Created At"].join(","),
      ...data.leads.map((l) =>
        [
          l.fullName,
          l.email,
          l.whatsapp,
          l.city || "",
          l.interestedIn || "",
          l.status,
          l.source,
          l.createdAt,
        ]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ];
    downloadTextFile("nurospark-leads.csv", rows.join("\n"), "text/csv;charset=utf-8");
  }

  const navItems: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "leads", label: "Leads CRM", icon: Users },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "bookings", label: "Bookings", icon: CalendarCheck },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "articles", label: "Resources", icon: FileText },
    { id: "verify", label: "Verification Queue", icon: AlertTriangle },
    { id: "settings", label: "Site Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F0] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#0F1412] text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10">
          <BrandLogo dark />
          <p className="mt-3 text-[11px] uppercase tracking-wider text-white/50">CMS &amp; Operations</p>
        </div>
        <nav className="flex-1 p-3 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer",
                  tab === item.id ? "bg-[#15803D] text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
                {item.id === "verify" && data && data.kpis.pendingVerifications > 0 && (
                  <span className="ml-auto rounded-full bg-amber-400 text-[#0F1412] px-1.5 py-0.5 text-[10px] font-bold">
                    {data.kpis.pendingVerifications}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2 text-xs">
          <p className="text-white/90 font-semibold truncate">{user.name}</p>
          <p className="text-white/50 truncate">{user.role}</p>
          <div className="flex items-center gap-3 pt-1">
            <Link href="/" className="text-[#4ADE80] hover:underline">View Site</Link>
            <button type="button" onClick={logout} className="inline-flex items-center gap-1 text-white/70 hover:text-white cursor-pointer">
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full space-y-6">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#0F1412] text-white px-5 py-3 text-sm font-medium shadow-lg">
            {toast}
          </div>
        )}

        {loading || !data ? (
          <div className="flex items-center justify-center py-24 text-[#526056] gap-2">
            <Loader2 className="h-5 w-5 animate-spin" /> Loading CMS data...
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F1412] capitalize">
                {tab === "verify" ? "Verification Queue" : tab}
              </h1>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-white border border-[#DFE6E0] px-3 py-1 font-semibold text-[#0F1412]">
                  Storage: {data.storageMode}
                </span>
                <span className="rounded-full bg-white border border-[#DFE6E0] px-3 py-1 font-semibold text-[#0F1412]">
                  Razorpay: {data.razorpayMode}
                </span>
              </div>
            </div>

            {tab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Leads", value: data.kpis.totalLeads, sub: `${data.kpis.newLeads} new` },
                    { label: "Published Courses", value: data.kpis.totalCourses, sub: "All tracks" },
                    { label: "Verified Revenue", value: formatInr(data.kpis.revenueInr), sub: `${data.kpis.registrations} paid` },
                    { label: "Pending Audits", value: data.kpis.pendingVerifications, sub: "Verification queue" },
                  ].map((k) => (
                    <div key={k.label} className="rounded-2xl bg-white border border-[#DFE6E0] p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#526056]">{k.label}</p>
                      <p className="font-heading text-2xl font-extrabold text-[#0F1412] mt-2">{k.value}</p>
                      <p className="text-xs text-[#166534] mt-1">{k.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-white border border-[#DFE6E0] p-6 space-y-3">
                  <h2 className="font-heading text-lg font-bold text-[#0F1412]">Recent Activity</h2>
                  <div className="divide-y divide-[#E8EFE9]">
                    {data.activity.slice(0, 8).map((a) => (
                      <div key={a.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                        <div>
                          <span className="font-semibold text-[#0F1412]">{a.actorName}</span>{" "}
                          <span className="text-[#526056]">{a.details}</span>
                        </div>
                        <span className="text-xs text-[#526056]">{formatShortDate(a.createdAt)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "leads" && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={exportLeadsCsv}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1412] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" /> Export CSV
                  </button>
                </div>
                <div className="rounded-2xl bg-white border border-[#DFE6E0] overflow-x-auto">
                  <table className="w-full text-sm text-left min-w-[700px]">
                    <thead className="bg-[#F8FAF8] border-b border-[#DFE6E0] text-xs uppercase text-[#526056]">
                      <tr>
                        <th className="p-4">Name</th>
                        <th className="p-4">Contact</th>
                        <th className="p-4">Interest</th>
                        <th className="p-4">Source</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8EFE9]">
                      {data.leads.map((l) => (
                        <tr key={l.id}>
                          <td className="p-4 font-semibold text-[#0F1412]">{l.fullName}</td>
                          <td className="p-4 text-xs text-[#526056]">
                            <div>{l.email}</div>
                            <div>{l.whatsapp}</div>
                          </td>
                          <td className="p-4 text-xs">{l.interestedIn || "-"}</td>
                          <td className="p-4 text-xs text-[#526056]">{l.source}</td>
                          <td className="p-4">
                            <select
                              value={l.status}
                              onChange={(e) => updateLeadStatus(l.id, e.target.value as LeadStatus)}
                              className="rounded-lg border border-[#D2DDD4] bg-[#F8FAF8] px-2.5 py-1 text-xs font-semibold"
                            >
                              {LEAD_STATUSES.map((st) => (
                                <option key={st} value={st}>{st}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === "courses" && (
              <div className="space-y-6">
                <form onSubmit={createCourse} className="rounded-2xl bg-white border border-[#DFE6E0] p-5 grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold mb-1">New Program Title</label>
                    <input
                      required
                      value={newCourseTitle}
                      onChange={(e) => setNewCourseTitle(e.target.value)}
                      placeholder="e.g., Certificate in Trauma-Informed Practice"
                      className="w-full rounded-xl border border-[#D2DDD4] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category</label>
                    <select
                      value={newCourseCategory}
                      onChange={(e) => setNewCourseCategory(e.target.value as Course["category"])}
                      className="w-full rounded-xl border border-[#D2DDD4] px-3 py-2 text-sm"
                    >
                      <option value="CERTIFICATION">Certification</option>
                      <option value="DIPLOMA">Diploma</option>
                      <option value="MASTERS">Master&apos;s</option>
                      <option value="SHORT_COURSE">Short Course</option>
                      <option value="PROFESSIONAL_DEVELOPMENT">Prof. Dev</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Fee (INR)</label>
                    <input
                      type="number"
                      value={newCourseFee}
                      onChange={(e) => setNewCourseFee(e.target.value)}
                      className="w-full rounded-xl border border-[#D2DDD4] px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1412] text-white px-4 py-2.5 text-xs font-semibold cursor-pointer hover:bg-[#15803D]"
                  >
                    <Plus className="h-4 w-4" /> Add Course
                  </button>
                  <input
                    type="hidden"
                    value={newCourseDuration}
                    onChange={(e) => setNewCourseDuration(e.target.value)}
                  />
                </form>

                <div className="rounded-2xl bg-white border border-[#DFE6E0] overflow-x-auto">
                  <table className="w-full text-sm text-left min-w-[650px]">
                    <thead className="bg-[#F8FAF8] border-b border-[#DFE6E0] text-xs uppercase text-[#526056]">
                      <tr>
                        <th className="p-4">Program</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Fee</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8EFE9]">
                      {data.courses.map((c) => (
                        <tr key={c.id}>
                          <td className="p-4 font-semibold text-[#0F1412]">{c.title}</td>
                          <td className="p-4 text-xs">{COURSE_CATEGORY_LABELS[c.category]}</td>
                          <td className="p-4 font-medium">{formatInr(c.feeInr)}</td>
                          <td className="p-4">
                            <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", c.published ? "bg-[#4ADE80]/25 text-[#14532D]" : "bg-gray-100 text-gray-600")}>
                              {c.published ? "Published" : "Draft"}
                            </span>
                          </td>
                          <td className="p-4">
                            <button
                              type="button"
                              onClick={() => toggleCoursePublished(c)}
                              className="text-xs font-semibold text-[#15803D] hover:underline cursor-pointer"
                            >
                              {c.published ? "Unpublish" : "Publish"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === "bookings" && (
              <div className="rounded-2xl bg-white border border-[#DFE6E0] p-6">
                {data.bookings.length === 0 ? (
                  <p className="text-sm text-[#526056]">No counselling session requests recorded yet.</p>
                ) : (
                  <div className="divide-y divide-[#E8EFE9]">
                    {data.bookings.map((b) => (
                      <div key={b.id} className="py-3.5 flex flex-wrap justify-between gap-2 text-sm">
                        <div>
                          <p className="font-bold text-[#0F1412]">{b.clientName} → {b.counsellorName}</p>
                          <p className="text-xs text-[#526056]">{b.sessionFormat} · {b.preferredDate} at {b.preferredTime} · {b.email}</p>
                        </div>
                        <span className="rounded-full bg-[#EAF5EE] px-3 py-1 text-xs font-semibold text-[#15803D] h-fit">{b.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "payments" && (
              <div className="rounded-2xl bg-white border border-[#DFE6E0] p-6">
                {data.payments.length === 0 ? (
                  <p className="text-sm text-[#526056]">No Razorpay transactions yet. Use a course detail page checkout to test.</p>
                ) : (
                  <div className="divide-y divide-[#E8EFE9]">
                    {data.payments.map((p) => (
                      <div key={p.id} className="py-3.5 flex flex-wrap justify-between gap-2 text-sm">
                        <div>
                          <p className="font-bold text-[#0F1412]">{p.receiptNumber} · {p.courseTitle}</p>
                          <p className="text-xs text-[#526056]">{p.customerName} ({p.customerEmail}) · {p.mode}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#0F1412]">{formatInr(p.amountInr)}</p>
                          <p className="text-xs text-[#166534] font-semibold">{p.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "articles" && (
              <div className="space-y-6">
                <form onSubmit={createArticle} className="rounded-2xl bg-white border border-[#DFE6E0] p-5 space-y-3">
                  <h2 className="font-heading font-bold text-[#0F1412]">Quick Publish Article</h2>
                  <input
                    required
                    placeholder="Article Title"
                    value={newArticleTitle}
                    onChange={(e) => setNewArticleTitle(e.target.value)}
                    className="w-full rounded-xl border border-[#D2DDD4] px-3.5 py-2 text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Excerpt / introductory paragraph..."
                    value={newArticleExcerpt}
                    onChange={(e) => setNewArticleExcerpt(e.target.value)}
                    className="w-full rounded-xl border border-[#D2DDD4] px-3.5 py-2 text-sm"
                  />
                  <button type="submit" className="rounded-xl bg-[#0F1412] px-5 py-2 text-xs font-semibold text-white cursor-pointer">
                    Publish Article
                  </button>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.articles.map((a) => (
                    <div key={a.id} className="rounded-2xl bg-white border border-[#DFE6E0] p-5">
                      <span className="text-xs font-semibold text-[#15803D]">{a.type}</span>
                      <h3 className="font-heading font-bold text-[#0F1412] mt-1">{a.title}</h3>
                      <p className="text-xs text-[#526056] mt-1">{a.excerpt}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "verify" && (
              <div className="rounded-2xl bg-white border border-[#DFE6E0] p-6 space-y-3">
                <p className="text-sm text-[#526056]">
                  Items flagged from the existing NuroSpark site that require administrator confirmation before claiming as verified public facts:
                </p>
                <div className="divide-y divide-[#E8EFE9]">
                  {data.verificationQueue.map((item) => (
                    <div key={`${item.type}-${item.id}`} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 rounded-full px-2 py-0.5">
                          {item.type}
                        </span>
                        <p className="font-heading font-bold text-[#0F1412] mt-1">{item.title}</p>
                        <p className="text-xs text-[#526056]">{item.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "settings" && (
              <form onSubmit={saveSettings} className="rounded-2xl bg-white border border-[#DFE6E0] p-6 space-y-4 max-w-2xl">
                <h2 className="font-heading text-lg font-bold text-[#0F1412]">Announcement Bar</h2>
                <div>
                  <label className="block text-xs font-semibold text-[#0F1412] mb-1">Banner Copy</label>
                  <input
                    value={announcementText}
                    onChange={(e) => setAnnouncementText(e.target.value)}
                    className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-2.5 text-sm"
                  />
                </div>
                <button type="submit" className="rounded-xl bg-[#0F1412] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[#15803D]">
                  Save Settings
                </button>
              </form>
            )}
          </>
        )}
      </main>
    </div>
  );
}

