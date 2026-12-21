"use client";

import { useState } from "react";
import { Check, Download, Share2 } from "lucide-react";
import type { Article } from "@/lib/types";
import { downloadTextFile } from "@/lib/utils";

export function ArticleActions({ article }: { article: Article }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    if (typeof window === "undefined") return;
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function downloadGuide() {
    const content = [
      article.title,
      `By ${article.authorName} · NuroSpark`,
      `====================================`,
      ``,
      article.excerpt,
      ``,
      ...article.content,
      ``,
      `Explore more at https://www.nurospark.com`,
    ].join("\n\n");
    downloadTextFile(`${article.slug}.txt`, content);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-white px-4 py-2 text-xs font-semibold text-[#17233B] hover:border-[#17233B] cursor-pointer"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#3D7B70]" /> : <Share2 className="h-3.5 w-3.5" />}
        {copied ? "Link Copied" : "Share Article"}
      </button>
      {article.downloadLabel && (
        <button
          type="button"
          onClick={downloadGuide}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#17233B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#6554C0] cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          {article.downloadLabel}
        </button>
      )}
    </div>
  );
}

