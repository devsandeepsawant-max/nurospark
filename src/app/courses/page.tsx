import type { Metadata } from "next";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CourseCatalogClient } from "@/components/courses/CourseCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Psychology Courses & Programs",
  description:
    "Explore NuroSpark certification, diploma, short course, professional development, and Master's psychology programs.",
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const courses = getStore().courses.filter((c) => c.published);

  return (
    <div className="py-12 sm:py-16 bg-[#F8FAF8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Courses & Programs" }]} />
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#15803D]">
            NuroSpark Catalog
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#0F1412] tracking-tight">
            Courses &amp; Programs
          </h1>
          <p className="text-[16.5px] leading-relaxed text-[#526056]">
            Practical, faculty-led psychology programs built for students, aspiring counsellors, educators, parents, HR leaders, and lifelong learners. Compare up to 3 programs side-by-side.
          </p>
        </div>

        <CourseCatalogClient courses={courses} initialCategory={sp.category} />

        <p className="text-xs text-[#526056] pt-2">
          * Indicative fees and upcoming batch dates are editable by administrators in the CMS. NuroSpark certifications and diplomas offer practical education and do not confer statutory RCI clinical psychologist licensure.
        </p>
      </div>
    </div>
  );
}

