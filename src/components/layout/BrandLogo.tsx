import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLogo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center group focus-visible:outline-[#15803D] relative shrink-0",
        dark && "rounded-xl bg-white px-3 py-1.5 shadow-sm ring-1 ring-white/20",
        className
      )}
      aria-label="NuroSpark Home"
    >
      <Image
        src="/images/ns-logo.webp"
        alt="NuroSpark — Psychology for better life"
        width={184}
        height={52}
        priority
        className={cn(
          "w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]",
          dark ? "h-8 sm:h-9" : "h-10 sm:h-11"
        )}
      />
    </Link>
  );
}
