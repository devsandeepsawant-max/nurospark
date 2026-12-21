"use client";

import { useState, useMemo } from "react";
import { Search, Scale, X, Check } from "lucide-react";
import Link from "next/link";
import type { Course, CourseCategory } from "@/lib/types";
import { CourseCard } from "./CourseCard";
import { COURSE_CATEGORY_LABELS, formatInr, cn } from "@/lib/utils";

const CATEGORIES: { label: string; value: "ALL" | CourseCategory }[] = [
  { label: "All Programs", value: "ALL" },
  { label: "Certification", value: "CERTIFICATION" },
  { label: "Diploma", value: "DIPLOMA" },
  { label: "Master's", value: "MASTERS" },
  { label: "Short Courses", value: "SHORT_COURSE" },
  { label: "Professional Dev", value: "PROFESSIONAL_DEVELOPMENT" },
];

export function CourseCatalogClient({
  courses,
  initialCategory = "ALL",
}: {
  courses: Course[];
  initialCategory?: string;
}) {
  const validInit = CATEGORIES.some((c) => c.value === initialCategory)
    ? (initialCategory as "ALL" | CourseCategory)
    : "ALL";
  const [category, setCategory] = useState<"ALL" | CourseCategory>(validInit);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "fee_asc" | "fee_desc" | "duration">("featured");
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    const list = courses.filter((c) => {
      if (category !== "ALL" && c.category !== category) return false;
      if (q) {
        return (
          c.title.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q) ||
          c.level.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === "fee_asc") return [...list].sort((a, b) => a.feeInr - b.feeInr);
    if (sortBy === "fee_desc") return [...list].sort((a, b) => b.feeInr - a.feeInr);
    if (sortBy === "duration") return [...list].sort((a, b) => a.duration.localeCompare(b.duration));
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [courses, category, query, sortBy]);

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }

  const comparedCourses = courses.filter((c) => compareIds.includes(c.id));

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-white border border-[#DFE6E0] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#526056] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search programs (e.g., counselling, child, clinical, leadership)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] pl-11 pr-4 py-2.5 text-[14px] text-[#0F1412] focus:bg-white focus:border-[#15803D] focus:outline-none"
            />
          </div>
          <select
            aria-label="Sort programs"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-2.5 text-[14px] font-medium text-[#0F1412] focus:outline-none focus:border-[#15803D]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="fee_asc">Fee: Low to High</option>
            <option value="fee_desc">Fee: High to Low</option>
            <option value="duration">Duration (A–Z)</option>
          </select>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold border transition-colors cursor-pointer",
                category === cat.value
                  ? "bg-[#0F1412] text-white border-[#0F1412]"
                  : "bg-[#F8FAF8] text-[#526056] border-[#DFE6E0] hover:text-[#0F1412]"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-[#526056]">
        <span>Showing <strong className="text-[#0F1412]">{filtered.length}</strong> programs</span>
        {compareIds.length > 0 && (
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5EE] border border-[#15803D]/30 px-4 py-1.5 text-xs font-semibold text-[#15803D] cursor-pointer"
          >
            <Scale className="h-3.5 w-3.5" />
            Compare Selected ({compareIds.length}/3)
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D2DDD4] bg-white p-12 text-center space-y-2">
          <p className="font-heading text-lg font-bold text-[#0F1412]">No matching programs found</p>
          <p className="text-sm text-[#526056]">Try clearing your search or selecting another category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onToggleCompare={toggleCompare}
              isCompared={compareIds.includes(course.id)}
            />
          ))}
        </div>
      )}

      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1412]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 border border-[#DFE6E0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#0F1412]">Program Comparison</h2>
                <p className="text-sm text-[#526056]">Side-by-side overview of your selected tracks</p>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-[#DFE6E0] cursor-pointer"
                aria-label="Close comparison"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-[#DFE6E0]">
                    <th className="py-3 pr-4 text-xs uppercase tracking-wider text-[#526056]">Attribute</th>
                    {comparedCourses.map((c) => (
                      <th key={c.id} className="py-3 px-3 font-heading text-[#0F1412] text-base">
                        <div className="flex items-start justify-between gap-2">
                          <span>{c.title}</span>
                          <button
                            type="button"
                            onClick={() => toggleCompare(c.id)}
                            className="text-xs text-[#526056] hover:text-red-600 cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EFE9]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0F1412]">Category</td>
                    {comparedCourses.map((c) => (
                      <td key={c.id} className="py-3 px-3">{COURSE_CATEGORY_LABELS[c.category]}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0F1412]">Duration</td>
                    {comparedCourses.map((c) => (
                      <td key={c.id} className="py-3 px-3">{c.duration}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0F1412]">Level</td>
                    {comparedCourses.map((c) => (
                      <td key={c.id} className="py-3 px-3">{c.level}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0F1412]">Indicative Fee</td>
                    {comparedCourses.map((c) => (
                      <td key={c.id} className="py-3 px-3 font-bold text-[#0F1412]">{formatInr(c.feeInr)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0F1412]">Installments</td>
                    {comparedCourses.map((c) => (
                      <td key={c.id} className="py-3 px-3">
                        {c.installmentAvailable ? (
                          <span className="inline-flex items-center gap-1 text-[#166534] font-medium">
                            <Check className="h-4 w-4" /> Available
                          </span>
                        ) : (
                          "Full payment"
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0F1412]">Action</td>
                    {comparedCourses.map((c) => (
                      <td key={c.id} className="py-3 px-3">
                        <Link
                          href={`/courses/${c.slug}`}
                          className="inline-flex rounded-lg bg-[#0F1412] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                        >
                          Open Program
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

