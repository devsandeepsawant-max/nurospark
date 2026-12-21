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
  Globe2,
  GraduationCap,
  HeartHandshake,
  Laptop2,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  Users2,
} from "lucide-react";
import { getStore } from "@/lib/store";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramExplorer } from "@/components/home/ProgramExplorer";
import { FacultyShowcase } from "@/components/home/FacultyShowcase";
import { FaqAccordion } from "@/components/home/FaqAccordion";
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

const JOURNEY_STEPS = [
  { step: "01", title: "Discover", desc: "Explore tracks or try our career path self-check to find the right fit." },
  { step: "02", title: "Learn", desc: "Join live faculty-led sessions grounded in evidence-based psychology." },
  { step: "03", title: "Practice", desc: "Build confidence through role-plays, case discussions, and workbooks." },
  { step: "04", title: "Get Certified", desc: "Complete evaluations and earn your NuroSpark certificate or diploma." },
  { step: "05", title: "Grow", desc: "Progress toward school guidance, wellness coaching, HR, or higher study." },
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
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 bg-[#FAF9F6]">
        <div className="absolute inset-0 bg-editorial-dots opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F0EDFA] border border-[#6554C0]/20 px-4 py-1.5 text-[12.5px] font-semibold text-[#17233B]">
                <span className="h-2 w-2 rounded-full bg-[#6554C0]" aria-hidden="true" />
                Practical Psychology Education · India &amp; Global
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#17233B] leading-[1.06] tracking-[-0.032em]">
                Understand Minds.
                <span className="block text-[#6554C0] mt-1">Transform Lives.</span>
              </h1>

              <p className="text-[17px] sm:text-[18px] leading-[1.65] text-[#5D6473] max-w-xl">
                Build practical psychology and counselling skills through expert-led education, real-world learning and professional development.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#17233B] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#6554C0] transition-colors shadow-sm"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#career-guidance"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#D8D3C8] px-7 py-3.5 text-[15px] font-semibold text-[#17233B] hover:border-[#17233B] transition-colors"
                >
                  Book a Free Counselling Call
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-3 text-[13px] font-medium text-[#5D6473]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#3D7B70]" aria-hidden="true" />
                  {publishedCourses.length} Structured Programs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-4 w-4 text-[#3D7B70]" aria-hidden="true" />
                  Live Online &amp; Weekend Friendly
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#3D7B70]" aria-hidden="true" />
                  Ethical, Non-Clinical Clarity
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[28px] overflow-hidden border border-[#E6E2DA] shadow-[0_28px_60px_-24px_rgba(23,35,59,0.22)] bg-white aspect-[16/11]">
                <Image
                  src="/images/hero-psychology.jpg"
                  alt="NuroSpark faculty mentor discussing psychology case studies with learners"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17233B]/30 via-transparent to-transparent" />
              </div>

              <div className="hidden sm:flex items-center gap-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E6E2DA] p-4 shadow-lg absolute -bottom-6 -left-6 max-w-[270px]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0EDFA] text-[#6554C0]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-[#17233B]">Case-Based Cohorts</p>
                  <p className="text-xs text-[#5D6473]">Role-plays grounded in real context</p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 rounded-2xl bg-[#17233B] text-white p-4 shadow-lg absolute -top-5 -right-4">
                <Sparkles className="h-4.5 w-4.5 text-[#8AB9B0]" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-[11px] uppercase tracking-wider text-white/60">Confidential Care</p>
                  <Link href="/counselling" className="text-xs font-semibold hover:text-[#8AB9B0]">
                    1:1 Counselling Available →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-[#E6E2DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {settings.trustMetrics.map((metric) => (
              <div key={metric.id} className="space-y-1">
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#17233B] tracking-tight">
                  {metric.value}
                </p>
                <p className="text-[14px] font-semibold text-[#292D36]">{metric.label}</p>
                <p className="text-[12px] text-[#5D6473]">{metric.helper}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF9F6]">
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
                className="group flex items-start justify-between gap-4 rounded-2xl bg-white border border-[#E6E2DA] p-5 hover:border-[#6554C0]/40 hover:bg-[#F0EDFA]/35 transition-all"
              >
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#17233B] group-hover:text-[#6554C0] transition-colors">
                    {aud.label}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#5D6473]">{aud.desc}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#5D6473] group-hover:text-[#6554C0] shrink-0 mt-1 transition-colors" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white border-t border-[#E6E2DA]">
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

      <section className="py-20 sm:py-24 bg-[#FAF9F6] border-t border-[#E6E2DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Why Choose NuroSpark"
                title="Theory gives context. Guided practice builds capability."
                description="Most psychology education stops at memorising models. Our programs pair clear science with role-plays, case discussions, and ethical reflection."
              />
              <div className="relative rounded-3xl overflow-hidden border border-[#E6E2DA] aspect-[16/10] shadow-md">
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
                    className="rounded-2xl bg-white border border-[#E6E2DA] p-6 space-y-3 hover:border-[#17233B]/20 transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0EDFA] text-[#6554C0]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-[17px] font-bold text-[#17233B]">{item.title}</h3>
                    <p className="text-[14px] leading-relaxed text-[#5D6473]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#17233B] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            align="center"
            eyebrow="Your Learning Journey"
            title="Discover → Learn → Practice → Get Certified → Grow"
            description="A calm, structured progression built to move learners from curiosity to confident, ethical application."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {JOURNEY_STEPS.map((item) => (
              <div key={item.step} className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 space-y-3">
                <span className="font-heading text-xs font-bold tracking-[0.16em] text-[#8AB9B0]">{item.step}</span>
                <h3 className="font-heading text-[19px] font-bold text-white">{item.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-white/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white border-b border-[#E6E2DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Meet Our Experts"
              title="Learn from practising psychologists and educators"
              description="Faculty profiles sourced from NuroSpark records, with pending reconciliations flagged transparently in the CMS."
            />
            <Link
              href="/counselling"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6554C0] hover:text-[#17233B] shrink-0"
            >
              Meet All Counsellors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <FacultyShowcase faculty={featuredFaculty} />
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-[#E6E2DA] overflow-hidden flex flex-col">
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
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#8AB9B0]/20 px-3 py-1 text-[11px] font-semibold text-[#2A5E55]">
                  <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                  Confidential Care Service
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-[#17233B]">
                  1:1 Professional Counselling
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5D6473] flex-1">
                  Connect privately via video, audio, or chat with background-checked mental health professionals for stress, anxiety, parenting, relationships, and life transitions.
                </p>
                <div className="mt-6">
                  <Link
                    href="/counselling"
                    className="inline-flex items-center gap-2 rounded-full bg-[#17233B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3D7B70] transition-colors"
                  >
                    Browse Counsellors &amp; Book
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#E6E2DA] overflow-hidden flex flex-col">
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
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F0EDFA] px-3 py-1 text-[11px] font-semibold text-[#6554C0]">
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Educational Self-Reflection
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-[#17233B]">
                  Interactive Psychological Assessments
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5D6473] flex-1">
                  Explore our Career Path Matcher alongside reflective check-ins for stress awareness, sleep balance, and digital wellbeing. Instant results with downloadable summaries and clear non-diagnostic guidance.
                </p>
                <div className="mt-6">
                  <Link
                    href="/assessments"
                    className="inline-flex items-center gap-2 rounded-full bg-[#6554C0] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5242AB] transition-colors"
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

      <section className="py-20 bg-white border-y border-[#E6E2DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Career Opportunities"
            title="Where psychology skills can take you"
            description="Training builds transferable insight across education, people leadership, community wellbeing, and further postgraduate study."
            className="mb-10"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAREER_PATHS.map((path, i) => (
              <div key={path.title} className="rounded-2xl bg-[#FAF9F6] border border-[#E6E2DA] p-6">
                <span className="text-xs font-bold text-[#6554C0]">0{i + 1}</span>
                <h3 className="mt-2 font-heading text-[18px] font-bold text-[#17233B]">{path.title}</h3>
                <p className="mt-1.5 text-[14px] text-[#5D6473]">{path.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FAF9F6]">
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
                  <blockquote key={t.id} className="rounded-2xl bg-white border border-[#E6E2DA] p-7">
                    <p className="text-[16px] leading-relaxed text-[#292D36]">“{t.quote}”</p>
                    <footer className="mt-5 text-sm">
                      <strong className="text-[#17233B]">{t.name}</strong>
                      <span className="text-[#5D6473]"> · {t.courseTitle}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white border border-dashed border-[#D6D1C6] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <p className="font-heading text-[16px] font-bold text-[#17233B]">
                    Verified learner testimonials are managed in the Admin CMS
                  </p>
                  <p className="text-[14px] text-[#5D6473]">
                    To uphold authenticity, no fabricated student quotes or stock reviews are displayed here. Administrators can publish consented testimonials directly via the Verification Queue.
                  </p>
                </div>
                <Link
                  href="/admin"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#17233B]/20 px-5 py-2.5 text-sm font-semibold text-[#17233B] hover:bg-[#17233B] hover:text-white transition-colors"
                >
                  Open Verification Queue
                </Link>
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-white border border-[#E6E2DA] p-8 sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6554C0] mb-2">
                Governance &amp; Associations
              </p>
              <h3 className="font-heading text-2xl font-bold text-[#17233B]">
                Verified Entity &amp; Institutional Records
              </h3>
              <p className="mt-2 text-[14.5px] text-[#5D6473]">{settings.accreditationNote}</p>
            </div>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {settings.accreditationItems.map((item) => (
                <div key={item.id} className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4 space-y-1.5">
                  <span
                    className={
                      item.verified
                        ? "inline-block rounded-full bg-[#8AB9B0]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2A5E55]"
                        : "inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800"
                    }
                  >
                    {item.verified ? "Verified" : "Pending Audit"}
                  </span>
                  <p className="font-heading text-sm font-bold text-[#17233B] leading-snug">{item.label}</p>
                  <p className="text-xs text-[#5D6473] leading-relaxed">{item.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-[#E6E2DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Featured Resources"
              title="Articles, insights & free psychology guides"
              description="Clear, jargon-free reading authored for students, educators, parents, and wellness seekers."
            />
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6554C0] hover:text-[#17233B] shrink-0"
            >
              Browse All Resources
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col rounded-2xl border border-[#E6E2DA] bg-[#FAF9F6] overflow-hidden hover:bg-white hover:shadow-md transition-all"
              >
                <div className="relative h-44 w-full">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#17233B]">
                    {article.type}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#5D6473]">
                    {article.category} · {article.readTimeMin} min read
                  </p>
                  <h3 className="mt-2 font-heading text-[18px] font-bold text-[#17233B] leading-snug group-hover:text-[#6554C0] transition-colors">
                    <Link href={`/resources/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-2 text-[14px] text-[#5D6473] leading-relaxed flex-1 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#E6E2DA] text-xs font-medium text-[#5D6473]">
                    {formatShortDate(article.publishedAt)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="career-guidance" className="py-20 sm:py-24 bg-[#F0EDFA]/65 border-t border-[#E6E2DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow="Free Academic Guidance"
                title="Take the First Step Towards Your Psychology Career."
                description="Tell us a little about your background and goals. Our admissions counsellor will help you compare tracks, eligibility, live timings, and fee options with zero pressure."
              />
              <ul className="space-y-3 pt-2 text-[14.5px] text-[#292D36]">
                {[
                  "Honest guidance on certifications vs diplomas vs degrees",
                  "Upcoming live batch schedule & free demo class access",
                  "Transparent clarity on India licensing pathways (RCI vs non-RCI)",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-[#3D7B70] shrink-0 mt-0.5" aria-hidden="true" />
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

      <section className="py-20 sm:py-24 bg-[#FAF9F6]">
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
