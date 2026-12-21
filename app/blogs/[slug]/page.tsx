import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import { BookingForm } from "../../components/BlogBooking";
import { BlogArt, BlogHeader } from "../../components/BlogParts";
import BlogShare from "../../components/BlogShare";
import { notFound } from "next/navigation";
import { articles } from "../../lib/articles";
import { bookingFor, PHONE, PHONE_LABEL, whatsappLink } from "../../lib/blog-booking";
import { Check } from "lucide-react";

type Props = { params: Promise<{slug:string}> };
export const dynamicParams = false;
export function generateStaticParams() { return articles.map(article=>({slug:article.slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug}=await params;
  const article=articles.find(item=>item.slug===slug);
  if(!article) notFound();
  return {title:`${article.title} | Faddey Inn`,description:article.description,openGraph:{title:article.title,description:article.description,type:"article",images:[{url:article.image,alt:article.imageAlt}]},twitter:{card:"summary_large_image",images:[article.image]},alternates:{types:{"application/rss+xml":"/blogs/rss.xml"}}};
}
export default async function ArticlePage({params}:Props) {
  const {slug}=await params;
  const article=articles.find(item=>item.slug===slug);
  if(!article) notFound();
  const booking=bookingFor(article);
  const related=[...articles.filter(item=>item.slug!==article.slug&&item.category===article.category),...articles.filter(item=>item.slug!==article.slug&&item.category!==article.category)].slice(0,3);
  const schema={"@context":"https://schema.org","@type":"BlogPosting",headline:article.title,description:article.description,author:{"@type":"Organization",name:"Faddey Inn"},publisher:{"@type":"Organization",name:"Faddey Inn"},inLanguage:"en-IN",articleSection:article.category};
  return <div className="journal-page blog-page article-page" id="top">
    <a className="skip-link" href="#blog-content">Skip to content</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <BlogHeader />
    <main id="blog-content">
      <header className="post-hero">
        <nav className="post-crumbs" aria-label="Breadcrumb"><Link href="/blogs">Blogs</Link><span aria-hidden="true">/</span>{article.category}</nav>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <p className="blog-meta"><span>{article.category}</span>{article.readTime} · By Faddey Inn, Nazareth</p>
      </header>
      <div className="post-art"><BlogArt article={article} sizes="(max-width:1200px) 100vw, 1200px" priority /></div>
      {article.imageCredit && <p className="post-art-credit">Photo: <a href={article.imageCredit.url} target="_blank" rel="noreferrer">{article.imageCredit.author}</a>{article.imageCredit.license ? `, ${article.imageCredit.license}` : ""}{article.imageCredit.source === "none" ? "" : ` via ${article.imageCredit.source ?? "Wikimedia Commons"}`}</p>}
      <div className="post-layout">
        <article className="post-body">
          {article.sections.map((section,index)=><section key={section.heading} id={`section-${index+1}`}>
            <h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
            {index===1 && <aside className="article-nudge"><p><strong>{booking.eyebrow}.</strong> {booking.copy}</p><a href={whatsappLink(booking.message)}>Ask about rooms</a></aside>}
          </section>)}
          {article.sources.length>0 && <aside className="article-sources"><h2>Further reading</h2>{article.sources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title}</a>)}</aside>}
          <BlogShare title={article.title} />
          <section className="post-booking" aria-labelledby="post-booking-title">
            <div className="post-booking-art"><Image src="/images/faddey-property-6.png" alt="A made-up double room at Faddey Inn" fill sizes="(max-width:900px) 100vw, 360px" /></div>
            <div><p className="eyebrow">{booking.eyebrow}</p><h2 id="post-booking-title">{booking.heading}</h2><p>{booking.copy}</p><BookingForm message={booking.message} /><p className="blog-hero-note">Prefer to talk? <a href={`tel:${PHONE}`}>Call {PHONE_LABEL}</a></p></div>
          </section>
        </article>
        <aside className="post-aside" aria-label="Guide contents and booking">
          <nav className="post-contents" aria-label="In this guide"><p className="eyebrow">In this guide</p><ol>{article.sections.map((section,index)=><li key={section.heading}><a href={`#section-${index+1}`}>{section.heading}</a></li>)}</ol></nav>
          <div className="post-aside-card">
            <div className="post-aside-art"><Image src="/images/faddey-property-5.png" alt="Faddey Inn AC room" fill sizes="340px" /></div>
            <div className="post-aside-copy"><p className="eyebrow">Stay at Faddey Inn</p><h2>{booking.heading}</h2><ul><li><Check size={14} aria-hidden="true" />Deluxe &amp; Executive AC rooms</li><li><Check size={14} aria-hidden="true" />Hot water · Wi-Fi · Power backup</li><li><Check size={14} aria-hidden="true" />Car parking · Vazhaiyadi, Nazareth</li></ul><BookingForm message={booking.message} compact /><a className="post-aside-call" href={`tel:${PHONE}`}>or call {PHONE_LABEL}</a></div>
          </div>
        </aside>
      </div>
      <section className="post-related" aria-labelledby="related-title"><h2 id="related-title">Plan more of your trip</h2><div className="blog-grid">{related.map(item=><article className="blog-card" key={item.slug}><Link href={`/blogs/${item.slug}`} className="blog-card-art"><BlogArt article={item} sizes="(max-width:700px) 100vw, 33vw" /></Link><p className="blog-meta"><span>{item.category}</span>{item.readTime}</p><h3><Link href={`/blogs/${item.slug}`}>{item.title}</Link></h3><div className="blog-card-actions"><Link className="blog-read" href={`/blogs/${item.slug}`}>Read</Link><a className="blog-book" href={whatsappLink(bookingFor(item).message)}>Book for this trip</a></div></article>)}</div></section>
    </main>
    <div className="post-mobile-bar"><span>{booking.heading}</span><a href={whatsappLink(booking.message)}>Check availability</a></div>
    <SiteFooter />
  </div>;
}
