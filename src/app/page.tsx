import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Laptop2,
  MessageSquareHeart,
  Users2,
} from "lucide-react";
import { getStore } from "@/lib/store";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramExplorer } from "@/components/home/ProgramExplorer";
import { FacultyShowcase } from "@/components/home/FacultyShowcase";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { HeroInteractive } from "@/components/home/HeroInteractive";
import { LearningJourneyInteractive } from "@/components/home/LearningJourneyInteractive";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const AUDIENCES = [
  { label: "Psychology Students", desc: "Practical labs & role-plays beyond textbooks", href: "/courses?category=DIPLOMA" },
  { label: "Aspiring Counsellors", desc: "Structured listening, ethics & case formulation", href: "/courses?category=CERTIFICATION" },
  { label: "HR & Working Professionals", desc: "Emotional intelligence & workplace wellbeing", href: "/courses?category=PROFESSIONAL_DEVELOPMENT" },
  { label: "Teachers & Educators", desc: "School counselling & inclusive classrooms", href: "/courses/certificate-in-school-counselling" },
  { label: "Parents & Caregivers", desc: "Developmental insight & calm co-regulation", href: "/courses/diploma-in-child-psychology-and-parenting" },
  { label: "Seeking Counselling", desc: "Confidential 1:1 sessions with specialists", href: "/counselling" },
];

const WHY_ITEMS = [
  { icon: Users2, title: "Expert-Led Learning", desc: "Learn directly from practising clinical, counselling, and developmental psychologists." },
  { icon: BookOpen, title: "Practical Case Studies", desc: "Discussions shaped around real Indian cultural, family, school, and workplace scenarios." },
  { icon: Laptop2, title: "Live Interactive Sessions", desc: "Weekend-friendly live cohorts with recordings for flexible India and global schedules." },
  { icon: Compass, title: "Industry-Relevant Curriculum", desc: "Structured modules introducing CBT, REBT, ACT, DBT skills, and ethical boundaries." },
  { icon: Briefcase, title: "Internship Pathways", desc: "Guided observational and applied training exposure across select cohorts." },
  { icon: GraduationCap, title: "Career Development", desc: "Academic mentorship, role clarity, and self-reflection tools for next steps." },
];

const CAREER_PATHS = [
  { title: "Counselling & Guidance", note: "Schools, colleges, NGOs, and wellness centres" },
  { title: "Child & Family Support", note: "Early-years education and parenting advisory" },
  { title: "HR & People Wellbeing", note: "Organisational culture, L&D, and burnout prevention" },
  { title: "Mental Wellness Coaching", note: "Structured non-clinical coaching and habit facilitation" },
  { title: "Further Academic Study", note: "Foundation for postgraduate & research tracks" },
  { title: "Community Programs", note: "Workshops, psychoeducation, and social impact work" },
];

export default function HomePage() {
  const store = getStore();
  const { settings, courses, faculty, articles, faqs, testimonials } = store;
  const publishedCourses = courses.filter((c) => c.published);
  const featuredFaculty = faculty.filter((f) => f.featured).slice(0, 4);
  const featuredArticles = articles.filter((a) => a.published && a.featured).slice(0, 3);
  const verifiedTestimonials = testimonials.filter((t) => t.verified && t.permissionGranted);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <HeroInteractive programCount={publishedCourses.length} />

      <section className="bg-white border-y border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {settings.trustMetrics.map((metric) => (
              <div key={metric.id} className="space-y-1">
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F1412] tracking-tight">
                  {metric.value}
                </p>
                <p className="text-[14px] font-semibold text-[#232925]">{metric.label}</p>
                <p className="text-[12px] text-[#526056]">{metric.helper}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MarqueeStrip
        variant="dark"
        speedSec={34}
        items={[
          "Counselling Psychology",
          "CBT & REBT Frameworks",
          "Child & Parenting Psychology",
          "Clinical Case Formulation",
          "Positive Psychology",
          "Industrial & Organisational Psychology",
          "School Guidance & SEL",
          "Career Psychometrics",
          "ACT & DBT Skills",
          "Leadership & Emotional Intelligence",
        ]}
      />

      <section className="py-16 sm:py-20 bg-[#F8FAF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Built Around Your Path"
              title="Where are you beginning today?"
              description="Choose a clear path tailored to your academic background, profession, or personal wellbeing goal."
              className="mb-10"
            />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AUDIENCES.map((aud) => (
              <Link
                key={aud.label}
                href={aud.href}
                className="group flex items-start justify-between gap-4 rounded-2xl bg-white border border-[#DFE6E0] p-5 hover:border-[#15803D]/40 hover:bg-[#EAF5EE]/35 transition-all"
              >
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#0F1412] group-hover:text-[#15803D] transition-colors">
                    {aud.label}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#526056]">{aud.desc}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#526056] group-hover:text-[#15803D] shrink-0 mt-1 transition-colors" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white border-t border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Academic Catalog"
              title="Explore Our Programs"
              description="From accessible 3-month foundations to comprehensive 12-month diplomas and a 24-month Master's pathway."
              className="mb-10"
            />
          </Reveal>
          <ProgramExplorer courses={publishedCourses} />
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#F8FAF8] border-t border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Why Choose NuroSpark"
                title="Theory gives context. Guided practice builds capability."
                description="Most psychology education stops at memorising models. Our programs pair clear science with role-plays, case discussions, and ethical reflection."
              />
              <div className="relative rounded-3xl overflow-hidden border border-[#DFE6E0] aspect-[16/10] shadow-md">
                <Image
                  src="/images/workshop-practice.jpg"
                  alt="Structured psychology workbook and study setup"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white border border-[#DFE6E0] p-6 space-y-3 hover:border-[#0F1412]/20 transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#15803D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-[17px] font-bold text-[#0F1412]">{item.title}</h3>
                    <p className="text-[14px] leading-relaxed text-[#526056]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#EAF5EE] border-t border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Your Learning Journey"
            title="Discover → Learn → Practice → Get Certified → Grow"
            description="A calm, structured progression built to move learners from curiosity to confident, ethical application."
            className="mb-14"
          />
          <LearningJourneyInteractive />
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white border-b border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Meet Our Experts"
              title="Learn from practising psychologists and educators"
              description="Faculty profiles sourced from NuroSpark records, with pending reconciliations flagged transparently in the CMS."
            />
            <Link
              href="/counselling"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0F1412] shrink-0"
            >
              Meet All Counsellors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <FacultyShowcase faculty={featuredFaculty} />
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#F8FAF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-[#DFE6E0] overflow-hidden flex flex-col">
              <div className="relative h-60 w-full">
                <Image
                  src="/images/counselling-space.jpg"
                  alt="Calm modern 1:1 counselling room"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#4ADE80]/20 px-3 py-1 text-[11px] font-semibold text-[#14532D]">
                  <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                  Confidential Care Service
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-[#0F1412]">
                  1:1 Professional Counselling
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#526056] flex-1">
                  Connect privately via video, audio, or chat with background-checked mental health professionals for stress, anxiety, parenting, relationships, and life transitions.
                </p>
                <div className="mt-6">
                  <Link
                    href="/counselling"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F1412] px-6 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
                  >
                    Browse Counsellors &amp; Book
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#DFE6E0] overflow-hidden flex flex-col">
              <div className="relative h-60 w-full">
                <Image
                  src="/images/career-growth.jpg"
                  alt="Learner reflecting on psychological assessment report"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EAF5EE] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Educational Self-Reflection
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-[#0F1412]">
                  Interactive Psychological Assessments
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#526056] flex-1">
                  Explore our Career Path Matcher alongside reflective check-ins for stress awareness, sleep balance, and digital wellbeing. Instant results with downloadable summaries and clear non-diagnostic guidance.
                </p>
                <div className="mt-6">
                  <Link
                    href="/assessments"
                    className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#116631] transition-colors"
                  >
                    Take a Guided Check-In
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Career Opportunities"
            title="Where psychology skills can take you"
            description="Training builds transferable insight across education, people leadership, community wellbeing, and further postgraduate study."
            className="mb-10"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAREER_PATHS.map((path, i) => (
              <div key={path.title} className="rounded-2xl bg-[#F8FAF8] border border-[#DFE6E0] p-6">
                <span className="text-xs font-bold text-[#15803D]">0{i + 1}</span>
                <h3 className="mt-2 font-heading text-[18px] font-bold text-[#0F1412]">{path.title}</h3>
                <p className="mt-1.5 text-[14px] text-[#526056]">{path.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MarqueeStrip
        variant="light"
        reverse
        speedSec={30}
        items={[
          "School & College Counsellors",
          "Child & Family Advisors",
          "HR & Workplace Wellbeing",
          "Mental Wellness Coaches",
          "Corporate L&D Trainers",
          "Community Mental Health Educators",
          "Postgraduate Psychology Pathways",
        ]}
      />

      <section className="py-20 bg-[#F8FAF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              eyebrow="Learner Voices"
              title="Student Testimonials"
              description="NuroSpark publishes authentic testimonials strictly with learner permission."
              className="mb-8"
            />
            {verifiedTestimonials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {verifiedTestimonials.map((t) => (
                  <blockquote key={t.id} className="rounded-2xl bg-white border border-[#DFE6E0] p-7">
                    <p className="text-[16px] leading-relaxed text-[#232925]">“{t.quote}”</p>
                    <footer className="mt-5 text-sm">
                      <strong className="text-[#0F1412]">{t.name}</strong>
                      <span className="text-[#526056]"> · {t.courseTitle}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white border border-dashed border-[#D6D1C6] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <p className="font-heading text-[16px] font-bold text-[#0F1412]">
                    Verified learner testimonials are managed in the Admin CMS
                  </p>
                  <p className="text-[14px] text-[#526056]">
                    To uphold authenticity, no fabricated student quotes or stock reviews are displayed here. Administrators can publish consented testimonials directly via the Verification Queue.
                  </p>
                </div>
                <Link
                  href="/admin"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#0F1412]/20 px-5 py-2.5 text-sm font-semibold text-[#0F1412] hover:bg-[#0F1412] hover:text-white transition-colors"
                >
                  Open Verification Queue
                </Link>
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-white border border-[#DFE6E0] p-8 sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#15803D] mb-2">
                Governance &amp; Associations
              </p>
              <h3 className="font-heading text-2xl font-bold text-[#0F1412]">
                Verified Entity &amp; Institutional Records
              </h3>
              <p className="mt-2 text-[14.5px] text-[#526056]">{settings.accreditationNote}</p>
            </div>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {settings.accreditationItems.map((item) => (
                <div key={item.id} className="rounded-xl border border-[#DFE6E0] bg-[#F8FAF8] p-4 space-y-1.5">
                  <span
                    className={
                      item.verified
                        ? "inline-block rounded-full bg-[#4ADE80]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#14532D]"
                        : "inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800"
                    }
                  >
                    {item.verified ? "Verified" : "Pending Audit"}
                  </span>
                  <p className="font-heading text-sm font-bold text-[#0F1412] leading-snug">{item.label}</p>
                  <p className="text-xs text-[#526056] leading-relaxed">{item.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Featured Resources"
              title="Articles, insights & free psychology guides"
              description="Clear, jargon-free reading authored for students, educators, parents, and wellness seekers."
            />
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0F1412] shrink-0"
            >
              Browse All Resources
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col rounded-2xl border border-[#DFE6E0] bg-[#F8FAF8] overflow-hidden hover:bg-white hover:shadow-md transition-all"
              >
                <div className="relative h-44 w-full">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F1412]">
                    {article.type}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#526056]">
                    {article.category} · {article.readTimeMin} min read
                  </p>
                  <h3 className="mt-2 font-heading text-[18px] font-bold text-[#0F1412] leading-snug group-hover:text-[#15803D] transition-colors">
                    <Link href={`/resources/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-2 text-[14px] text-[#526056] leading-relaxed flex-1 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#DFE6E0] text-xs font-medium text-[#526056]">
                    {formatShortDate(article.publishedAt)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="career-guidance" className="py-20 sm:py-24 bg-[#EAF5EE]/65 border-t border-[#DFE6E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow="Free Academic Guidance"
                title="Take the First Step Towards Your Psychology Career."
                description="Tell us a little about your background and goals. Our admissions counsellor will help you compare tracks, eligibility, live timings, and fee options with zero pressure."
              />
              <ul className="space-y-3 pt-2 text-[14.5px] text-[#232925]">
                {[
                  "Honest guidance on certifications vs diplomas vs degrees",
                  "Upcoming live batch schedule & free demo class access",
                  "Transparent clarity on India licensing pathways (RCI vs non-RCI)",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                source="homepage_career_guidance"
                programs={publishedCourses.map((c) => ({ title: c.title, slug: c.slug }))}
                ctaLabel="Get Free Career Guidance"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#F8FAF8]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Clear answers on eligibility, formats, ethics, counselling privacy, and payments."
            className="mb-10"
          />
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </>
  );
}
