"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MarqueeStrip({
  items,
  variant = "dark",
  speedSec = 32,
  reverse = false,
  className,
}: {
  items: string[];
  variant?: "dark" | "light";
  speedSec?: number;
  reverse?: boolean;
  className?: string;
}) {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className={cn(
        "relative overflow-hidden py-4 select-none border-y",
        variant === "dark"
          ? "bg-[#0F1412] border-white/10 text-white"
          : "bg-[#EAF5EE] border-[#DFE6E0] text-[#0F1412]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-current/0 to-transparent" />
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={{ x: reverse ? ["-33.333%", "0%"] : ["0%", "-33.333%"] }}
        transition={{ duration: speedSec, repeat: Infinity, ease: "linear" }}
      >
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="inline-flex items-center gap-8 text-sm font-semibold tracking-wide">
            <span className={variant === "dark" ? "text-white/90" : "text-[#0F1412]"}>{label}</span>
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                variant === "dark" ? "bg-[#4ADE80]" : "bg-[#15803D]"
              )}
              aria-hidden="true"
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

