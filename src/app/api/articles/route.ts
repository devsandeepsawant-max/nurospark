import { NextResponse } from "next/server";
import { getServerSession, hasAdminAccess } from "@/lib/auth";
import { getStore, logActivity } from "@/lib/store";
import { generateId, slugify } from "@/lib/utils";

export async function GET() {
  const store = getStore();
  return NextResponse.json({ articles: store.articles });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!hasAdminAccess(session, ["SUPER_ADMIN", "EDITOR"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body.title || typeof body.title !== "string") {
      return NextResponse.json({ error: "Article title is required." }, { status: 400 });
    }
    const store = getStore();
    const article = {
      id: generateId("art"),
      slug: slugify(body.title),
      title: body.title.trim(),
      excerpt: typeof body.excerpt === "string" ? body.excerpt.trim() : "",
      content:
        typeof body.content === "string"
          ? body.content.split("\n\n").map((s: string) => s.trim()).filter(Boolean)
          : [],
      category: typeof body.category === "string" ? body.category : "Psychology Insights",
      type: (["Blog", "eBook", "Guide", "Video", "News"].includes(body.type) ? body.type : "Blog") as
        | "Blog"
        | "eBook"
        | "Guide"
        | "Video"
        | "News",
      authorName: session!.name,
      authorRole: "NuroSpark Editorial",
      readTimeMin: Number(body.readTimeMin) || 5,
      tags: Array.isArray(body.tags) ? body.tags : ["Psychology"],
      imageUrl: "/images/workshop-practice.jpg",
      featured: Boolean(body.featured),
      published: body.published ?? true,
      publishedAt: new Date().toISOString(),
    };
    store.articles.unshift(article);
    logActivity(session!.name, "ARTICLE_CREATED", "Article", article.title);
    return NextResponse.json({ article }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create article." }, { status: 400 });
  }
}

