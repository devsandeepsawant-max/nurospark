import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyWhatsApp } from "@/components/layout/StickyWhatsApp";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { getStore } from "@/lib/store";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.nurospark.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NuroSpark — Practical Psychology Education & Counselling Platform",
    template: "%s | NuroSpark",
  },
  description:
    "Build practical psychology and counselling skills through expert-led certification, diploma, short course, and Master's programs alongside confidential counselling and guided assessments.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "NuroSpark",
    title: "NuroSpark — Understand Minds. Transform Lives.",
    description:
      "Practical psychology education, counselling training, confidential therapy sessions, and guided self-reflection assessments.",
    images: [{ url: "/images/hero-psychology.jpg", width: 1200, height: 675, alt: "NuroSpark Psychology Learning" }],
  },
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getStore().settings;
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "NuroSpark",
    legalName: settings.contact.legalName,
    url: siteUrl,
    email: settings.contact.email,
    telephone: settings.contact.phonePrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress: "D-09, Sector-03",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201301",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F8FAF8] text-[#232925] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#0F1412] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <AnnouncementBar announcement={settings.announcement} />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer contact={settings.contact} />
        <ScrollToTop />
        <StickyWhatsApp whatsappNumber={settings.contact.whatsappNumber} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
      </body>
    </html>
  );
}
