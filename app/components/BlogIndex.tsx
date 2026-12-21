"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import type { Article } from "../lib/articles";
import { artFor, whatsappLink } from "../lib/blog-booking";
import { Check } from "lucide-react";

type Card = Pick<Article, "slug" | "title" | "description" | "category" | "readTime" | "image" | "imageAlt"> & { bookingMessage: string };

function CardArt({ card, sizes }: { card: Card; sizes: string }) {
  const art = artFor(card);
  return art.isMap
    ? <span className="blog-art map-crop" role="img" aria-label={card.imageAlt} style={{ backgroundImage: `url(${art.src})`, backgroundPosition: art.focus }} />
    : <span className="blog-art"><Image src={art.src} alt={card.imageAlt} fill sizes={sizes} /></span>;
}

export default function BlogIndex({ cards }: { cards: Card[] }) {
  const groups = ["All", "Festivals", "Local flavours", "Day trips & heritage", "Stay tips"];
  const groupOf = (category: string) => category === "Festivals" ? "Festivals" : category === "Local flavours" ? "Local flavours" : /guide|heritage|Pilgrimage|Faith|Nature|Museum|Tirunelveli/i.test(category) ? "Day trips & heritage" : "Stay tips";
  const [group, setGroup] = useState("All");
  const shown = cards.filter(card => group === "All" || groupOf(card.category) === group);
  const [featured, ...rest] = shown;

  return <>
    <div className="blog-filters" role="group" aria-label="Filter blogs">{groups.map(item => <button key={item} aria-pressed={group === item} onClick={() => setGroup(item)}>{item}</button>)}</div>
    {featured && <article className="blog-featured">
      <Link href={`/blogs/${featured.slug}`} className="blog-featured-art"><CardArt card={featured} sizes="(max-width:900px) 100vw, 60vw" /></Link>
      <div className="blog-featured-copy">
        <p className="blog-meta"><span>{featured.category}</span>{featured.readTime}</p>
        <h2><Link href={`/blogs/${featured.slug}`}>{featured.title}</Link></h2>
        <p>{featured.description}</p>
        <div className="blog-card-actions"><Link className="blog-read" href={`/blogs/${featured.slug}`}>Read the guide</Link><a className="blog-book" href={whatsappLink(featured.bookingMessage)}>Book for this trip</a></div>
      </div>
    </article>}
    <div className="blog-grid">
      {rest.map((card, index) => <Fragment key={card.slug}>
        <article className="blog-card">
          <Link href={`/blogs/${card.slug}`} className="blog-card-art"><CardArt card={card} sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 33vw" /></Link>
          <p className="blog-meta"><span>{card.category}</span>{card.readTime}</p>
          <h3><Link href={`/blogs/${card.slug}`}>{card.title}</Link></h3>
          <p>{card.description}</p>
          <div className="blog-card-actions"><Link className="blog-read" href={`/blogs/${card.slug}`}>Read</Link><a className="blog-book" href={whatsappLink(card.bookingMessage)}>Book for this trip</a></div>
        </article>
        {index === 5 && <aside className="blog-banner">
          <div className="blog-banner-art"><Image src="/images/faddey-property-5.png" alt="Faddey Inn AC room with a double bed" fill sizes="(max-width:900px) 100vw, 40vw" /></div>
          <div className="blog-banner-copy"><p className="eyebrow">Faddey Inn · Vazhaiyadi, Nazareth</p><h3>Every journey here ends in a good night’s sleep.</h3><ul><li><Check size={14} aria-hidden="true" />Deluxe &amp; Executive AC rooms</li><li><Check size={14} aria-hidden="true" />Hot water · Wi-Fi · Power backup</li><li><Check size={14} aria-hidden="true" />On-site car parking</li></ul><a className="blog-cta" href={whatsappLink("Hello Faddey Inn, I’d like to check room availability.")}>Check availability</a></div>
        </aside>}
      </Fragment>)}
    </div>
  </>;
}
