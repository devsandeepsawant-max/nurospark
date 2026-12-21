"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { safeWhatsAppUrl } from "@/lib/utils";

export function StickyWhatsApp({ whatsappNumber }: { whatsappNumber: string }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const href = safeWhatsAppUrl(
    whatsappNumber,
    "Hello NuroSpark team, I would like guidance on your psychology programs / counselling sessions."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NuroSpark on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0F1412] text-white px-4 py-3 text-sm font-semibold shadow-lg ring-1 ring-white/15 hover:bg-[#166534] transition-colors"
    >
      <MessageCircle className="h-4.5 w-4.5 text-[#4ADE80]" aria-hidden="true" />
      <span className="hidden sm:inline">Ask on WhatsApp</span>
    </a>
  );
}

