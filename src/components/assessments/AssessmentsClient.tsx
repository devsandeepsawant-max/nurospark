"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  Loader2,
} from "lucide-react";
import type { Assessment, AssessmentBand } from "@/lib/types";
import { cn, downloadTextFile } from "@/lib/utils";

interface AssessmentResult {
  score: number;
  maxScore: number;
  band: AssessmentBand;
  disclaimer: string;
}

export function AssessmentsClient({ assessments }: { assessments: Assessment[] }) {
  const [active, setActive] = useState<Assessment | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  // Optional lead capture
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [consent, setConsent] = useState(false);

  function start(a: Assessment) {
    setActive(a);
    setStep(0);
    setAnswers(Array(a.questions.length).fill(-1));
    setResult(null);
    setLeadName("");
    setLeadEmail("");
    setConsent(false);
  }

  async function finish() {
    if (!active) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/assessments/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assessmentId: active.id,
          answers: answers.map((v) => (v < 0 ? 0 : v)),
          leadName: consent ? leadName : undefined,
          leadEmail: consent ? leadEmail : undefined,
          consentGiven: consent,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
      }
    } finally {
      setSubmitting(false);
    }
  }

  function handleDownload() {
    if (!active || !result) return;
    const text = [
      `NUROSPARK — SELF-REFLECTION SUMMARY`,
      `Assessment: ${active.title}`,
      `Date: ${new Date().toLocaleDateString("en-IN")}`,
      `Score: ${result.score} / ${result.maxScore}`,
      `Reflection Band: ${result.band.label}`,
      ``,
      `Summary:`,
      result.band.summary,
      ``,
      `Suggested Next Steps:`,
      ...result.band.recommendations.map((r) => `- ${r}`),
      ``,
      `IMPORTANT DISCLAIMER:`,
      result.disclaimer,
      `Support Helpline (India Tele-MANAS): 14416`,
    ].join("\n");
    downloadTextFile(`${active.slug}-summary.txt`, text);
  }

  if (active && result) {
    const pct = Math.round((result.score / Math.max(result.maxScore, 1)) * 100);
    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-[#DFE6E0] p-7 sm:p-10 space-y-6 shadow-sm">
        <button
          type="button"
          onClick={() => setActive(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#526056] hover:text-[#0F1412] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> All Assessments
        </button>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5EE] px-3 py-1 text-xs font-semibold text-[#15803D]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Reflection Complete
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F1412]">{result.band.label}</h2>
          <p className="text-sm text-[#526056]">{active.title}</p>
        </div>

        <div className="rounded-2xl bg-[#F8FAF8] border border-[#DFE6E0] p-5 space-y-3">
          <div className="flex items-end justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#526056]">Self-Check Score</span>
            <span className="font-heading text-2xl font-extrabold text-[#0F1412]">
              {result.score} <span className="text-sm font-normal text-[#526056]">/ {result.maxScore}</span>
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-[#DFE6E0] overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-700",
                result.band.tone === "calm"
                  ? "bg-[#166534]"
                  : result.band.tone === "moderate"
                  ? "bg-[#15803D]"
                  : "bg-[#0F1412]"
              )}
              style={{ width: `${Math.max(8, pct)}%` }}
            />
          </div>
          <p className="text-[15px] leading-relaxed text-[#232925] pt-1">{result.band.summary}</p>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-heading text-base font-bold text-[#0F1412]">Thoughtful Next Steps</h3>
          <ul className="space-y-2 text-[14px] text-[#526056]">
            {result.band.recommendations.map((rec) => (
              <li key={rec} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#166534] shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-2.5 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <p>{result.disclaimer}</p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F1412] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Summary Report
          </button>
          {result.band.suggestedCourseSlug ? (
            <Link
              href={`/courses/${result.band.suggestedCourseSlug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#0F1412]/20 px-6 py-3 text-sm font-semibold text-[#0F1412] hover:bg-[#EAF5EE]"
            >
              View Suggested Program
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/counselling"
              className="inline-flex items-center gap-2 rounded-full border border-[#0F1412]/20 px-6 py-3 text-sm font-semibold text-[#0F1412] hover:bg-[#EAF5EE]"
            >
              Speak with a Counsellor
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (active) {
    const isLeadStep = step === active.questions.length;
    const progress = Math.round((step / (active.questions.length + 1)) * 100);
    const currentQ = active.questions[step];

    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-[#DFE6E0] p-7 sm:p-10 space-y-6 shadow-sm">
        <div className="flex items-center justify-between text-xs font-medium text-[#526056]">
          <button
            type="button"
            onClick={() => setActive(null)}
            className="inline-flex items-center gap-1 hover:text-[#0F1412] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Exit
          </button>
          <span>{isLeadStep ? "Optional Save" : `Question ${step + 1} of ${active.questions.length}`}</span>
        </div>

        <div className="h-2 w-full rounded-full bg-[#E8EFE9] overflow-hidden">
          <div className="h-full bg-[#15803D] transition-all duration-300" style={{ width: `${Math.max(12, progress)}%` }} />
        </div>

        {!isLeadStep && currentQ ? (
          <div className="space-y-5">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0F1412] leading-snug">
              {currentQ.text}
            </h2>
            <div className="space-y-2.5">
              {currentQ.options.map((opt) => {
                const selected = answers[step] === opt.score;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      const next = [...answers];
                      next[step] = opt.score;
                      setAnswers(next);
                      setTimeout(() => setStep((s) => s + 1), 160);
                    }}
                    className={cn(
                      "w-full text-left rounded-xl border p-4 text-[15px] transition-all cursor-pointer",
                      selected
                        ? "border-[#15803D] bg-[#EAF5EE] text-[#0F1412] font-semibold"
                        : "border-[#DFE6E0] bg-[#F8FAF8] text-[#232925] hover:border-[#0F1412]/40 hover:bg-white"
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="text-sm font-medium text-[#526056] hover:text-[#0F1412] cursor-pointer"
              >
                ← Previous question
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            <h2 className="font-heading text-2xl font-bold text-[#0F1412]">Ready to view your reflection?</h2>
            <p className="text-sm text-[#526056]">
              You can view your result anonymously right away. Optionally share your email if you&apos;d like our admissions team to follow up with tailored resources.
            </p>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name (optional)"
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-2.5 text-sm"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-2.5 text-sm"
              />
              <label className="flex items-start gap-2 text-xs text-[#526056] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded"
                />
                <span>Consent to save my reflection summary &amp; contact me with relevant NuroSpark resources.</span>
              </label>
            </div>
            <button
              type="button"
              onClick={finish}
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1412] py-3.5 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors cursor-pointer"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Calculate &amp; View Results
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {assessments.map((a) => (
        <article key={a.id} className="flex flex-col rounded-2xl bg-white border border-[#DFE6E0] p-7 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="rounded-full bg-[#EAF5EE] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
              {a.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#526056]">
              <Clock className="h-3.5 w-3.5" /> {a.durationMin} min · {a.questions.length} Qs
            </span>
          </div>
          <h3 className="font-heading text-xl font-bold text-[#0F1412]">{a.title}</h3>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#526056] flex-1">{a.summary}</p>
          <p className="mt-4 rounded-xl bg-[#F8FAF8] border border-[#DFE6E0] p-3 text-[11.5px] text-[#526056]">
            <strong className="text-[#0F1412]">Purpose:</strong> {a.purpose}
          </p>
          <button
            type="button"
            onClick={() => start(a)}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#0F1412] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" />
            Begin Self-Check
          </button>
        </article>
      ))}
    </div>
  );
}

