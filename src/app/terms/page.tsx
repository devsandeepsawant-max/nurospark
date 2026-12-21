import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F8FAF8]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]} />
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F1412]">Terms of Use</h1>
        <div className="rounded-3xl bg-white border border-[#DFE6E0] p-7 sm:p-10 space-y-5 text-[15px] leading-relaxed text-[#526056]">
          <p>By accessing NuroSpark (&ldquo;Neurospark Counselling Services Private Limited&rdquo;), you agree to use educational resources, assessments, and counselling booking tools responsibly and lawfully.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Educational Content &amp; Intellectual Property</h2>
          <p>Course materials, syllabi, videos, and eBooks are provided for enrolled personal learning and may not be redistributed or resold without written consent.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Program Terms &amp; Accuracy</h2>
          <p>Cohort dates, fee structures, and university collaboration terms are subject to confirmation at admissions. Always refer to your official enrolment confirmation for binding terms.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Contact</h2>
          <p>Questions may be directed to <a href="mailto:wecare@nurospark.com" className="text-[#15803D] underline">wecare@nurospark.com</a>.</p>
        </div>
      </div>
    </div>
  );
}

