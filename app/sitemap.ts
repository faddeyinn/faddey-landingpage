import type { MetadataRoute } from "next";
import { articles } from "./lib/articles";
import { siteUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blogs` },
    ...articles.map(article => ({ url: `${siteUrl}/blogs/${article.slug}` })),
  ];
}
