import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import { articles } from "../lib/articles";

export const metadata: Metadata = {
  title: "Nazareth Travel Guides & Stay Tips | Faddey Inn Blogs",
  description: "Explore Nazareth, plan day trips in southern Tamil Nadu and find practical room-booking and travel tips from the Faddey Inn blogs.",
};

export default function BlogsPage() {
  return <div className="journal-page" id="top"><a className="skip-link" href="#blog-content">Skip to content</a><header className="journal-header"><Link href="/" aria-label="Faddey Inn home"><Image src="/faddey.svg" alt="Faddey Inn" width={145} height={54}/></Link><Link className="inn-button small" href="https://wa.me/917200864304">Book a Room ↗</Link></header><main id="blog-content"><div className="journal-title"><p className="eyebrow">The Faddey blogs</p><h1>Know the place.<br /><em>Enjoy the journey.</em></h1><p>Local guides, thoughtful travel tips and a closer look at Nazareth and southern Tamil Nadu.</p></div><div className="journal-grid">{[...articles].reverse().map(article=><article key={article.slug}><Link href={`/blogs/${article.slug}`}><div className="journal-card-image"><Image src={article.image} alt={article.imageAlt} fill sizes="(max-width:700px) 100vw, 50vw" /></div><p className="eyebrow">{article.category} · {article.readTime}</p><h2>{article.title}</h2><p>{article.description}</p><span className="text-link">Read the guide ↗</span></Link></article>)}</div></main><SiteFooter /></div>;
}
