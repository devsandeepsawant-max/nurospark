import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F8FAF8]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]} />
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F1412]">Educational &amp; Clinical Disclaimer</h1>
        <div className="rounded-3xl bg-white border border-[#DFE6E0] p-7 sm:p-10 space-y-5 text-[15px] leading-relaxed text-[#526056]">
          <p>All articles, videos, free eBooks, certification courses, diploma programs, and self-reflection assessments on NuroSpark are provided solely for <strong className="text-[#0F1412]">educational and informational purposes</strong>.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Not Medical Advice or Diagnosis</h2>
          <p>Website content and online assessments do not constitute medical diagnosis, psychiatric advice, or emergency treatment. Always consult a qualified physician or licensed mental health practitioner for medical or clinical concerns.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Licensure Clarification (India)</h2>
          <p>Short-term certificates and non-statutory diplomas build foundational knowledge and applied skills; they do not confer Rehabilitation Council of India (RCI) clinical psychologist licensure.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Emergency Support</h2>
          <p>If you or someone you know is in immediate distress or crisis in India, call <strong className="text-[#0F1412]">Tele-MANAS at 14416</strong> or <strong className="text-[#0F1412]">112</strong> immediately.</p>
        </div>
      </div>
    </div>
  );
}

