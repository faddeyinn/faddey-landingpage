import type { Metadata } from "next";
import SiteFooter from "../components/SiteFooter";
import BlogIndex from "../components/BlogIndex";
import Link from "next/link";
import { BlogArt, BlogHeader } from "../components/BlogParts";
import { articles } from "../lib/articles";
import { bookingFor, whatsappLink } from "../lib/blog-booking";
import { Pin } from "lucide-react";

// The post shown in the hero; it is left out of the list below.
const PINNED_SLUG = "nazareth-tamil-nadu-travel-guide";
const FEATURED_SLUG = "tirunelveli-halwa-guide";

export const metadata: Metadata = {
  title: "Nazareth Travel Guides, Festivals & Local Food | Faddey Inn Blogs",
  description: "Festivals, local sweets and day trips around Nazareth, Tamil Nadu — with practical tips and AC rooms at Faddey Inn to come back to.",
  alternates: { types: { "application/rss+xml": "/blogs/rss.xml" } },
  openGraph: { title: "Faddey Inn Blogs", images: [{ url: "/images/blog/day-trips-from-nazareth.jpg", alt: "The rocky seashore beside the Tiruchendur Murugan temple" }] },
};

export default function BlogsPage() {
  const pinned = articles.find(article => article.slug === PINNED_SLUG) ?? articles[0];
  const cards = articles.filter(article => article.slug !== pinned.slug).sort((a, b) => Number(b.slug === FEATURED_SLUG) - Number(a.slug === FEATURED_SLUG)).map(({ slug, title, description, category, readTime, image, imageAlt, ...rest }) => ({ slug, title, description, category, readTime, image, imageAlt, bookingMessage: bookingFor({ slug, title, description, category, readTime, image, imageAlt, ...rest }).message }));
  return <div className="journal-page blog-page" id="top">
    <a className="skip-link" href="#blog-content">Skip to content</a>
    <BlogHeader />
    <main id="blog-content">
      <section className="blog-hero">
        <div><p className="eyebrow">The Faddey blogs</p><h1>Festivals, flavours<br /><em>&amp; places worth the trip.</em></h1><p>Local guides to southern Tamil Nadu — from Kulasai Dasara to Tirunelveli halwa — written by the people who’ll host you in Nazareth.</p><a className="blog-rss" href="/blogs/rss.xml">RSS feed</a></div>
        <article className="blog-pinned">
          <Link href={`/blogs/${pinned.slug}`} className="blog-pinned-art"><BlogArt article={pinned} sizes="(max-width:900px) 100vw, 40vw" priority /><span className="blog-pin-badge"><Pin size={13} aria-hidden="true" /> Pinned</span></Link>
          <div className="blog-pinned-copy">
            <p className="blog-meta"><span>{pinned.category}</span>{pinned.readTime}</p>
            <h2><Link href={`/blogs/${pinned.slug}`}>{pinned.title}</Link></h2>
            <div className="blog-card-actions"><Link className="blog-read" href={`/blogs/${pinned.slug}`}>Read the guide</Link><a className="blog-book" href={whatsappLink(bookingFor(pinned).message)}>Book for this trip</a></div>
          </div>
        </article>
      </section>
      <BlogIndex cards={cards} />
    </main>
    <SiteFooter />
  </div>;
}
