"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { Article } from "@/lib/types";
import { cn, formatShortDate } from "@/lib/utils";

const TYPES = ["All", "Blog", "eBook", "Guide", "Video", "News"];

export function ResourcesClient({ articles }: { articles: Article[] }) {
  const [type, setType] = useState("All");
  const [q, setQ] = useState("");

  const filtered = articles.filter((a) => {
    if (type !== "All" && a.type !== type) return false;
    const term = q.toLowerCase().trim();
    if (term) {
      return (
        a.title.toLowerCase().includes(term) ||
        a.excerpt.toLowerCase().includes(term) ||
        a.tags.some((t) => t.toLowerCase().includes(term))
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between rounded-2xl bg-white border border-[#DFE6E0] p-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold border cursor-pointer transition-colors",
                type === t
                  ? "bg-[#0F1412] text-white border-[#0F1412]"
                  : "bg-[#F8FAF8] text-[#526056] border-[#DFE6E0]"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative sm:w-72">
          <Search className="h-4 w-4 text-[#526056] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Search articles..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] pl-10 pr-4 py-2 text-sm focus:bg-white focus:outline-none focus:border-[#15803D]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D2DDD4] bg-white p-12 text-center text-sm text-[#526056]">
          No resources match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col rounded-2xl bg-white border border-[#DFE6E0] overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0F1412]">
                  {article.type}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#526056]">
                  {article.category} · {article.readTimeMin} min read
                </p>
                <h2 className="mt-2 font-heading text-[19px] font-bold text-[#0F1412] leading-snug group-hover:text-[#15803D] transition-colors">
                  <Link href={`/resources/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#526056] flex-1">
                  {article.excerpt}
                </p>
                <div className="mt-5 pt-4 border-t border-[#E8EFE9] flex items-center justify-between text-xs text-[#526056]">
                  <span>{formatShortDate(article.publishedAt)}</span>
                  <Link
                    href={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0F1412] group-hover:text-[#15803D]"
                  >
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

