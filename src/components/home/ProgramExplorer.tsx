"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Course, CourseCategory } from "@/lib/types";
import { CourseCard } from "@/components/courses/CourseCard";
import { cn } from "@/lib/utils";

const TABS: { label: string; value: "ALL" | CourseCategory }[] = [
  { label: "Featured", value: "ALL" },
  { label: "Certification", value: "CERTIFICATION" },
  { label: "Diploma", value: "DIPLOMA" },
  { label: "Master's", value: "MASTERS" },
  { label: "Short Courses", value: "SHORT_COURSE" },
  { label: "Professional Dev", value: "PROFESSIONAL_DEVELOPMENT" },
];

export function ProgramExplorer({ courses }: { courses: Course[] }) {
  const [active, setActive] = useState<"ALL" | CourseCategory>("ALL");

  const filtered =
    active === "ALL"
      ? courses.filter((c) => c.featured).slice(0, 6)
      : courses.filter((c) => c.category === active).slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Filter programs by category"
        >
          {TABS.map((tab) => {
            const isSelected = active === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(tab.value)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer border",
                  isSelected
                    ? "text-white border-[#0F1412]"
                    : "bg-white text-[#526056] border-[#DFE6E0] hover:text-[#0F1412] hover:border-[#0F1412]/30"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="homeProgramTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0F1412]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <Link
          href={active === "ALL" ? "/courses" : `/courses?category=${active}`}
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#15803D] hover:text-[#0F1412] transition-colors shrink-0"
        >
          View All Programs ({courses.length})
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="text-[12px] text-[#526056]">
        * Indicative program fees shown for catalog preview — confirm latest cohort tuition, university collaboration details, and installment schedules with admissions. Editable in Admin CMS.
      </p>
    </div>
  );
}
