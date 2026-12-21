import type { Metadata } from "next";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ResourcesClient } from "@/components/resources/ResourcesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resources, Blogs & Free Psychology eBooks",
  description:
    "Read expert-informed psychology articles, mental wellness guides, and downloadable career eBooks from NuroSpark.",
};

export default function ResourcesPage() {
  const articles = getStore().articles.filter((a) => a.published);

  return (
    <div className="py-12 sm:py-16 bg-[#F8FAF8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#15803D]">
            Editorial Library
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#0F1412] tracking-tight">
            Psychology Resources &amp; Insights
          </h1>
          <p className="text-[16.5px] leading-relaxed text-[#526056]">
            Thoughtful articles, practical guides, and free psychology career eBooks written for clarity and everyday relevance.
          </p>
        </div>

        <ResourcesClient articles={articles} />
      </div>
    </div>
  );
}

