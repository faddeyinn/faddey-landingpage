import { articles } from "../../lib/articles";

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET(request: Request) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
  const items = articles.map(article => `    <item>
      <title>${escape(article.title)}</title>
      <link>${origin}/blogs/${article.slug}</link>
      <guid isPermaLink="true">${origin}/blogs/${article.slug}</guid>
      <category>${escape(article.category)}</category>
      <description>${escape(article.description)}</description>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Faddey Inn Blogs</title>
    <link>${origin}/blogs</link>
    <atom:link href="${origin}/blogs/rss.xml" rel="self" type="application/rss+xml" />
    <description>Festivals, local food and day trips around Nazareth, Tamil Nadu — from Faddey Inn.</description>
    <language>en-IN</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
