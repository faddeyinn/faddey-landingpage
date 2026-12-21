"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Asterisk } from "lucide-react";

export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    let frame = 0;
    const stop = () => { cancelAnimationFrame(frame); lenis?.destroy(); lenis = undefined; };
    const start = () => {
      stop();
      if (media.matches) return;
      lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 3), smoothWheel: true, anchors: { offset: -100 } });
      const tick = (time: number) => { lenis?.raf(time); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    };
    start(); media.addEventListener("change", start);
    return () => { stop(); media.removeEventListener("change", start); };
  }, []);
  return null;
}

export function ScrollStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const text = "A place to pause. A town to get to know. A whole new side of Tamil\u00a0Nadu to discover.";
  useEffect(() => {
    const el = ref.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("span"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * .85 - bounds.top) / (bounds.height + window.innerHeight * .25)));
      words.forEach((word,index) => { word.style.opacity = media.matches ? "1" : String(.18 + .82 * Math.max(0, Math.min(1, progress * (words.length + 5) - index))); });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(); window.addEventListener("scroll", schedule, {passive:true}); window.addEventListener("resize", schedule); media.addEventListener("change",schedule);
    return () => {cancelAnimationFrame(frame); window.removeEventListener("scroll",schedule); window.removeEventListener("resize",schedule); media.removeEventListener("change",schedule);};
  }, []);
  return <div className="scroll-statement-wrap"><p className="eyebrow">The joy of being here</p><p className="scroll-statement" ref={ref}>{text.split(" ").map((word,index) => <span key={index}>{word} </span>)}</p><span className="statement-flower" aria-hidden="true"><Asterisk size={48} strokeWidth={1.5} /></span></div>;
}

const moments = [
  { label:"Arrive", title:"Close the door.\nLet the day slow down.", copy:"A clean, air-conditioned room, wooden furnishings and a warm welcome in Nazareth.", image:"/images/executive-room.jpg", alt:"Executive room at Faddey Inn with a wide double bed, wooden wardrobe and cane chair", href:"#rooms", link:"Find your room" },
  { label:"Discover", title:"Start in Nazareth.\nSee where it takes you.", copy:"Coastal villages, ancient stories and living traditions. Follow your curiosity around southern Tamil Nadu.", image:"/images/nazareth-discovery-map-v2.png", alt:"Illustrated landscape around Nazareth", href:"#discovery-map", link:"Open the discovery map" },
  { label:"Return", title:"A little more exploring.\nA restful place to return.", copy:"From a family visit to a day by the sea, end the day with the simple comforts of Faddey Inn.", image:"/images/hero-sitting-corner.jpg", alt:"Two cane chairs and a wooden table in a quiet corner of Faddey Inn", href:"#reservation", link:"Plan your stay" },
];

export function ScrollMoments() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [active,setActive] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame=0;
    const update=()=>{
      frame=0;
      if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 700px)").matches) return;
      const rect=el.getBoundingClientRect();
      const p=Math.max(0,Math.min(1,-rect.top / Math.max(1,rect.height-window.innerHeight)));
      setActive(Math.min(2,Math.floor(p*3)));
      if(progress.current) progress.current.style.transform=`scaleX(${p})`;
    };
    const schedule=()=>{if(!frame) frame=requestAnimationFrame(update);};
    update(); window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
  },[]);
  return <section className="moments-track" ref={ref} aria-label="The Faddey Inn experience"><div className="moments-sticky"><div className="moments-top"><span>Faddey Inn · The experience</span><span>0{active+1} / 03</span></div><div className="moments-layout"><div className="moments-visual">{moments.map((moment,index)=><div className={`moment-image ${active>=index ? "revealed":""}`} key={moment.label}><Image src={moment.image} alt={moment.alt} fill sizes="(max-width:700px) 100vw, 55vw" /></div>)}</div><div className="moments-text">{moments.map((moment,index)=><article className={`moment-copy ${active===index ? "active":""}`} key={moment.label} aria-hidden={active!==index}><p className="eyebrow">0{index+1} — {moment.label}</p><h2>{moment.title.split("\n").map(line=><span key={line}>{line}<br /></span>)}</h2><p>{moment.copy}</p><a className="text-link" href={moment.href} tabIndex={active===index?0:-1}>{moment.link}</a></article>)}</div></div><div className="moments-progress"><span ref={progress}/></div><div className="moments-mobile">{moments.map(moment=><article key={moment.label}><div><Image src={moment.image} alt={moment.alt} fill sizes="100vw" /></div><p className="eyebrow">{moment.label}</p><h3>{moment.title.replace("\n"," ")}</h3><p>{moment.copy}</p><a className="text-link" href={moment.href}>{moment.link}</a></article>)}</div></div></section>;
}
