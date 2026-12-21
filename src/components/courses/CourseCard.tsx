"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="group h-full flex flex-col rounded-2xl bg-white border border-[#DFE6E0] overflow-hidden transition-shadow duration-300 hover:border-[#15803D]/35 hover:shadow-[0_18px_40px_-14px_rgba(15,20,18,0.16)]"
    >
      <div className="relative h-48 w-full overflow-hidden bg-[#EAF5EE]">
        <Image
          src={course.imageUrl}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1412]/50 via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold tracking-wide text-[#0F1412] shadow-xs">
            {COURSE_CATEGORY_LABELS[course.category]}
          </span>
        </div>
        <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#0F1412]/85 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
          <Clock className="h-3 w-3 text-[#4ADE80]" aria-hidden="true" />
          {course.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-[18px] font-bold text-[#0F1412] leading-snug group-hover:text-[#15803D] transition-colors">
          <Link href={`/courses/${course.slug}`} className="focus:outline-none">
            {course.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[#526056] line-clamp-2 flex-1">
          {course.tagline}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E8EFE9] flex items-center justify-between gap-2 text-xs text-[#526056]">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
            {course.level}
          </span>
          <span className="font-semibold text-[#0F1412] text-[14px]">
            {formatInr(course.feeInr)}
            {course.needsVerification && (
              <span className="ml-1 text-[10px] font-normal text-[#526056]">*</span>
            )}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/courses/${course.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F8FAF8] border border-[#DFE6E0] px-4 py-2.5 text-[13px] font-semibold text-[#0F1412] hover:bg-[#0F1412] hover:text-white hover:border-[#0F1412] transition-colors"
          >
            View Program
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          {onToggleCompare && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => onToggleCompare(course.id)}
              title="Compare program"
              className={cn(
                "inline-flex h-[40px] w-[40px] items-center justify-center rounded-xl border transition-colors cursor-pointer",
                isCompared
                  ? "bg-[#EAF5EE] border-[#15803D] text-[#15803D]"
                  : "bg-white border-[#DFE6E0] text-[#526056] hover:text-[#0F1412] hover:border-[#0F1412]/30"
              )}
              aria-label={`Compare ${course.title}`}
            >
              <Scale className="h-4 w-4" />
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
