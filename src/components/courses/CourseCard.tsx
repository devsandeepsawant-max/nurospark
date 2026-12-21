import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Layers, Scale } from "lucide-react";
import type { Course } from "@/lib/types";
import { COURSE_CATEGORY_LABELS, formatInr, cn } from "@/lib/utils";

export function CourseCard({
  course,
  onToggleCompare,
  isCompared = false,
}: {
  course: Course;
  onToggleCompare?: (courseId: string) => void;
  isCompared?: boolean;
}) {
  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-[#E6E2DA] overflow-hidden transition-all duration-300 hover:border-[#17233B]/25 hover:shadow-[0_14px_38px_-14px_rgba(23,35,59,0.14)]">
      <div className="relative h-48 w-full overflow-hidden bg-[#F0EDFA]">
        <Image
          src={course.imageUrl}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17233B]/45 via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold tracking-wide text-[#17233B] shadow-xs">
            {COURSE_CATEGORY_LABELS[course.category]}
          </span>
        </div>
        <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#17233B]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
          <Clock className="h-3 w-3 text-[#8AB9B0]" aria-hidden="true" />
          {course.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-[18px] font-bold text-[#17233B] leading-snug group-hover:text-[#6554C0] transition-colors">
          <Link href={`/courses/${course.slug}`} className="focus:outline-none">
            {course.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[#5D6473] line-clamp-2 flex-1">
          {course.tagline}
        </p>

        <div className="mt-5 pt-4 border-t border-[#EEEAE2] flex items-center justify-between gap-2 text-xs text-[#5D6473]">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#3D7B70]" aria-hidden="true" />
            {course.level}
          </span>
          <span className="font-semibold text-[#17233B] text-[14px]">
            {formatInr(course.feeInr)}
            {course.needsVerification && (
              <span className="ml-1 text-[10px] font-normal text-[#5D6473]">*</span>
            )}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/courses/${course.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FAF9F6] border border-[#E6E2DA] px-4 py-2.5 text-[13px] font-semibold text-[#17233B] hover:bg-[#17233B] hover:text-white hover:border-[#17233B] transition-colors"
          >
            View Program
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(course.id)}
              title="Compare program"
              className={cn(
                "inline-flex h-[40px] w-[40px] items-center justify-center rounded-xl border transition-colors cursor-pointer",
                isCompared
                  ? "bg-[#F0EDFA] border-[#6554C0] text-[#6554C0]"
                  : "bg-white border-[#E6E2DA] text-[#5D6473] hover:text-[#17233B] hover:border-[#17233B]/30"
              )}
              aria-label={`Compare ${course.title}`}
            >
              <Scale className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

