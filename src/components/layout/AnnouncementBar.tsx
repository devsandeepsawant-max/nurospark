"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { AnnouncementSettings } from "@/lib/types";

export function AnnouncementBar({ announcement }: { announcement: AnnouncementSettings }) {
  if (!announcement.enabled) return null;

  return (
    <div className="bg-[#17233B] text-white/95 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-2 sm:gap-3 text-xs sm:text-[13px] leading-snug text-center">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#8AB9B0] shrink-0">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          {announcement.badge}
        </span>
        <span className="hidden md:inline text-white/85">{announcement.text}</span>
        <span className="md:hidden text-white/85 truncate max-w-[200px]">{announcement.text}</span>
        <Link
          href={announcement.ctaHref}
          className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#8AB9B0] transition-colors shrink-0 underline underline-offset-4 decoration-white/30"
        >
          {announcement.ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

