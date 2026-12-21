import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = { title: "Refund Policy" };

export default function RefundPolicyPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F8FAF8]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Refund Policy" }]} />
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F1412]">Refund &amp; Cancellation Policy</h1>
        <div className="rounded-3xl bg-white border border-[#DFE6E0] p-7 sm:p-10 space-y-5 text-[15px] leading-relaxed text-[#526056]">
          <p>This summary preserves NuroSpark&apos;s published refund terms and should be reviewed by legal counsel prior to production updates.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Digital Courses &amp; Certifications</h2>
          <p>Because certification courses, diploma programs, and downloadable digital resources grant access to intellectual property and learning content, fees are generally <strong className="text-[#0F1412]">non-refundable</strong> once accessed or downloaded.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Medical Emergency Exception</h2>
          <p>Partial refunds (up to 50% of deposited fees, excluding initial non-refundable booking amounts under ₹5,000) may be considered strictly in documented, verifiable medical emergencies.</p>
          <h2 className="font-heading text-lg font-bold text-[#0F1412]">Other Services &amp; Technical Issues</h2>
          <p>For non-digital services or verifiable billing/technical issues, requests must be submitted within 7 days of transaction to <a href="mailto:wecare@nurospark.com" className="text-[#15803D] underline">wecare@nurospark.com</a> with transaction proof.</p>
        </div>
      </div>
    </div>
  );
}

