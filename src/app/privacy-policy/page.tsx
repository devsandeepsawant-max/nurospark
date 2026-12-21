import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NuroSpark protects personal, enquiry, payment, and sensitive counselling data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#FAF9F6]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#17233B]">Privacy Policy</h1>
        <div className="rounded-3xl bg-white border border-[#E6E2DA] p-7 sm:p-10 space-y-5 text-[15px] leading-relaxed text-[#5D6473]">
          <p>
            <strong className="text-[#17233B]">Neurospark Counselling Services Private Limited (NuroSpark)</strong> respects your privacy and handles personal and sensitive mental health information with strict confidentiality.
          </p>
          <h2 className="font-heading text-lg font-bold text-[#17233B]">1. Information We Collect</h2>
          <p>We collect details you voluntarily provide through enquiry forms, course registrations, counselling bookings, and optional assessment submissions (such as name, email, phone/WhatsApp number, city, and educational background).</p>
          <h2 className="font-heading text-lg font-bold text-[#17233B]">2. Sensitive Counselling &amp; Assessment Data</h2>
          <p>Information shared during counselling inquiries or sessions is kept strictly confidential. Self-reflection assessments may be completed anonymously without providing contact details. We do not sell, rent, or trade personal data to third parties.</p>
          <h2 className="font-heading text-lg font-bold text-[#17233B]">3. Security &amp; Payments</h2>
          <p>Online payments are processed securely through Razorpay using server-side HMAC-SHA256 signature verification. Private API credentials and payment secrets are never exposed on the client browser.</p>
          <h2 className="font-heading text-lg font-bold text-[#17233B]">4. Your Choices</h2>
          <p>You may request access, correction, or deletion of your enquiry data by emailing <a href="mailto:wecare@nurospark.com" className="text-[#6554C0] underline">wecare@nurospark.com</a>.</p>
        </div>
      </div>
    </div>
  );
}

