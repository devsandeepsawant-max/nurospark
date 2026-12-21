import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { SiteSettings } from "@/lib/types";

export function Footer({ contact }: { contact: SiteSettings["contact"] }) {
  return (
    <footer className="bg-[#17233B] text-white/85 pt-16 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo dark />
            <p className="text-[14px] leading-relaxed text-white/70 max-w-sm">
              Practical psychology education, structured counselling training, confidential therapy sessions, and guided self-reflection tools designed for India and global learners.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3.5 py-1.5 text-xs text-[#8AB9B0]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {contact.legalName}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Platform</h3>
            <ul className="space-y-2.5 text-[14px]">
              {[
                { label: "About Us", href: "/about" },
                { label: "All Programs", href: "/courses" },
                { label: "Counselling", href: "/counselling" },
                { label: "Assessments", href: "/assessments" },
                { label: "Resources & Blogs", href: "/resources" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Program Tracks</h3>
            <ul className="space-y-2.5 text-[14px]">
              {[
                { label: "Certification Courses", href: "/courses?category=CERTIFICATION" },
                { label: "Diploma Programs", href: "/courses?category=DIPLOMA" },
                { label: "Master in Psychology", href: "/courses/master-in-psychology" },
                { label: "Short Courses", href: "/courses?category=SHORT_COURSE" },
                { label: "Leadership & EI", href: "/courses?category=PROFESSIONAL_DEVELOPMENT" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Contact Office</h3>
            <ul className="space-y-3 text-[14px] text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#8AB9B0] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#8AB9B0] shrink-0" aria-hidden="true" />
                <a href={`tel:${contact.phonePrimary}`} className="hover:text-white transition-colors">
                  {contact.phonePrimary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#8AB9B0] shrink-0" aria-hidden="true" />
                <a href={`tel:${contact.phoneSecondary}`} className="hover:text-white transition-colors">
                  {contact.phoneSecondary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#8AB9B0] shrink-0" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                  {contact.email}
                </a>
              </li>
            </ul>
            <p className="text-xs text-white/50 pt-1">{contact.hours}</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {contact.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link href="/admin" className="hover:text-white transition-colors">Admin CMS</Link>
          </div>
        </div>
        <p className="mt-5 text-[11px] leading-relaxed text-white/45 max-w-4xl">
          Important notice: NuroSpark educational programs and self-reflection assessments are designed for learning and personal insight and do not constitute clinical diagnosis or statutory RCI clinical licensure. If you are experiencing a mental health crisis in India, please call Tele-MANAS at <strong className="text-white/70">14416</strong> or local emergency services immediately.
        </p>
      </div>
    </footer>
  );
}

