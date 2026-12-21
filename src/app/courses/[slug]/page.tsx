import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Globe2,
  GraduationCap,
  Layers,
  Users2,
} from "lucide-react";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseCurriculumAndCheckout } from "@/components/courses/CourseCurriculumAndCheckout";
import { COURSE_CATEGORY_LABELS, formatInr } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getStore().courses.find((c) => c.slug === slug);
  if (!course) return { title: "Program Not Found" };
  return {
    title: course.seoTitle || course.title,
    description: course.seoDescription || course.tagline,
    openGraph: {
      title: course.title,
      description: course.tagline,
      images: [{ url: course.imageUrl }],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = getStore();
  const course = store.courses.find((c) => c.slug === slug && c.published);
  if (!course) notFound();

  const courseFaculty = store.faculty.filter((f) => course.facultyIds.includes(f.id));
  const related = store.courses
    .filter((c) => c.published && c.id !== course.id && (c.category === course.category || c.featured))
    .slice(0, 3);

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.tagline,
    provider: {
      "@type": "Organization",
      name: "NuroSpark",
      sameAs: process.env.NEXT_PUBLIC_SITE_URL || "https://www.nurospark.com",
    },
    offers: {
      "@type": "Offer",
      price: course.feeInr,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Hero */}
      <section className="bg-[#17233B] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="[&_nav]:text-white/60 [&_a:hover]:text-white [&_span]:text-white">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Courses", href: "/courses" },
                { label: course.title },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold text-[#8AB9B0]">
                {COURSE_CATEGORY_LABELS[course.category]}
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
                {course.title}
              </h1>
              <p className="text-[17px] leading-relaxed text-white/75 max-w-2xl">
                {course.tagline}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                <div className="rounded-xl bg-white/8 border border-white/10 p-3">
                  <Clock className="h-4 w-4 text-[#8AB9B0] mb-1" />
                  <p className="text-white/60">Duration</p>
                  <p className="font-semibold text-white">{course.duration}</p>
                </div>
                <div className="rounded-xl bg-white/8 border border-white/10 p-3">
                  <Layers className="h-4 w-4 text-[#8AB9B0] mb-1" />
                  <p className="text-white/60">Level</p>
                  <p className="font-semibold text-white">{course.level}</p>
                </div>
                <div className="rounded-xl bg-white/8 border border-white/10 p-3">
                  <Globe2 className="h-4 w-4 text-[#8AB9B0] mb-1" />
                  <p className="text-white/60">Language</p>
                  <p className="font-semibold text-white">{course.language}</p>
                </div>
                <div className="rounded-xl bg-white/8 border border-white/10 p-3">
                  <Calendar className="h-4 w-4 text-[#8AB9B0] mb-1" />
                  <p className="text-white/60">Next Batch</p>
                  <p className="font-semibold text-white truncate">{course.nextBatchDate}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 aspect-[16/10] shadow-2xl">
                <Image
                  src={course.imageUrl}
                  alt={course.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-12">
            {course.needsVerification && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
                <strong>Admissions verification note:</strong> {course.verificationNote || "Confirm latest cohort fees, syllabus, and batch schedule with the admissions desk before registration."}
              </div>
            )}

            <section className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-[#17233B]">Program Overview</h2>
              <p className="text-[15.5px] leading-[1.75] text-[#5D6473]">{course.overview}</p>
              <p className="text-sm font-medium text-[#17233B] pt-1">Format: {course.format}</p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white border border-[#E6E2DA] p-6 space-y-3">
                <h3 className="font-heading text-lg font-bold text-[#17233B] flex items-center gap-2">
                  <Users2 className="h-5 w-5 text-[#6554C0]" /> Who Should Enrol
                </h3>
                <ul className="space-y-2 text-[14px] text-[#5D6473]">
                  {course.whoShouldEnrol.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#3D7B70] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-[#E6E2DA] p-6 space-y-3">
                <h3 className="font-heading text-lg font-bold text-[#17233B] flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-[#6554C0]" /> Eligibility Criteria
                </h3>
                <ul className="space-y-2 text-[14px] text-[#5D6473]">
                  {course.eligibility.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#3D7B70] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#17233B]">Learning Outcomes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {course.outcomes.map((out) => (
                  <div key={out} className="rounded-xl bg-white border border-[#E6E2DA] p-4 flex items-start gap-2.5 text-[14px] text-[#292D36]">
                    <CheckCircle2 className="h-4 w-4 text-[#6554C0] shrink-0 mt-0.5" />
                    <span>{out}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#17233B]">Detailed Curriculum &amp; Fees</h2>
              <CourseCurriculumAndCheckout course={course} />
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white border border-[#E6E2DA] p-6 space-y-2">
                <h3 className="font-heading text-lg font-bold text-[#17233B] flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#3D7B70]" /> Certification Details
                </h3>
                <p className="text-[14px] leading-relaxed text-[#5D6473]">{course.certificationInfo}</p>
              </div>
              <div className="rounded-2xl bg-white border border-[#E6E2DA] p-6 space-y-2">
                <h3 className="font-heading text-lg font-bold text-[#17233B] flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-[#3D7B70]" /> Internship / Applied Practice
                </h3>
                <p className="text-[14px] leading-relaxed text-[#5D6473]">
                  {course.internshipInfo || "Practical assignments, case reflections, and live role-play discussions are embedded into coursework."}
                </p>
              </div>
            </section>

            {courseFaculty.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-[#17233B]">Program Faculty</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {courseFaculty.map((f) => (
                    <div key={f.id} className="rounded-2xl bg-white border border-[#E6E2DA] p-5 flex items-start gap-4">
                      <div className={`h-12 w-12 shrink-0 rounded-xl ${f.accent} text-white font-heading font-bold flex items-center justify-center`}>
                        {f.initials}
                      </div>
                      <div>
                        <p className="font-heading font-bold text-[#17233B]">{f.name}</p>
                        <p className="text-xs font-semibold text-[#6554C0]">{f.qualification}</p>
                        <p className="text-xs text-[#5D6473] mt-1">{f.experienceYears} experience</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {course.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-[#17233B]">Program FAQs</h2>
                <div className="space-y-3">
                  {course.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-2xl bg-white border border-[#E6E2DA] p-5 space-y-1.5">
                      <h3 className="font-heading font-bold text-[#17233B]">{faq.question}</h3>
                      <p className="text-[14px] text-[#5D6473] leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar Enquiry */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl bg-white border border-[#E6E2DA] p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#5D6473]">Indicative Tuition</p>
                <p className="font-heading text-2xl font-extrabold text-[#17233B]">{formatInr(course.feeInr)}</p>
              </div>
              <Link
                href="/courses"
                className="text-xs font-semibold text-[#6554C0] hover:underline"
              >
                Compare →
              </Link>
            </div>
            <EnquiryForm
              compact
              source={`course:${course.slug}`}
              defaultProgram={course.title}
              programs={store.courses.map((c) => ({ title: c.title, slug: c.slug }))}
              ctaLabel="Enquire Now"
            />
          </aside>
        </div>

        {/* Related Courses */}
        <section className="mt-20 pt-14 border-t border-[#E6E2DA] space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#17233B]">Related Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseLd) }}
      />
    </div>
  );
}

