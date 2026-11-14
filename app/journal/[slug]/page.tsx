import { permanentRedirect } from "next/navigation";
import { articles } from "../../lib/articles";

export function generateStaticParams() { return articles.map(article => ({slug: article.slug})); }
export default async function ArticleRedirect({params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params;
  permanentRedirect(`/blogs/${encodeURIComponent(slug)}`);
}
