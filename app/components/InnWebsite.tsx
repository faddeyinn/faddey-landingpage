"use client";

import Image from "next/image";
import DiscoveryMap from "./DiscoveryMap";
import InnHighlights from "./InnHighlights";
import ExploreGallery from "./ExploreGallery";
import SiteFooter from "./SiteFooter";
import { SmoothScroll, ScrollStatement, ScrollMoments } from "./ScrollExperience";
import Link from "next/link";
import { articles } from "../lib/articles";
import { useEffect, useRef, useState } from "react";
import { Car, Cctv, ChevronLeft, ChevronRight, CigaretteOff, MessageCircle, Pause, Play, ShowerHead, Snowflake, Wifi, Zap } from "lucide-react";
import { BlogArt } from "./BlogParts";

const whatsapp = "https://wa.me/917200864304";
const categories = ["All discoveries", "Coast & water", "Faith & heritage", "Nature", "Local life"];
const places = [
  { name: "Tiruchendur", category: "Faith & heritage", detail: "The seashore Murugan temple and a walk beside the Bay of Bengal.", query: "Tiruchendur Murugan Temple" },
  { name: "Manapad", category: "Coast & water", detail: "Coastal cliffs, a fishing village and the historic Holy Cross Church.", query: "Manapad Holy Cross Church" },
  { name: "Nalumavadi", category: "Faith & heritage", detail: "Visit Jesus Redeems Ministries at the Tabernacle of God.", query: "Jesus Redeems Tabernacle of God Nalumavadi" },
  { name: "Korkai & Adichanallur", category: "Faith & heritage", detail: "Discover the region’s ancient port history and archaeological heritage.", query: "Adichanallur Museum" },
  { name: "Theri Kaadu", category: "Nature", detail: "An extraordinary landscape of red sand dunes in Thoothukudi district.", query: "Theri Kaadu Tamil Nadu" },
  { name: "Punnaikayal", category: "Coast & water", detail: "Estuary scenery where the Tamirabarani reaches the sea.", query: "Punnaikayal Tamil Nadu" },
  { name: "Vallanadu", category: "Nature", detail: "Blackbuck habitat in a distinctive dry scrub landscape. Check visitor access before travelling.", query: "Vallanadu Blackbuck Sanctuary" },
  { name: "Mudalur & Udankudi", category: "Local life", detail: "Church heritage in Mudalur; palm jaggery and local flavours in Udankudi.", query: "Udankudi Tamil Nadu" },
  { name: "Thoothukudi", category: "Faith & heritage", detail: "Our Lady of Snows Basilica and the maritime character of the Pearl City.", query: "Our Lady of Snows Basilica Thoothukudi" },
  { name: "Tirunelveli & Palayamkottai", category: "Local life", detail: "Nellaiappar Temple, local halwa and the educational heritage of Palayamkottai.", query: "Nellaiappar Temple Tirunelveli" },
  { name: "Kayalpattinam", category: "Faith & heritage", detail: "A historic coastal town with Islamic heritage and local food traditions.", query: "Kayalpattinam Tamil Nadu" },
  { name: "Kulasekarapattinam", category: "Faith & heritage", detail: "Mutharamman Temple, known for its vibrant Dasara celebrations.", query: "Kulasekarapattinam Mutharamman Temple" },
];
const heroSlides = [
  { src: "hero-towels.jpg", caption: "Fresh linens, daily", alt: "Fresh white towels rolled on a polished wooden bench at Faddey Inn" },
  { src: "executive-room.jpg", caption: "The Executive room", alt: "Faddey Inn Executive room with a wide double bed, wooden wardrobe and cane chair" },
  { src: "hero-key-tags.jpg", caption: "Your key, your quiet", alt: "Black and gold Faddey Inn room key tags for rooms 102, 105, 108 and 110" },
  { src: "deluxe-room.jpg", caption: "The Deluxe room", alt: "Faddey Inn Deluxe room with a double bed, wooden headboard and wardrobe" },
  { src: "deluxe-room-2.jpg", caption: "Deluxe, with AC and a wall fan", alt: "Faddey Inn Deluxe room with a double bed, wall-mounted AC, wardrobe and bench" },
  { src: "deluxe-room-3.jpg", caption: "Welcome to your room", alt: "Faddey Inn Deluxe room seen through its open wooden door" },
  { src: "deluxe-room-4.jpg", caption: "Crisp linen, warm wood", alt: "Double bed with white linen, wooden headboard and bedside table in a Faddey Inn Deluxe room" },
  { src: "deluxe-room-tv.jpg", caption: "TV, cane chair and en-suite", alt: "Faddey Inn Deluxe room with a wall-mounted TV, cane chair and the attached bathroom" },
  { src: "hero-sitting-corner.jpg", caption: "A corner to unwind", alt: "Two cane chairs and a wooden table with a small festive tree at Faddey Inn" },
  { src: "hero-room-keys.jpg", caption: "Ready when you arrive", alt: "A row of Faddey Inn room keys with gold-lettered tags on a wooden counter" },
  { src: "hero-no-smoking-sign.jpg", caption: "Calm, smoke-free stays", alt: "No smoking and no drinking sign on a wooden door at Faddey Inn" },
  { src: "hero-wardrobe.jpg", caption: "Hand-finished wood", alt: "Wooden wardrobe with a mirror door beside a bench of rolled towels at Faddey Inn" },
];

const deluxePhotos = [
  { src: "deluxe-room.jpg", alt: "Faddey Inn Deluxe room with a double bed, wooden headboard, bedside table and wardrobe" },
  { src: "deluxe-room-2.jpg", alt: "Deluxe room with a double bed, wall-mounted AC, wardrobe and bench" },
  { src: "deluxe-room-3.jpg", alt: "Deluxe room seen through its open wooden door" },
  { src: "deluxe-room-4.jpg", alt: "Double bed with white linen, wooden headboard and bedside table" },
  { src: "deluxe-room-tv.jpg", alt: "Deluxe room with a wall-mounted TV, cane chair and the attached bathroom" },
];

const executivePhotos = [
  { src: "executive-room-4.jpg", alt: "Faddey Inn Executive room with a wide double bed, wall-mounted AC and TV, overhead cabinets and a wooden bench" },
  { src: "executive-room.jpg", alt: "Faddey Inn Executive room with a wide double bed, wooden wardrobe and cane chair" },
  { src: "executive-room-2.jpg", alt: "Executive room with a wide double bed, wooden headboard, wardrobe and cane chairs by the door" },
  { src: "executive-room-3.jpg", alt: "Executive room with a mirrored wooden wardrobe, double bed, wall-mounted AC and cane chair" },
];

const facilities = [
  { icon: Snowflake, name: "Air conditioning", copy: "Every room is air-conditioned, so you can come back from the coast or the temple crowds and cool down properly.", image: "deluxe-room.jpg", alt: "Deluxe room with its wall-mounted air conditioner" },
  { icon: ShowerHead, name: "24/7 hot water", copy: "Hot water around the clock, for early temple starts and late returns alike.", image: "hero-towels.jpg", alt: "Fresh white towels rolled on a wooden bench" },
  { icon: Wifi, name: "24/7 Wi-Fi", copy: "Stay connected to plan the next day, share the photos or catch up on work.", image: "hero-sitting-corner.jpg", alt: "Two cane chairs and a wooden table in a quiet corner" },
  { icon: Zap, name: "24/7 power backup", copy: "Power backup keeps the lights and fans on, whatever the weather does.", image: "executive-room.jpg", alt: "Executive room with a wide double bed" },
  { icon: Car, name: "Car parking", copy: "On-site parking for guests arriving by car, taxi or on a family road trip.", image: "car-parking.jpg", alt: "The gated, paved driveway into Faddey Inn, lined with potted palms" },
  { icon: Cctv, name: "CCTV surveillance", copy: "CCTV across the common areas for added peace of mind.", image: "faddey-property-4.png", alt: "The illuminated tiled corridor at Faddey Inn" },
  { icon: CigaretteOff, name: "Smoke & alcohol-free", copy: "A calm, family-friendly house: no smoking and no drinking on the premises.", image: "hero-no-smoking-sign.jpg", alt: "No smoking and no drinking sign on a wooden door" },
];

const galleryPhotos = [
  { src: "hero-wardrobe.jpg", caption: "Hand-finished wood", alt: "Wooden wardrobe with a mirror door beside a bench of rolled towels" },
  { src: "hero-sitting-corner.jpg", caption: "A quiet corner", alt: "Two cane chairs and a wooden table with a small festive tree" },
  { src: "hero-towels.jpg", caption: "Fresh linens, daily", alt: "Fresh white towels rolled on a polished wooden bench" },
  { src: "faddey-property-4.png", caption: "A welcoming arrival", alt: "The illuminated tiled corridor at Faddey Inn" },
];

const circuits = [
  { title: "Temples on the shore", stops: ["Nazareth", "Tiruchendur", "Kulasekarapattinam", "Manapad", "Nazareth"], note: "Murugan’s seashore temple, Kulasai’s Mutharamman and Manapad’s clifftop church — with sea breeze all the way.", destination: "Manapad", waypoints: "Tiruchendur|Kulasekarapattinam" },
  { title: "Stories of the south", stops: ["Nazareth", "Korkai", "Adichanallur", "Srivaikuntam", "Nazareth"], note: "Ancient trade, archaeology and the Tamirabarani region.", destination: "Srivaikuntam", waypoints: "Korkai|Adichanallur" },
  { title: "Closer to local life", stops: ["Nazareth", "Mudalur", "Nalumavadi", "Udankudi", "Nazareth"], note: "Living heritage, places of prayer and palm-jaggery country.", destination: "Udankudi", waypoints: "Mudalur|Nalumavadi" },
];

export default function InnWebsite() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [facility, setFacility] = useState(0);
  const [deluxeSlide, setDeluxeSlide] = useState(0);
  const [executiveSlide, setExecutiveSlide] = useState(0);
  const [category, setCategory] = useState(categories[0]);
  const [circuit, setCircuit] = useState(0);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menu);
    return () => document.documentElement.classList.remove("menu-open");
  }, [menu]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    root.current?.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setSlide(value => (value + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);
  const route = circuits[circuit];
  return <div ref={root} className="inn-site" id="top">
    <SmoothScroll />
    <a className="skip-link" href="#content">Skip to content</a>
    <header className="inn-header">
      <a href="#home" aria-label="Faddey Inn home"><Image src="/faddey-logo-cream.png" alt="Faddey Inn" width={859} height={1163} priority /></a>
      <nav id="main-navigation" aria-label="Main navigation" className={menu ? "inn-nav open" : "inn-nav"}>
        {[["Our story", "about"], ["Stay", "rooms"], ["Discover", "experiences"], ["Find us", "location"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
      <Link href="/blogs" onClick={() => setMenu(false)}>Blogs</Link>
        <div className="mobile-menu-extras"><a className="lux-pill" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay.`} onClick={() => setMenu(false)}>Book on WhatsApp <span className="lux-pill-icon"><MessageCircle size={15} aria-hidden="true" /></span></a><a className="mobile-menu-phone" href="tel:+917200864304">+91 72008 64304</a><p>35/9, First St, YMCA Square, Vazhaiyadi, Nazareth</p></div></nav>
      <a className="inn-button small" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay.`}>Book a Room</a>
      <button className="menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>{menu ? "Close −" : "Menu +"}</button>
    </header>
    <main id="content">
      <section id="home" className="inn-hero lux-hero">
        <div className="lux-hero-frame">
          {heroSlides.map((photo,index) => <div key={photo.src} className={`inn-hero-photo ${slide === index ? "active" : ""}`} aria-hidden={slide !== index}><Image src={`/images/${photo.src}`} alt={photo.alt} fill sizes="100vw" priority={index === 0} /></div>)}
          <div className="inn-hero-shade" />
          <h1 className="lux-wordmark"><span aria-hidden="true">FADDEY</span><span className="sr-only">Faddey Inn: somewhere to rest in Nazareth, Tamil Nadu</span></h1>
          <div className="lux-hero-intro"><p className="eyebrow">Inn · Nazareth · Tamil Nadu</p><p className="lux-hero-line">Somewhere to rest.<br /><em>So much to discover.</em></p><a className="lux-pill light" href="#rooms">Find your room</a></div>
          <aside className="lux-hero-card" aria-label="Slideshow">
            <button className="lux-hero-thumb" onClick={() => setSlide((slide + 1) % heroSlides.length)} aria-label={`Show next image: ${heroSlides[(slide + 1) % heroSlides.length].caption}`}><Image key={slide} src={`/images/${heroSlides[(slide + 1) % heroSlides.length].src}`} alt="" fill sizes="320px" /></button>
            <div className="lux-hero-card-row">
              <div aria-live="polite"><span className="lux-hero-index">{String(slide + 1).padStart(2, "0")}/</span><p>{heroSlides[slide].caption}</p></div>
              <div className="lux-hero-nav">
                <button onClick={() => setSlide((slide - 1 + heroSlides.length) % heroSlides.length)} aria-label="Previous image"><ChevronLeft size={18} aria-hidden="true" /></button>
                <button onClick={() => setSlide((slide + 1) % heroSlides.length)} aria-label="Next image"><ChevronRight size={18} aria-hidden="true" /></button>
                <button onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>
              </div>
            </div>
            <span className="slide-progress" aria-hidden="true"><i key={`${slide}-${paused}`} className={paused ? "paused" : ""} /></span>
          </aside>
        </div>
      </section>
      <section id="about" className="inn-intro inn-section" data-reveal><p className="eyebrow">A new stay. A familiar warmth.</p><h2>Come for the journey.<br /><em>Feel at home in Nazareth.</em></h2><p>Welcome to Faddey Inn, a newly opened lodge in Vazhaiyadi, Nazareth. Whether you’re here for family, pilgrimage or a few days exploring the south, settle into a clean, air-conditioned room and enjoy a warm, personal welcome.</p><a className="inn-button" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20book%20a%20room.%20Please%20share%20availability%20and%20rates.`}>Book a Room</a></section>
      <InnHighlights />
      <ScrollStatement />
      <ScrollMoments />
      <section id="rooms" className="lux-rooms inn-section">
        <h2 className="lux-title" data-reveal>Two rooms, one promise:<br /><em>a quiet night in Nazareth.</em></h2>
        <div className="lux-rooms-grid">
          <article className="lux-room-dark" data-reveal>
            <div className="lux-room-photo">{deluxePhotos.map((photo,index) => <div key={photo.src} className={`lux-room-slide ${deluxeSlide === index ? "active" : ""}`} aria-hidden={deluxeSlide !== index}><Image src={`/images/${photo.src}`} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 40vw" /></div>)}<span className="lux-tag">Air-conditioned · Double bed</span>
              <div className="lux-room-controls"><button onClick={() => setDeluxeSlide((deluxeSlide - 1 + deluxePhotos.length) % deluxePhotos.length)} aria-label="Previous Deluxe photo"><ChevronLeft size={16} aria-hidden="true" /></button><span>{deluxeSlide + 1} / {deluxePhotos.length}</span><button onClick={() => setDeluxeSlide((deluxeSlide + 1) % deluxePhotos.length)} aria-label="Next Deluxe photo"><ChevronRight size={16} aria-hidden="true" /></button></div>
              <div className="lux-room-dots" aria-hidden="true">{deluxePhotos.map((photo,index) => <i key={photo.src} className={deluxeSlide === index ? "on" : ""} />)}</div></div>
            <h3>Deluxe AC</h3>
            <p>A comfortable place to unwind after a day out, with warm wood and crisp white linen.</p>
            <a className="lux-pill" href={`${whatsapp}?text=${encodeURIComponent("Hello Faddey Inn, please share availability, photos and rates for a Deluxe AC room.")}`}>Enquire about Deluxe <span className="lux-pill-icon"><MessageCircle size={15} aria-hidden="true" /></span></a>
          </article>
          <div className="lux-rooms-side">
            <div className="lux-rooms-intro" data-reveal>
              <a className="lux-pill dark" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20book%20a%20room.%20Please%20share%20availability%20and%20rates.`}>Book a room <span className="lux-pill-icon"><MessageCircle size={15} aria-hidden="true" /></span></a>
              <p>Deluxe AC and Executive AC rooms in Vazhaiyadi, Nazareth: hot water, Wi-Fi, power backup and parking, with a warm welcome at the door.</p>
            </div>
            <article className="lux-room-glass" data-reveal>
              {executivePhotos.map((photo,index) => <div key={photo.src} className={`lux-room-slide ${executiveSlide === index ? "active" : ""}`} aria-hidden={executiveSlide !== index}><Image src={`/images/${photo.src}`} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 55vw" /></div>)}
              <div className="lux-room-controls top"><button onClick={() => setExecutiveSlide((executiveSlide - 1 + executivePhotos.length) % executivePhotos.length)} aria-label="Previous Executive photo"><ChevronLeft size={16} aria-hidden="true" /></button><span>{executiveSlide + 1} / {executivePhotos.length}</span><button onClick={() => setExecutiveSlide((executiveSlide + 1) % executivePhotos.length)} aria-label="Next Executive photo"><ChevronRight size={16} aria-hidden="true" /></button></div>
              <div className="lux-glass">
                <div><span className="lux-tag">More room to settle in</span><h3>Executive AC</h3></div>
                <a className="lux-round" href={`${whatsapp}?text=${encodeURIComponent("Hello Faddey Inn, please share availability, photos and rates for an Executive AC room.")}`} aria-label="Enquire about the Executive AC room"><MessageCircle size={20} aria-hidden="true" /></a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="lux-facilities" aria-labelledby="facilities-title">
        <div className="lux-facilities-inner">
          <h2 id="facilities-title" className="lux-title light" data-reveal>Everything you need,<br /><em>nothing you don’t.</em></h2>
          <p className="lux-facilities-lede">Simple, dependable comforts in every room, so the only thing you have to plan is your day.</p>
          <div className="lux-facilities-grid">
            <div className="lux-facility-list" role="group" aria-label="Facilities">{facilities.map((item,index) => { const Icon = item.icon; return <button key={item.name} aria-pressed={facility === index} onClick={() => setFacility(index)} onMouseEnter={() => setFacility(index)}><Icon size={20} strokeWidth={1.5} aria-hidden="true" />{item.name}</button>; })}</div>
            <div className="lux-facility-detail" aria-live="polite">
              <div className="lux-facility-copy"><h3>{facilities[facility].name}</h3><p>{facilities[facility].copy}</p></div>
              <div className="lux-facility-photo"><Image key={facilities[facility].image} src={`/images/${facilities[facility].image}`} alt={facilities[facility].alt} fill sizes="(max-width: 900px) 100vw, 60vw" /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="property-gallery inn-section" aria-labelledby="gallery-title" data-reveal><div className="section-heading"><div><p className="eyebrow">A closer look</p><h2 id="gallery-title">Spaces to<br /><em>settle into.</em></h2></div><p>A look inside Faddey Inn — our rooms, wooden furnishings and welcoming corridor.</p></div><div className="property-gallery-grid">{galleryPhotos.map((photo, index) => <figure key={photo.src}><div><Image src={`/images/${photo.src}`} alt={photo.alt} fill sizes="(max-width: 700px) 50vw, 25vw" /></div><figcaption><span>0{index + 1}</span>{photo.caption}</figcaption></figure>)}</div></section>
      <section className="discovery-banner stay-banner" aria-labelledby="stay-banner-title"><Image src="/images/hero-key-tags.jpg" alt="Black and gold Faddey Inn room key tags" fill sizes="100vw" /><div /><div className="banner-copy" data-reveal><p className="eyebrow">Your room is waiting</p><h2 id="stay-banner-title">A restful room.<br /><em>A warm welcome.</em></h2><p className="stay-banner-description">Deluxe & Executive AC rooms in Nazareth.<br/>Tell us your dates. We’ll help you settle in.</p><a className="inn-button light" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20book%20a%20room.%20Please%20share%20availability%20and%20rates.`}>Book your stay on WhatsApp</a><a className="stay-banner-phone" href="tel:+917200864304">Or call +91 72008 64304</a></div></section>
      <DiscoveryMap />
      <ExploreGallery places={places} categories={categories} category={category} onCategoryChange={setCategory} />
      <section className="circuit-section inn-section" data-reveal><div><p className="eyebrow">A little inspiration</p><h2>Where will<br /><em>the day take you?</em></h2><p>Three ideas for a day out. Choose your stops and leave time for the unexpected.</p><div className="circuit-tabs" role="group" aria-label="Choose a suggested route">{circuits.map((item,index) => <button key={item.title} aria-pressed={circuit === index} onClick={() => setCircuit(index)}>0{index+1} — {item.title}</button>)}</div></div><div className="route-panel" key={circuit}><p className="eyebrow">Suggested route · Start & return in Nazareth</p><h3>{route.title}</h3><ol>{route.stops.map((stop,index) => <li key={`${stop}-${index}`}><span />{stop}</li>)}</ol><p>{route.note}</p><a className="text-link" href={`https://www.google.com/maps/dir/?api=1&origin=Nazareth+Tamil+Nadu&destination=Nazareth+Tamil+Nadu&waypoints=${encodeURIComponent(route.waypoints + "|" + route.destination)}&travelmode=driving`} target="_blank" rel="noreferrer">Preview this route</a></div></section>
      <section id="location" className="inn-section location-section" data-reveal><div><p className="eyebrow">Find your way to us</p><h2>A warm welcome<br /><em>in Vazhaiyadi, Nazareth.</em></h2></div><div><address>Faddey Inn<br />35/9, First St, YMCA Square<br />Vazhaiyadi, Nazareth<br />Tamil Nadu 628617</address><p>A base for visits to Tiruchendur, Nallumavadi, Eral, Tirunelveli, Palayamkottai and Thoothukudi.</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Faddey+Inn+35%2F9+YMCA+Square+Nazareth+628617" target="_blank" rel="noreferrer">Get directions</a></div></section>
      <section className="lux-journal inn-section">
        <h2 className="lux-title" data-reveal>Local stories,<br /><em>better journeys.</em></h2>
        <p className="lux-journal-lede">Festivals, sweets and day trips around Nazareth, written by the people who’ll host you.</p>
        <div className="lux-journal-panel" data-reveal>{articles.slice(0,3).map(article => <Link className="lux-journal-card" href={`/blogs/${article.slug}`} key={article.slug}><div className="lux-journal-photo"><BlogArt article={article} sizes="(max-width: 900px) 100vw, 30vw" eager /><span className="lux-tag">{article.category}</span></div><p className="lux-journal-meta">{article.readTime}</p><h3>{article.title}</h3></Link>)}</div>
        <div className="lux-journal-more"><Link className="lux-pill dark" href="/blogs">All blogs & guides</Link></div>
      </section>
      <section id="reservation" className="booking-section inn-section" data-reveal><p className="eyebrow">Your next chapter starts here</p><h2>Stay a little.<br /><em>Discover a lot.</em></h2><p>Tell us your dates and the room you have in mind.<br />We’ll help you plan your stay.</p><a className="inn-button" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20please%20share%20room%20availability%20and%20rates.`}>Enquire on WhatsApp</a><a className="booking-phone" href="tel:+917200864304">+91 72008 64304</a></section>
    </main><SiteFooter />
  </div>;
}
