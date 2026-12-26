import type { MetadataRoute } from "next";
import { allKnowledges, allPosts } from "content-collections";
import { DATA } from "@/data/resume";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/knowledge", "/homelab", "/hardware", "/flux"];

  return [
    ...pages.map((path) => ({ url: `${DATA.url}${path}` })),
    ...allPosts.map((post) => ({
      url: `${DATA.url}/blog/${post._meta.path}`,
      lastModified:
        post.updatedAt && post.updatedAt > post.publishedAt
          ? post.updatedAt
          : post.publishedAt,
    })),
    ...allKnowledges.map((article) => ({
      url: `${DATA.url}/knowledge/${article._meta.path}`,
      lastModified: article.updatedAt,
    })),
  ];
}
