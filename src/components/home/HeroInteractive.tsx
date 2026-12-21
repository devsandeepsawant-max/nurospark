"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Globe2, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

const NEURO_NODES = [
  { cx: 140, cy: 130, r: 4.5 },
  { cx: 310, cy: 90, r: 4 },
  { cx: 480, cy: 170, r: 5 },
  { cx: 240, cy: 270, r: 4.5 },
  { cx: 430, cy: 320, r: 4 },
  { cx: 650, cy: 120, r: 4.5 },
  { cx: 790, cy: 220, r: 5 },
  { cx: 610, cy: 310, r: 4 },
  { cx: 940, cy: 140, r: 4.5 },
  { cx: 1080, cy: 270, r: 5 },
  { cx: 880, cy: 390, r: 4 },
  { cx: 700, cy: 470, r: 4.5 },
  { cx: 340, cy: 450, r: 4.5 },
  { cx: 170, cy: 410, r: 4 },
  { cx: 520, cy: 480, r: 5 },
];

const NEURO_PATHS = [
  { d: "M140 130 Q 225 80 310 90 T 480 170 T 650 120 T 940 140", dur: "14s", begin: "0s" },
  { d: "M140 130 Q 190 210 240 270 T 430 320 T 610 310 T 790 220 T 1080 270", dur: "18s", begin: "-4s" },
  { d: "M310 90 Q 380 210 430 320 T 520 480 T 700 470 T 880 390", dur: "16s", begin: "-2s" },
  { d: "M240 270 Q 190 340 170 410 T 340 450 T 520 480", dur: "13s", begin: "-6s" },
  { d: "M480 170 Q 545 240 610 310 T 700 470", dur: "12s", begin: "-3s" },
  { d: "M650 120 Q 720 170 790 220 T 880 390 T 1080 270", dur: "15s", begin: "-7s" },
];

function NeuroBackgroundGraphic() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_88%)]"
    >
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.26]"
      >
        <defs>
          <radialGradient id="signalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4ADE80" stopOpacity="1" />
            <stop offset="55%" stopColor="#15803D" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#15803D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Steady curved neural pathways */}
        {NEURO_PATHS.map((p, idx) => (
          <path
            key={p.d}
            d={p.d}
            fill="none"
            stroke={idx % 2 === 0 ? "#15803D" : "#0F1412"}
            strokeOpacity="0.32"
            strokeWidth="1.35"
          />
        ))}

        {/* Steady anchor nodes (no blinking) */}
        {NEURO_NODES.map((node) => (
          <circle
            key={`${node.cx}-${node.cy}`}
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill="#15803D"
            fillOpacity="0.45"
          />
        ))}

        {/* Smoothly flowing signals moving slowly from point to point */}
        {NEURO_PATHS.map((p) => (
          <g key={`flow-${p.d}`}>
            <circle r="11" fill="url(#signalGlow)">
              <animateMotion dur={p.dur} begin={p.begin} repeatCount="indefinite" path={p.d} />
            </circle>
            <circle r="3.2" fill="#15803D">
              <animateMotion dur={p.dur} begin={p.begin} repeatCount="indefinite" path={p.d} />
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HeroInteractive({ programCount }: { programCount: number }) {
  return (
    <section className="relative overflow-hidden min-h-[100svh] flex items-center py-12 sm:py-16 bg-[#F8FAF8]">
      <div className="absolute inset-0 bg-editorial-dots opacity-35 pointer-events-none" />
      <NeuroBackgroundGraphic />

      {/* Subtle ambient green glow */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 18, 0], y: [0, -12, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-[8%] h-96 w-96 rounded-full bg-[#4ADE80]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08, duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#EAF5EE]/90 backdrop-blur-xs border border-[#15803D]/25 px-4 py-1.5 text-[12.5px] font-semibold text-[#0F1412]"
            >
              <span className="h-2 w-2 rounded-full bg-[#15803D]" aria-hidden="true" />
              Practical Psychology Education · India &amp; Global
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-[#0F1412] leading-[1.06] tracking-[-0.032em]">
              Understand Minds.
              <span className="block text-[#15803D] mt-1">Transform Lives.</span>
            </h1>

            <p className="text-[17px] sm:text-[18px] leading-[1.65] text-[#526056] max-w-xl">
              Build practical psychology and counselling skills through expert-led education, real-world learning and professional development.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/courses"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0F1412] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#15803D] transition-colors shadow-sm"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#career-guidance"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white/95 border border-[#D2DDD4] px-7 py-3.5 text-[15px] font-semibold text-[#0F1412] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
                >
                  Book a Free Counselling Call
                </Link>
              </motion.div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-3 text-[13px] font-medium text-[#526056]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                {programCount} Structured Programs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                Live Online &amp; Weekend Friendly
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                Ethical, Non-Clinical Clarity
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-[#DFE6E0] shadow-[0_28px_60px_-24px_rgba(15,20,18,0.28)] bg-white aspect-[16/11]">
              <Image
                src="/images/hero-psychology.jpg"
                alt="NuroSpark faculty mentor discussing psychology case studies with learners"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1412]/35 via-transparent to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.03 }}
              className="hidden sm:flex items-center gap-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#DFE6E0] p-4 shadow-lg absolute -bottom-6 -left-6 max-w-[270px]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#15803D]">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-[#0F1412]">Case-Based Cohorts</p>
                <p className="text-xs text-[#526056]">Role-plays grounded in real context</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              whileHover={{ scale: 1.04 }}
              className="hidden sm:flex items-center gap-3 rounded-2xl bg-[#0F1412] text-white p-4 shadow-lg absolute -top-5 -right-4 border border-white/10"
            >
              <Sparkles className="h-4.5 w-4.5 text-[#4ADE80]" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-[11px] uppercase tracking-wider text-white/60">Confidential Care</p>
                <Link href="/counselling" className="text-xs font-semibold hover:text-[#4ADE80] transition-colors">
                  1:1 Counselling Available →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
