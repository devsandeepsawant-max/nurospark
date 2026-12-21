"use client";

import { useState, useMemo } from "react";
import { Calendar, CheckCircle2, Globe2, Loader2, ShieldCheck, Video, X } from "lucide-react";
import type { Counsellor } from "@/lib/types";
import { formatInr, cn } from "@/lib/utils";

export function CounsellingClient({ counsellors }: { counsellors: Counsellor[] }) {
  const [language, setLanguage] = useState("All");
  const [focus, setFocus] = useState("All");
  const [selected, setSelected] = useState<Counsellor | null>(null);

  // Booking form state
  const [format, setFormat] = useState<"Video Call" | "Audio Call" | "Chat">("Video Call");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [concerns, setConcerns] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const allLanguages = useMemo(() => {
    const s = new Set<string>(["All"]);
    counsellors.forEach((c) => c.languages.forEach((l) => s.add(l)));
    return Array.from(s);
  }, [counsellors]);

  const allFocuses = ["All", "Anxiety & Stress", "Parenting Support", "Relationship Issues", "Career Transitions", "Adolescent Counselling", "Workplace Stress"];

  const filtered = counsellors.filter((c) => {
    if (language !== "All" && !c.languages.includes(language)) return false;
    if (focus !== "All" && !c.specialisations.some((sp) => sp.toLowerCase().includes(focus.toLowerCase().split(" ")[0]))) {
      return false;
    }
    return true;
  });

  function openBooking(c: Counsellor) {
    setSelected(c);
    setFormat(c.sessionFormats[0] || "Video Call");
    setTime(c.availability[0] || "10:00 AM");
    setError(null);
    setSuccess(null);
  }

  async function submitBooking(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          counsellorId: selected.id,
          clientName,
          email,
          phone,
          sessionFormat: format,
          preferredDate: date,
          preferredTime: time,
          concerns,
          consentGiven: consent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit booking request.");
      } else {
        setSuccess(data.message);
        setClientName("");
        setEmail("");
        setPhone("");
        setConcerns("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 rounded-2xl bg-white border border-[#E6E2DA] p-4">
        <div className="flex-1">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5D6473] mb-1">Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#17233B]"
          >
            {allLanguages.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5D6473] mb-1">Focus Area</label>
          <select
            value={focus}
            onChange={(e) => setFocus(e.target.value)}
            className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#17233B]"
          >
            {allFocuses.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => (
          <article key={c.id} className="flex flex-col rounded-2xl bg-white border border-[#E6E2DA] p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className={cn("h-14 w-14 shrink-0 rounded-2xl text-white font-heading text-lg font-bold flex items-center justify-center", c.accent)}>
                {c.initials}
              </div>
              <div>
                <h3 className="font-heading text-[18px] font-bold text-[#17233B] leading-snug">{c.name}</h3>
                <p className="text-xs font-semibold text-[#6554C0]">{c.title}</p>
                <p className="text-xs text-[#5D6473] mt-0.5">{c.experienceYears} experience</p>
              </div>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#5D6473] flex-1">{c.bio}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {c.specialisations.map((sp) => (
                <span key={sp} className="rounded-full bg-[#F0EDFA] px-2.5 py-0.5 text-[11px] font-medium text-[#17233B]">
                  {sp}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#EEEAE2] space-y-1.5 text-xs text-[#5D6473]">
              <p className="flex items-center gap-1.5">
                <Globe2 className="h-3.5 w-3.5 text-[#3D7B70]" />
                {c.languages.join(", ")}
              </p>
              <p className="flex items-center gap-1.5">
                <Video className="h-3.5 w-3.5 text-[#3D7B70]" />
                {c.sessionFormats.join(" · ")}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] text-[#5D6473]">Indicative / session</p>
                <p className="font-heading font-bold text-[#17233B]">{formatInr(c.feeInr)}</p>
              </div>
              <button
                type="button"
                onClick={() => openBooking(c)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#17233B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#3D7B70] transition-colors cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5" />
                Request Session
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17233B]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-7 border border-[#E6E2DA] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close booking modal"
              className="absolute top-5 right-5 h-8 w-8 inline-flex items-center justify-center rounded-full border border-[#E6E2DA] text-[#5D6473] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {success ? (
              <div className="py-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#8AB9B0]/20 text-[#3D7B70]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#17233B]">Session Request Received</h3>
                <p className="text-sm text-[#5D6473] max-w-sm mx-auto">{success}</p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl bg-[#17233B] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submitBooking} className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#3D7B70]">Confidential Booking</p>
                  <h3 className="font-heading text-xl font-bold text-[#17233B] mt-0.5">{selected.name}</h3>
                  <p className="text-xs text-[#5D6473]">{selected.title} · {formatInr(selected.feeInr)}</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17233B] mb-1.5">Session Format</label>
                  <div className="flex flex-wrap gap-2">
                    {selected.sessionFormats.map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFormat(f)}
                        className={cn(
                          "rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer",
                          format === f ? "bg-[#17233B] text-white border-[#17233B]" : "border-[#E6E2DA] text-[#5D6473]"
                        )}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#17233B] mb-1">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#17233B] mb-1">Preferred Time (IST) *</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                    >
                      {selected.availability.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-2.5 text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-2.5 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Brief note on what you'd like support with (optional, kept confidential)"
                  value={concerns}
                  onChange={(e) => setConcerns(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-2.5 text-sm"
                />

                <label className="flex items-start gap-2 text-xs text-[#5D6473] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded"
                  />
                  <span>I understand this is a confidential booking request and not an emergency psychiatric service.</span>
                </label>

                {error && <p className="text-xs text-red-700 bg-red-50 rounded-lg p-2.5">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#17233B] py-3 text-sm font-semibold text-white hover:bg-[#3D7B70] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Confirm Booking Request
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#5D6473]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#3D7B70]" />
                  Encrypted &amp; confidential communication
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

