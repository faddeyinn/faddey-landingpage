import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import { notFound } from "next/navigation";
import { articles } from "../../lib/articles";

type Props = { params: Promise<{slug:string}> };
const DEFAULT_BOOKING = { eyebrow: "Make Nazareth your starting point", heading: "Planning a stay?", copy: "Ask about Standard AC and Deluxe AC rooms at Faddey Inn.", message: "Hello Faddey Inn, I read your guide and would like to enquire about a room." };
const whatsappLink = (message: string) => `https://wa.me/917200864304?text=${encodeURIComponent(message)}`;
export const dynamicParams = false;
export function generateStaticParams() { return articles.map(article=>({slug:article.slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug}=await params;
  const article=articles.find(item=>item.slug===slug);
  if(!article) notFound();
  return {title:`${article.title} | Faddey Inn`,description:article.description,openGraph:{title:article.title,description:article.description,type:"article"}};
}
export default async function ArticlePage({params}:Props) {
  const {slug}=await params;
  const article=articles.find(item=>item.slug===slug);
  if(!article) notFound();
  const booking=article.booking ?? DEFAULT_BOOKING;
  const schema={"@context":"https://schema.org","@type":"BlogPosting",headline:article.title,description:article.description,author:{"@type":"Organization",name:"Faddey Inn"},publisher:{"@type":"Organization",name:"Faddey Inn"},inLanguage:"en-IN",articleSection:article.category};
  return <div className="journal-page article-page" id="top"><a className="skip-link" href="#blog-content">Skip to content</a><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><header className="journal-header"><Link href="/" aria-label="Faddey Inn home"><Image src="/faddey.svg" alt="Faddey Inn" width={145} height={54}/></Link><Link className="text-link" href="/blogs">All blogs ↗</Link></header><main id="blog-content"><article><header className="article-title"><p className="eyebrow">{article.category} · {article.readTime}</p><h1>{article.title}</h1><p>{article.description}</p><p className="article-byline">By Faddey Inn · Nazareth, Tamil Nadu</p></header><div className="article-hero"><Image src={article.image} alt={article.imageAlt} fill sizes="(max-width:1000px) 100vw, 1000px" priority/></div><div className="article-body"><nav className="article-contents" aria-label="In this guide"><p className="eyebrow">In this guide</p>{article.sections.map((section,index)=><a href={`#section-${index+1}`} key={section.heading}>{section.heading} ↓</a>)}</nav>{article.sections.map((section,index)=><section key={section.heading} id={`section-${index+1}`}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{index===1 && article.booking && <aside className="article-nudge"><p>{booking.copy}</p><a href={whatsappLink(booking.message)}>Ask about rooms ↗</a></aside>}</section>)}{article.sources.length>0 && <aside className="article-sources"><h2>Further reading</h2>{article.sources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>)}</aside>}<div className="article-booking"><p className="eyebrow">{booking.eyebrow}</p><h2>{booking.heading}</h2><p>{booking.copy}</p><a className="inn-button" href={whatsappLink(booking.message)}>Check availability on WhatsApp ↗</a><Link className="text-link" href="/#discovery-map">Explore the discovery map ↗</Link></div><h2>More from the blogs</h2><div className="related-guides">{articles.filter(item=>item.slug!==article.slug).slice(0,3).map(item=><Link key={item.slug} href={`/blogs/${item.slug}`}>{item.title} ↗</Link>)}</div></div></article></main><SiteFooter /></div>;
}
