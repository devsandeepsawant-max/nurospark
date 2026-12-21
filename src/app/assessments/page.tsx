import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AssessmentsClient } from "@/components/assessments/AssessmentsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Psychological Self-Reflection Assessments",
  description:
    "Interactive psychology career matcher and wellbeing self-check tools with instant reflection summaries and downloadable reports.",
};

export default function AssessmentsPage() {
  const assessments = getStore().assessments.filter((a) => a.published);

  return (
    <div className="py-12 sm:py-16 bg-[#F8FAF8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Assessments" }]} />
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#15803D]">
            Guided Self-Reflection
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#0F1412] tracking-tight">
            Psychological Assessments
          </h1>
          <p className="text-[16.5px] leading-relaxed text-[#526056]">
            Thoughtful, interactive check-ins built for educational awareness and career exploration. Complete any check-in anonymously and download a personal summary.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#DFE6E0] p-5 flex items-start gap-3 text-[13.5px] text-[#526056]">
          <ShieldAlert className="h-5 w-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0F1412]">Not a clinical diagnosis:</strong> These tools are strictly educational self-reflection aids. They cannot diagnose medical or psychological conditions. Your anonymous scores are handled respectfully and never sold.
          </p>
        </div>

        <AssessmentsClient assessments={assessments} />
      </div>
    </div>
  );
}

