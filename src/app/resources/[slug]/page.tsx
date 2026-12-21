import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStore } from "@/lib/store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleActions } from "@/components/resources/ArticleActions";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getStore().articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [{ url: article.imageUrl }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = getStore();
  const article = store.articles.find((a) => a.slug === slug && a.published);
  if (!article) notFound();

  const related = store.articles.filter((a) => a.published && a.id !== article.id).slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: { "@type": "Organization", name: article.authorName },
    datePublished: article.publishedAt,
  };

  return (
    <article className="py-12 sm:py-16 bg-[#FAF9F6]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: article.title },
          ]}
        />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[#F0EDFA] px-3 py-1 text-[#6554C0]">{article.type}</span>
            <span className="text-[#5D6473]">{article.category}</span>
            <span className="text-[#5D6473]">· {article.readTimeMin} min read</span>
            <span className="text-[#5D6473]">· {formatShortDate(article.publishedAt)}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#17233B] leading-[1.12] tracking-tight">
            {article.title}
          </h1>
          <p className="text-[18px] leading-relaxed text-[#5D6473]">{article.excerpt}</p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E6E2DA]">
            <div className="text-sm">
              <p className="font-semibold text-[#17233B]">{article.authorName}</p>
              <p className="text-xs text-[#5D6473]">{article.authorRole}</p>
            </div>
            <ArticleActions article={article} />
          </div>
        </header>

        <div className="relative h-72 sm:h-[420px] w-full rounded-3xl overflow-hidden border border-[#E6E2DA] shadow-sm">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 850px"
            className="object-cover"
          />
        </div>

        <div className="rounded-3xl bg-white border border-[#E6E2DA] p-7 sm:p-11 space-y-5 text-[16.5px] leading-[1.82] text-[#292D36]">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white border border-[#E6E2DA] px-3 py-1 text-xs text-[#5D6473]">
              #{tag}
            </span>
          ))}
        </div>

        <section className="pt-10 border-t border-[#E6E2DA] space-y-5">
          <h2 className="font-heading text-2xl font-bold text-[#17233B]">Related Reading</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/resources/${r.slug}`}
                className="rounded-2xl bg-white border border-[#E6E2DA] p-5 hover:border-[#6554C0]/40 transition-colors"
              >
                <p className="text-xs font-semibold text-[#6554C0]">{r.type}</p>
                <h3 className="mt-1.5 font-heading font-bold text-[#17233B] text-[15px] leading-snug">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
    </article>
  );
}

