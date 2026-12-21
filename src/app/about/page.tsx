import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FacultyShowcase } from "@/components/home/FacultyShowcase";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About NuroSpark",
  description:
    "Learn about Neurospark Counselling Services Private Limited, our mission to blend science and compassion in psychology education, and our faculty team.",
};

export default function AboutPage() {
  const store = getStore();

  return (
    <div className="py-12 sm:py-16 bg-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6554C0]">Our Mission</p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#17233B] leading-[1.1] tracking-tight">
              Blending science, empathy, and real-world psychology education.
            </h1>
            <p className="text-[16.5px] leading-relaxed text-[#5D6473]">
              Operated by <strong>{store.settings.contact.legalName}</strong>, NuroSpark exists to close the gap between abstract psychology theory and thoughtful, ethical practice—serving learners across India and international communities alongside confidential counselling services.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/courses" className="inline-flex items-center gap-2 rounded-full bg-[#17233B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6554C0]">
                Explore Programs <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-[#17233B]/20 bg-white px-6 py-3 text-sm font-semibold text-[#17233B]">
                Contact Admissions
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-[#E6E2DA] shadow-lg">
              <Image
                src="/images/hero-psychology.jpg"
                alt="NuroSpark academic mentorship session"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: BookOpenCheck, title: "Applied Curriculum", desc: "Case discussions, role-plays, and culturally grounded frameworks designed for real Indian and global contexts." },
            { icon: HeartHandshake, title: "Human-Centred Ethics", desc: "Clear boundaries distinguishing education, wellness coaching, confidential counselling, and licensed clinical care." },
            { icon: ShieldCheck, title: "Transparent Governance", desc: "Verified records, honest accreditation disclosures, and strict confidentiality for learner and client data." },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-2xl bg-white border border-[#E6E2DA] p-7 space-y-3">
                <div className="h-11 w-11 rounded-xl bg-[#F0EDFA] text-[#6554C0] flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#17233B]">{p.title}</h2>
                <p className="text-[14.5px] leading-relaxed text-[#5D6473]">{p.desc}</p>
              </div>
            );
          })}
        </section>

        <section className="space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6554C0] mb-2">Faculty</p>
            <h2 className="font-heading text-3xl font-bold text-[#17233B]">Meet Our Teaching Faculty</h2>
          </div>
          <FacultyShowcase faculty={store.faculty} />
        </section>
      </div>
    </div>
  );
}

