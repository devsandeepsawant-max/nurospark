"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Globe2, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

export function HeroInteractive({ programCount }: { programCount: number }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 bg-[#F8FAF8]">
      <div className="absolute inset-0 bg-editorial-dots opacity-55 pointer-events-none" />
      {/* Subtle ambient green glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.07, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-[8%] h-96 w-96 rounded-full bg-[#4ADE80]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#EAF5EE] border border-[#15803D]/25 px-4 py-1.5 text-[12.5px] font-semibold text-[#0F1412]"
            >
              <span className="h-2 w-2 rounded-full bg-[#15803D] animate-pulse" aria-hidden="true" />
              Practical Psychology Education · India &amp; Global
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0F1412] leading-[1.06] tracking-[-0.032em]">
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
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white border border-[#D2DDD4] px-7 py-3.5 text-[15px] font-semibold text-[#0F1412] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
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

