import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLogo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center group focus-visible:outline-[#15803D] relative shrink-0",
        dark && "rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/20",
        className
      )}
      aria-label="NuroSpark Home"
    >
      <Image
        src="/images/ns-logo.webp"
        alt="NuroSpark — Psychology for better life"
        width={368}
        height={104}
        priority
        className={cn(
          "w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]",
          dark ? "h-14 sm:h-16" : "h-16 sm:h-20 lg:h-[88px]"
        )}
      />
    </Link>
  );
}
