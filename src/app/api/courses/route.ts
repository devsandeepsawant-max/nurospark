import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { getStore, logActivity } from "@/lib/store";
import { generateId, slugify } from "@/lib/utils";
import { courseMutationSchema } from "@/lib/validation";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.toLowerCase().trim();
  const includeDrafts = searchParams.get("all") === "true";

  const store = getStore();
  let courses = store.courses;

  if (includeDrafts) {
    const session = await getServerSession();
    if (!hasAdminAccess(session)) {
      courses = courses.filter((c) => c.published);
    }
  } else {
    courses = courses.filter((c) => c.published);
  }

  if (category && category !== "ALL") {
    courses = courses.filter((c) => c.category === category);
  }
  if (q) {
    courses = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.overview.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ courses });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!hasAdminAccess(session, ["SUPER_ADMIN", "EDITOR"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = courseMutationSchema.safeParse({
      ...body,
      feeInr: Number(body.feeInr),
    });
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid course data" }, { status: 400 });
    }

    const store = getStore();
    const slug = slugify(parsed.data.title);
    const now = new Date().toISOString();
    const course = {
      id: generateId("crs"),
      slug: store.courses.some((c) => c.slug === slug) ? `${slug}-${Date.now().toString(36)}` : slug,
      title: parsed.data.title,
      category: parsed.data.category,
      tagline: parsed.data.tagline,
      overview: parsed.data.overview || parsed.data.tagline,
      duration: parsed.data.duration,
      format: parsed.data.format,
      level: parsed.data.level,
      language: "English & Hindi",
      feeInr: parsed.data.feeInr,
      installmentAvailable: Boolean(parsed.data.installmentAvailable),
      featured: Boolean(parsed.data.featured),
      published: parsed.data.published ?? true,
      needsVerification: parsed.data.needsVerification ?? false,
      verificationNote: parsed.data.verificationNote,
      imageUrl: "/images/workshop-practice.jpg",
      eligibility: ["Confirm eligibility criteria in Admin CMS"],
      whoShouldEnrol: ["Aspiring learners and professionals"],
      outcomes: ["Build structured psychology & counselling literacy"],
      curriculum: [
        {
          moduleNumber: "01",
          title: "Core Foundations",
          duration: "Phase 1",
          topics: ["Overview", "Ethics & boundaries", "Applied exercises"],
        },
      ],
      certificationInfo: "NuroSpark Certificate / Diploma upon completion.",
      nextBatchDate: parsed.data.nextBatchDate || "Upcoming batch announced soon",
      facultyIds: [],
      faqs: [],
      createdAt: now,
      updatedAt: now,
    };

    store.courses.unshift(course);
    logActivity(session!.name, "COURSE_CREATED", "Course", course.title);
    return NextResponse.json({ course }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

