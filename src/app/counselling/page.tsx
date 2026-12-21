import type { Metadata } from "next";
import Image from "next/image";
import { ShieldAlert } from "lucide-react";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CounsellingClient } from "@/components/counselling/CounsellingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Counselling Services & Therapists",
  description:
    "Browse confidential 1:1 counselling professionals by specialisation and language. Book video, audio, or chat sessions.",
};

export default function CounsellingPage() {
  const counsellors = getStore().counsellors.filter((c) => c.isActive);

  return (
    <div className="py-12 sm:py-16 bg-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Counselling Services" }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3D7B70]">
              Confidential Care · Separate from Education
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#17233B] tracking-tight leading-[1.1]">
              A calm, private space to talk things through.
            </h1>
            <p className="text-[16.5px] leading-relaxed text-[#5D6473] max-w-2xl">
              Connect 1-on-1 with NuroSpark practitioners for everyday stress, anxiety, parenting, relationships, workplace burnout, and life transitions via video, audio, or chat.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-60 rounded-3xl overflow-hidden border border-[#E6E2DA] shadow-md">
              <Image
                src="/images/counselling-space.jpg"
                alt="Serene sunlit counselling environment"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E6E2DA] p-5 flex items-start gap-3 text-[13.5px] text-[#5D6473]">
          <ShieldAlert className="h-5 w-5 text-[#6554C0] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#17233B]">Important distinction:</strong> Counselling sessions are confidential support services and are separate from NuroSpark&apos;s educational courses. They do not replace emergency medical or psychiatric care. In crisis situations in India, please contact <strong className="text-[#17233B]">Tele-MANAS (14416)</strong> or local emergency services.
          </p>
        </div>

        <CounsellingClient counsellors={counsellors} />
      </div>
    </div>
  );
}

