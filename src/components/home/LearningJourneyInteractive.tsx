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
                "relative text-left rounded-2xl p-6 space-y-3 border transition-colors cursor-pointer",
                isActive
                  ? "bg-white/[0.12] border-[#4ADE80]/60 shadow-[0_12px_30px_-10px_rgba(74,222,128,0.2)]"
                  : "bg-white/[0.05] border-white/10 hover:border-white/25"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="journeyActiveBar"
                  className="absolute inset-x-6 top-0 h-[2px] rounded-full bg-[#4ADE80]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="font-heading text-xs font-bold tracking-[0.16em] text-[#4ADE80]">
                {item.step}
              </span>
              <h3 className="font-heading text-[19px] font-bold text-white">{item.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-white/70">{item.desc}</p>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        key={current.step}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-2xl bg-white/[0.07] border border-white/12 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
      >
        <span className="font-semibold text-[#4ADE80]">
          Step {current.step} · {current.title}
        </span>
        <span className="text-white/85">{current.highlight}</span>
      </motion.div>
    </div>
  );
}

