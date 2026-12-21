import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group focus-visible:outline-[#6554C0]", className)}
      aria-label="NuroSpark Home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#17233B] text-white shadow-sm ring-1 ring-black/5 transition-transform duration-200 group-hover:scale-[1.03]">
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M14 4C9.5 4 6 7.5 6 12c0 2.8 1.4 5.2 3.6 6.7V22a2 2 0 0 0 2 2h4.8a2 2 0 0 0 2-2v-3.3C20.6 17.2 22 14.8 22 12c0-4.5-3.5-8-8-8Z"
            stroke="#8AB9B0"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="11.5" r="2.2" fill="#FFFFFF" />
          <path d="M14 13.7v4.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[19px] font-bold tracking-[-0.03em]",
            dark ? "text-white" : "text-[#17233B]"
          )}
        >
          Nuro<span className={dark ? "text-[#8AB9B0]" : "text-[#6554C0]"}>Spark</span>
        </span>
        <span className={cn("text-[10px] font-medium tracking-[0.12em] uppercase mt-0.5", dark ? "text-white/60" : "text-[#5D6473]")}>
          Psychology &amp; Wellness
        </span>
      </span>
    </Link>
  );
}

