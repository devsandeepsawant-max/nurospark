"use client";

import { useState } from "react";
import { ChevronDown, CreditCard, ShieldCheck } from "lucide-react";
import type { Course } from "@/lib/types";
import { formatInr, cn } from "@/lib/utils";
import { RazorpayCheckoutModal } from "./RazorpayCheckoutModal";

export function CourseCurriculumAndCheckout({ course }: { course: Course }) {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <div className="space-y-3">
        {course.curriculum.map((mod, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={mod.moduleNumber} className="rounded-2xl border border-[#DFE6E0] bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAF8] cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF5EE] text-xs font-bold text-[#15803D]">
                    {mod.moduleNumber}
                  </span>
                  <div>
                    <p className="font-heading text-[16px] font-bold text-[#0F1412]">{mod.title}</p>
                    <p className="text-xs text-[#526056]">{mod.duration}</p>
                  </div>
                </div>
                <ChevronDown
                  className={cn("h-4 w-4 text-[#526056] transition-transform", isOpen && "rotate-180")}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pl-16">
                  <ul className="list-disc space-y-1.5 text-[14px] text-[#526056]">
                    {mod.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Inline checkout trigger box */}
      <div className="mt-8 rounded-2xl bg-[#0F1412] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#4ADE80] font-semibold">Secure Registration</p>
          <p className="font-heading text-2xl font-bold mt-0.5">{formatInr(course.feeInr)}</p>
          <p className="text-xs text-white/70 mt-1 flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#4ADE80]" />
            {course.installmentAvailable ? "Full or 50% installment available" : "One-time registration fee"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCheckoutOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0F1412] px-6 py-3 text-sm font-semibold hover:bg-[#EAF5EE] transition-colors cursor-pointer shrink-0"
        >
          <CreditCard className="h-4 w-4" />
          Register with Razorpay
        </button>
      </div>

      <RazorpayCheckoutModal course={course} open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}

