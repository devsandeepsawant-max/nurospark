import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { safeWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach NuroSpark admissions and counselling coordinators in Noida, Uttar Pradesh via phone, email, WhatsApp, or enquiry form.",
};

export default function ContactPage() {
  const store = getStore();
  const { contact } = store.settings;

  return (
    <div className="py-12 sm:py-16 bg-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6554C0]">Get in Touch</p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#17233B] tracking-tight">
            We&apos;re here to guide your next step.
          </h1>
          <p className="text-[16.5px] leading-relaxed text-[#5D6473]">
            Have questions about program eligibility, batch timings, university collaborations, corporate workshops, or counselling bookings? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#17233B] text-white p-8 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#8AB9B0] font-semibold">Head Office</p>
                <h2 className="font-heading text-xl font-bold mt-1">{contact.legalName}</h2>
              </div>
              <ul className="space-y-4 text-[14.5px] text-white/80">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#8AB9B0] shrink-0 mt-0.5" />
                  <span>{contact.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-[#8AB9B0] shrink-0" />
                  <div>
                    <a href={`tel:${contact.phonePrimary}`} className="block hover:text-white">{contact.phonePrimary}</a>
                    <a href={`tel:${contact.phoneSecondary}`} className="block hover:text-white">{contact.phoneSecondary}</a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#8AB9B0] shrink-0" />
                  <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#8AB9B0] shrink-0" />
                  <span>{contact.hours}</span>
                </li>
              </ul>

              <a
                href={safeWhatsAppUrl(contact.whatsappNumber, "Hello NuroSpark, I have an enquiry regarding your programs.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3D7B70] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8AB9B0] hover:text-[#17233B] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
            <p className="text-xs text-[#5D6473] px-1">
              Note: Historical listings also reference Sector-02, Noida. Administrators can reconcile the registered office address in Admin → Settings.
            </p>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              source="contact_page"
              showMessage
              programs={store.courses.map((c) => ({ title: c.title, slug: c.slug }))}
              ctaLabel="Send Message"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

