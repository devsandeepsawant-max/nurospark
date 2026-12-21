"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface EnquiryFormProps {
  source?: string;
  defaultProgram?: string;
  programs?: { title: string; slug: string }[];
  ctaLabel?: string;
  compact?: boolean;
  showMessage?: boolean;
  className?: string;
}

export function EnquiryForm({
  source = "website_form",
  defaultProgram = "",
  programs = [],
  ctaLabel = "Get Free Career Guidance",
  compact = false,
  showMessage = false,
  className,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [city, setCity] = useState("");
  const [interestedIn, setInterestedIn] = useState(defaultProgram);
  const [background, setBackground] = useState("");
  const [message, setMessage] = useState("");
  const [consentGiven, setConsentGiven] = useState(true);
  const [website, setWebsite] = useState(""); // honeypot
  const [utm, setUtm] = useState<{ utmSource?: string; utmMedium?: string; utmCampaign?: string }>({});

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    setUtm({
      utmSource: sp.get("utm_source") || undefined,
      utmMedium: sp.get("utm_medium") || undefined,
      utmCampaign: sp.get("utm_campaign") || undefined,
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          whatsapp,
          city,
          interestedIn,
          background,
          message: message || undefined,
          source,
          consentGiven,
          website,
          ...utm,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review your details and try again.");
      } else {
        setSuccessMsg(data.message || "Enquiry received! Our team will contact you soon.");
        setFullName("");
        setEmail("");
        setWhatsapp("");
        setCity("");
        setBackground("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again or reach out via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (successMsg) {
    return (
      <div
        className={cn(
          "rounded-2xl bg-white border border-[#4ADE80]/40 p-8 text-center space-y-4 shadow-sm",
          className
        )}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#4ADE80]/20 text-[#166534]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-heading text-xl font-bold text-[#0F1412]">Enquiry Submitted</h3>
        <p className="text-[15px] text-[#526056] max-w-sm mx-auto">{successMsg}</p>
        <button
          type="button"
          onClick={() => setSuccessMsg(null)}
          className="text-sm font-semibold text-[#15803D] hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#0F1412] placeholder:text-[#8B919E] focus:bg-white focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#15803D]/15 transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("rounded-2xl bg-white border border-[#DFE6E0] p-6 sm:p-8 shadow-sm space-y-4", className)}
      noValidate
    >
      {/* Honeypot field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className={cn("grid gap-4", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
        <div>
          <label className="block text-xs font-semibold text-[#0F1412] mb-1.5">Full Name *</label>
          <input
            type="text"
            required
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0F1412] mb-1.5">Email Address *</label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0F1412] mb-1.5">WhatsApp Number *</label>
          <input
            type="tel"
            required
            placeholder="+91 98XXXXXX10"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0F1412] mb-1.5">City</label>
          <input
            type="text"
            placeholder="e.g., Noida, Mumbai, Dubai"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      <div className={cn("grid gap-4", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
        <div>
          <label className="block text-xs font-semibold text-[#0F1412] mb-1.5">Interested Program</label>
          {programs.length > 0 ? (
            <select
              value={interestedIn}
              onChange={(e) => setInterestedIn(e.target.value)}
              className={inputCls}
            >
              <option value="">Select a program</option>
              {programs.map((p) => (
                <option key={p.slug} value={p.title}>
                  {p.title}
                </option>
              ))}
              <option value="Counselling Session Inquiry">1:1 Counselling Session</option>
              <option value="Unsure — Need Career Guidance">Unsure — Guide me</option>
            </select>
          ) : (
            <input
              type="text"
              placeholder="Program or service"
              value={interestedIn}
              onChange={(e) => setInterestedIn(e.target.value)}
              className={inputCls}
            />
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0F1412] mb-1.5">Educational Background</label>
          <select
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            className={inputCls}
          >
            <option value="">Select background</option>
            <option value="High School (12th)">High School / 12th</option>
            <option value="Psychology Student / Graduate">Psychology Student / Graduate</option>
            <option value="Graduate (Non-Psychology)">Graduate (Other Discipline)</option>
            <option value="Working Professional / HR">Working Professional / HR</option>
            <option value="Teacher / Educator">Teacher / Educator</option>
            <option value="Parent / Caregiver">Parent / Caregiver</option>
          </select>
        </div>
      </div>

      {showMessage && (
        <div>
          <label className="block text-xs font-semibold text-[#0F1412] mb-1.5">How can we help?</label>
          <textarea
            rows={3}
            placeholder="Share your goals, preferred batch timing, or questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputCls}
          />
        </div>
      )}

      <label className="flex items-start gap-2.5 text-xs text-[#526056] leading-relaxed cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#D2DDD4] text-[#15803D] focus:ring-[#15803D]"
        />
        <span>
          I consent to NuroSpark contacting me via phone, WhatsApp, or email regarding my enquiry. We keep personal details strictly confidential.
        </span>
      </label>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1412] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#15803D] disabled:opacity-60 transition-colors shadow-sm cursor-pointer"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {ctaLabel}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#526056]">
        <ShieldCheck className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
        Zero spam. Protected submission &amp; transparent guidance.
      </p>
    </form>
  );
}

