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
  const [category, setCategory] = useState(categories[0]);
  const [circuit, setCircuit] = useState(0);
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
    const timer = window.setInterval(() => setSlide(value => (value + 1) % 3), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);
  const route = circuits[circuit];
  return <div ref={root} className="inn-site" id="top">
    <SmoothScroll />
    <a className="skip-link" href="#content">Skip to content</a>
    <header className="inn-header">
      <a href="#home" aria-label="Faddey Inn home"><Image src="/faddey.svg" alt="Faddey Inn" width={162} height={60} priority /></a>
      <nav id="main-navigation" aria-label="Main navigation" className={menu ? "inn-nav open" : "inn-nav"}>
        {[["Our story", "about"], ["Stay", "rooms"], ["Discover", "experiences"], ["Find us", "location"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
      <Link href="/blogs">Blogs</Link></nav>
      <a className="inn-button small" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay.`}>Book a Room <span aria-hidden="true">↗</span></a>
      <button className="menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>{menu ? "Close −" : "Menu +"}</button>
    </header>
    <main id="content">
      <section id="home" className="inn-hero">
        {["faddey-property-6.png", "faddey-property-5.png", "faddey-property-2.png"].map((src,index) => <div key={src} className={`inn-hero-photo ${slide === index ? "active" : ""}`} aria-hidden={slide !== index}><Image src={`/images/${src}`} alt="Guest room at Faddey Inn with wooden furniture and air conditioning" fill sizes="100vw" priority={index === 0} /></div>)}
        <div className="inn-hero-shade" />
        <div className="inn-hero-copy"><p className="eyebrow">Faddey Inn · Nazareth · Tamil Nadu</p><h1>Somewhere to rest.<br /><em>So much to discover.</em></h1><p>Warm welcomes. Restful rooms.<br />Your starting point in southern Tamil Nadu.</p><a className="inn-button light" href="#rooms">Find your room <span>↗</span></a></div>
        <div className="hero-bottom"><a href="#about">A little further, a little slower ↓</a><div className="slide-controls">{[0,1,2].map(index => <button key={index} onClick={() => setSlide(index)} aria-label={`Show room image 0${index + 1}`} aria-pressed={slide === index}>{`0${index + 1}`}</button>)}<button onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "Play" : "Pause"}</button></div></div>
      </section>
      <section id="about" className="inn-intro inn-section" data-reveal><p className="eyebrow">A new stay. A familiar warmth.</p><h2>Come for the journey.<br /><em>Feel at home in Nazareth.</em></h2><p>Welcome to Faddey Inn, a newly opened lodge in Vazhaiyadi, Nazareth. Whether you’re here for family, pilgrimage or a few days exploring the south, settle into a clean, air-conditioned room and enjoy a warm, personal welcome.</p><a className="inn-button" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20book%20a%20room.%20Please%20share%20availability%20and%20rates.`}>Book a Room <span aria-hidden="true">↗</span></a></section>
      <InnHighlights />
      <ScrollStatement />
      <ScrollMoments />
      <section id="rooms" className="inn-section rooms-section"><div className="section-heading" data-reveal><div><p className="eyebrow">Rest comes naturally</p><h2>Your room.<br /><em>Your own quiet moment.</em></h2></div><p>Standard AC and Deluxe AC rooms.<br />Simple comforts for a restful stay.</p></div><div className="room-grid">{[{name:"Standard AC",image:"faddey-property-5.png",copy:"A comfortable place to unwind after a day out."},{name:"Deluxe AC",image:"faddey-property-6.png",copy:"Settle in, cool down and make yourself at home."}].map((room,index) => <article className="room-card" key={room.name} data-reveal><div className="editorial-image"><Image src={`/images/${room.image}`} alt="Faddey Inn room with a made-up double bed and wooden wardrobe" fill sizes="(max-width: 700px) 100vw, 50vw" /><span>0{index+1} / Stay</span></div><div className="room-caption"><div><h3>{room.name}</h3><p>{room.copy}</p></div><a href={`${whatsapp}?text=${encodeURIComponent(`Hello Faddey Inn, please share availability, photos and rates for a ${room.name} room.`)}`} aria-label={`Enquire about ${room.name}`}>↗</a></div></article>)}</div><div className="amenities" data-reveal>{["Air conditioning", "24/7 Wi-Fi", "24/7 hot water", "Car parking", "CCTV surveillance", "24/7 power backup"].map((item,index) => <div key={item}><span>0{index+1}</span>{item}</div>)}</div></section>
      <section className="property-gallery inn-section" aria-labelledby="gallery-title" data-reveal><div className="section-heading"><div><p className="eyebrow">A closer look</p><h2 id="gallery-title">Spaces to<br /><em>settle into.</em></h2></div><p>A look inside Faddey Inn — our rooms, wooden furnishings and welcoming corridor.</p></div><div className="property-gallery-grid">{[1,2,3,4].map(index => <figure key={index}><div><Image src={`/images/faddey-property-${index}.png`} alt={index === 4 ? "The illuminated tiled corridor at Faddey Inn" : "A view inside a Faddey Inn air-conditioned room"} fill sizes="(max-width: 700px) 50vw, 25vw" /></div><figcaption>{index === 4 ? "A welcoming arrival" : `Room details · 0${index}`}</figcaption></figure>)}</div></section>
      <section className="discovery-banner stay-banner" aria-labelledby="stay-banner-title"><Image src="/images/faddey-property-5.png" alt="Faddey Inn AC room with a double bed, white linens and wooden wardrobe" fill sizes="100vw" /><div /><div className="banner-copy" data-reveal><p className="eyebrow">Your room is waiting</p><h2 id="stay-banner-title">A restful room.<br /><em>A warm welcome.</em></h2><p className="stay-banner-description">Standard & Deluxe AC rooms in Nazareth.<br/>Tell us your dates. We’ll help you settle in.</p><a className="inn-button light" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20I%20would%20like%20to%20book%20a%20room.%20Please%20share%20availability%20and%20rates.`}>Book your stay on WhatsApp <span aria-hidden="true">↗</span></a><a className="stay-banner-phone" href="tel:+917200864304">Or call +91 72008 64304</a></div></section>
      <DiscoveryMap />
      <ExploreGallery places={places} categories={categories} category={category} onCategoryChange={setCategory} />
      <section className="circuit-section inn-section" data-reveal><div><p className="eyebrow">A little inspiration</p><h2>Where will<br /><em>the day take you?</em></h2><p>Three ideas for a day out. Choose your stops and leave time for the unexpected.</p><div className="circuit-tabs" role="group" aria-label="Choose a suggested route">{circuits.map((item,index) => <button key={item.title} aria-pressed={circuit === index} onClick={() => setCircuit(index)}>0{index+1} — {item.title}</button>)}</div></div><div className="route-panel" key={circuit}><p className="eyebrow">Suggested route · Start & return in Nazareth</p><h3>{route.title}</h3><ol>{route.stops.map((stop,index) => <li key={`${stop}-${index}`}><span />{stop}</li>)}</ol><p>{route.note}</p><a className="text-link" href={`https://www.google.com/maps/dir/?api=1&origin=Nazareth+Tamil+Nadu&destination=Nazareth+Tamil+Nadu&waypoints=${encodeURIComponent(route.waypoints + "|" + route.destination)}&travelmode=driving`} target="_blank" rel="noreferrer">Preview this route ↗</a></div></section>
      <section id="location" className="inn-section location-section" data-reveal><div><p className="eyebrow">Find your way to us</p><h2>A warm welcome<br /><em>in Vazhaiyadi.</em></h2></div><div><address>Faddey Inn<br />35/9, First St, YMCA Square<br />Vazhaiyadi, Nazareth<br />Tamil Nadu 628617</address><p>A base for visits to Tiruchendur, Nallumavadi, Eral, Tirunelveli, Palayamkottai and Thoothukudi.</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Faddey+Inn+35%2F9+YMCA+Square+Nazareth+628617" target="_blank" rel="noreferrer">Get directions ↗</a></div></section>
      <section className="inn-section journal-preview" data-reveal><div className="section-heading"><div><p className="eyebrow">The Faddey blogs</p><h2>Local stories.<br /><em>Better journeys.</em></h2></div><Link className="text-link" href="/blogs">All blogs & guides ↗</Link></div><div className="journal-preview-grid">{articles.slice(0,3).map(article => <Link className="journal-preview-card" href={`/blogs/${article.slug}`} key={article.slug}><p className="eyebrow">{article.category} · {article.readTime}</p><h3>{article.title}</h3><p>{article.description}</p><span className="text-link">Read the guide ↗</span></Link>)}</div></section>
      <section id="reservation" className="booking-section inn-section" data-reveal><p className="eyebrow">Your next chapter starts here</p><h2>Stay a little.<br /><em>Discover a lot.</em></h2><p>Tell us your dates and the room you have in mind.<br />We’ll help you plan your stay.</p><a className="inn-button" href={`${whatsapp}?text=Hello%20Faddey%20Inn%2C%20please%20share%20room%20availability%20and%20rates.`}>Enquire on WhatsApp <span>↗</span></a><a className="booking-phone" href="tel:+917200864304">+91 72008 64304</a></section>
    </main><SiteFooter />
  </div>;
}
