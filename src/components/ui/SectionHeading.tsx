import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.16em] mb-3",
            dark ? "text-[#8AB9B0]" : "text-[#6554C0]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15]",
          dark ? "text-white" : "text-[#17233B]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-[16px] leading-relaxed",
            dark ? "text-white/75" : "text-[#5D6473]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

