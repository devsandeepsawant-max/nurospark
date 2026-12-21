"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Discover",
    desc: "Explore tracks or try our career path self-check to find the right fit.",
    highlight: "Match your background with Certification, Diploma, or Master's pathways.",
  },
  {
    step: "02",
    title: "Learn",
    desc: "Join live faculty-led sessions grounded in evidence-based psychology.",
    highlight: "Interactive weekend cohorts + full recorded library for India & global learners.",
  },
  {
    step: "03",
    title: "Practice",
    desc: "Build confidence through role-plays, case discussions, and workbooks.",
    highlight: "Translate CBT, REBT, active listening, and developmental models into real dialogue.",
  },
  {
    step: "04",
    title: "Get Certified",
    desc: "Complete evaluations and earn your NuroSpark certificate or diploma.",
    highlight: "Transparent, verifiable educational credentials with clear ethical scope.",
  },
  {
    step: "05",
    title: "Grow",
    desc: "Progress toward school guidance, wellness coaching, HR, or higher study.",
    highlight: "Ongoing career mentoring and optional applied internship exposure.",
  },
];

export function LearningJourneyInteractive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = JOURNEY_STEPS[activeIdx];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {JOURNEY_STEPS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <motion.button
              key={item.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative text-left rounded-2xl p-6 space-y-3 border transition-all cursor-pointer",
                isActive
                  ? "bg-white border-[#15803D] shadow-[0_14px_32px_-12px_rgba(21,128,61,0.22)]"
                  : "bg-white/80 border-[#DFE6E0] hover:bg-white hover:border-[#15803D]/40"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="journeyActiveBar"
                  className="absolute inset-x-6 top-0 h-[3px] rounded-full bg-[#15803D]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="font-heading text-xs font-bold tracking-[0.16em] text-[#15803D]">
                {item.step}
              </span>
              <h3 className="font-heading text-[19px] font-bold text-[#0F1412]">{item.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-[#526056]">{item.desc}</p>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        key={current.step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-2xl bg-white border border-[#DFE6E0] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm shadow-xs"
      >
        <span className="font-semibold text-[#15803D]">
          Step {current.step} · {current.title}
        </span>
        <span className="text-[#232925]">{current.highlight}</span>
      </motion.div>
    </div>
  );
}
