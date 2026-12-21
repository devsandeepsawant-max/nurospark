import type { MetadataRoute } from "next";
import { getStore } from "@/lib/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.nurospark.com";
  const store = getStore();
  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/counselling",
    "/assessments",
    "/resources",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/courses" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/courses" ? 0.9 : 0.7,
  }));

  const courseRoutes = store.courses
    .filter((c) => c.published)
    .map((course) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: new Date(course.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

  const articleRoutes = store.articles
    .filter((a) => a.published)
    .map((article) => ({
      url: `${baseUrl}/resources/${article.slug}`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [...staticRoutes, ...courseRoutes, ...articleRoutes];
}

