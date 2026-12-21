import Image from "next/image";
import Link from "next/link";
import type { Article } from "../lib/articles";
import { artFor, PHONE, whatsappLink } from "../lib/blog-booking";

export function BlogArt({ article, sizes, priority = false, eager = false }: { article: Article; sizes: string; priority?: boolean; eager?: boolean }) {
  const art = artFor(article);
  return art.isMap
    ? <span className="blog-art map-crop" role="img" aria-label={article.imageAlt} style={{ backgroundImage: `url(${art.src})`, backgroundPosition: art.focus }} />
    : <span className="blog-art"><Image src={art.src} alt={article.imageAlt} fill sizes={sizes} priority={priority} loading={priority ? undefined : eager ? "eager" : undefined} /></span>;
}

export function BlogHeader() {
  return <header className="blog-header">
    <Link href="/" aria-label="Faddey Inn home"><Image src="/faddey-logo-ink.png" alt="Faddey Inn" width={859} height={1163} /></Link>
    <nav aria-label="Site"><Link href="/#rooms">Rooms</Link><Link href="/#discovery-map">Map</Link><Link href="/blogs">Blogs</Link></nav>
    <div className="blog-header-actions"><a className="blog-call" href={`tel:${PHONE}`} aria-label="Call Faddey Inn">Call</a><a className="blog-cta" href={whatsappLink("Hello Faddey Inn, I’d like to check room availability.")}>Book a room</a></div>
  </header>;
}
