import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { canonicalUrl, publicPagePaths } from "@/lib/indexing.mjs";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return [
    ...publicPagePaths.map((path) => ({ url: canonicalUrl(path) })),
    ...blogPosts.map((post) => ({
      url: canonicalUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.publishedAt),
    })),
  ];
}
