"use client";

import { useState } from "react";
import { Award, X } from "lucide-react";
import type { Faculty } from "@/lib/types";
import { cn } from "@/lib/utils";

export function FacultyShowcase({ faculty }: { faculty: Faculty[] }) {
  const [selected, setSelected] = useState<Faculty | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {faculty.map((member) => (
          <article
            key={member.id}
            className="flex flex-col rounded-2xl bg-white border border-[#DFE6E0] p-6 transition-all duration-300 hover:border-[#0F1412]/25 hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <div
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-2xl text-white font-heading text-lg font-bold shadow-xs",
                  member.accent
                )}
              >
                {member.initials}
              </div>
              <span className="rounded-full bg-[#F8FAF8] border border-[#DFE6E0] px-2.5 py-1 text-[11px] font-semibold text-[#0F1412]">
                {member.experienceYears}
              </span>
            </div>

            <h3 className="font-heading text-[18px] font-bold text-[#0F1412] leading-snug">
              {member.name}
            </h3>
            <p className="mt-1 text-[13px] font-medium text-[#15803D]">{member.qualification}</p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#526056] flex-1">
              {member.specialisation}
            </p>

            <button
              type="button"
              onClick={() => setSelected(member)}
              className="mt-5 pt-4 border-t border-[#E8EFE9] text-left text-[13px] font-semibold text-[#0F1412] hover:text-[#15803D] transition-colors cursor-pointer"
            >
              View Profile →
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1412]/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="faculty-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-7 sm:p-8 shadow-2xl border border-[#DFE6E0] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close faculty profile"
              className="absolute top-5 right-5 h-9 w-9 inline-flex items-center justify-center rounded-full border border-[#DFE6E0] text-[#526056] hover:text-[#0F1412] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white font-heading text-xl font-bold",
                  selected.accent
                )}
              >
                {selected.initials}
              </div>
              <div>
                <h3 id="faculty-modal-title" className="font-heading text-2xl font-bold text-[#0F1412]">
                  {selected.name}
                </h3>
                <p className="text-sm font-medium text-[#15803D]">{selected.role}</p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[14.5px] leading-relaxed text-[#526056]">
              <div className="flex items-center gap-2 text-[#0F1412] font-medium">
                <Award className="h-4 w-4 text-[#166534]" />
                {selected.qualification} · {selected.experienceYears} experience
              </div>
              <p>{selected.bio}</p>
              <div className="rounded-xl bg-[#F8FAF8] border border-[#DFE6E0] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F1412] mb-1">
                  Core Focus
                </p>
                <p className="text-sm text-[#526056]">{selected.specialisation}</p>
              </div>
              {selected.needsVerification && selected.verificationNote && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900">
                  <strong>Admin verification note:</strong> {selected.verificationNote}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

