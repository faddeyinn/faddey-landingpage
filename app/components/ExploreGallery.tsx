"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Place = {name:string;category:string;detail:string;query:string};
// Real photographs from Wikimedia Commons (credited below the rail); places without a suitable free photo keep the illustration.
const photos:Record<string,{src:string;alt:string;credit:string}>={
  "Tiruchendur":{src:"/images/blog/day-trips-from-nazareth.jpg",alt:"Waves on the rocky shore beside the Tiruchendur Murugan temple",credit:"Aravind Sivaraj (CC BY-SA 3.0)"},
  "Manapad":{src:"/images/explore/manapad.jpg",alt:"The great cross on the shore at Manapad, with Holy Cross Church behind",credit:""},
  "Korkai & Adichanallur":{src:"/images/explore/adichanallur.jpg",alt:"Ancient burial urns uncovered in the red earth at Adichanallur",credit:""},
  "Vallanadu":{src:"/images/explore/vallanadu.jpg",alt:"A blackbuck, the antelope protected at Vallanadu, in dry grassland",credit:"Tisha Mukherjee (CC BY-SA 4.0)"},
  "Mudalur & Udankudi":{src:"/images/explore/udankudi.jpg",alt:"Stalls of vegetables at the Udankudi Monday market",credit:"Perumalism (CC BY-SA 4.0)"},
  "Thoothukudi":{src:"/images/blog/our-lady-of-snows-basilica-thoothukudi.jpg",alt:"Our Lady of Snows Basilica, Thoothukudi",credit:"balaboss (public domain)"},
  "Tirunelveli & Palayamkottai":{src:"/images/explore/palayamkottai-cathedral.jpg",alt:"The white spire of Holy Trinity Cathedral, Palayamkottai, under a blue sky",credit:"Shyamal (CC BY-SA 4.0)"},
  "Nalumavadi":{src:"/images/explore/nalumavadi.jpg",alt:"Praying-hands sculpture before the Tabernacle of God at Jesus Redeems, Nalumavadi",credit:"Justdial"},
  "Theri Kaadu":{src:"/images/explore/theri.jpg",alt:"Aerial view of a road through the red sand dunes and scrub of Theri Kaadu",credit:""},
  "Punnaikayal":{src:"/images/explore/punnaikayal.jpg",alt:"A rocky breakwater running out into the sea on the Thoothukudi coast",credit:"Justdial"},
  "Kayalpattinam":{src:"/images/explore/kayalpattinam.jpg",alt:"A green-domed mosque with tall white minarets in Kayalpattinam",credit:"Traversing Tradition"},
  "Kulasekarapattinam":{src:"/images/blog/kulasai-dasara-kulasekarapattinam-stay.jpg",alt:"Costumed devotees carrying lamps at the Kulasai Dasara festival",credit:"Saravanaraj.madurai (CC BY-SA 4.0)"},
};
const positions:Record<string,string>={"Tiruchendur":"78% 55%","Manapad":"73% 93%","Nalumavadi":"25% 55%","Korkai & Adichanallur":"52% 28%","Theri Kaadu":"40% 96%","Punnaikayal":"96% 35%","Vallanadu":"0% 6%","Mudalur & Udankudi":"10% 62%","Thoothukudi":"94% 0%","Tirunelveli & Palayamkottai":"25% 55%","Kayalpattinam":"92% 55%","Kulasekarapattinam":"78% 60%"};

// A swipe/drag carousel: vertical page scrolling never moves it. Cards tilt in 3D
// towards the centre of the window, like a curved gallery wall.
export default function ExploreGallery({places,categories,category,onCategoryChange}:{places:Place[];categories:string[];category:string;onCategoryChange:(value:string)=>void}) {
  const rail=useRef<HTMLDivElement>(null);
  const drag=useRef({active:false,moved:false,x:0,left:0});
  const [dragging,setDragging]=useState(false);
  const shown=places.filter(place=>category===categories[0]||place.category===category);

  useEffect(()=>{
    const strip=rail.current;
    if(!strip)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const tilt=()=>{
      frame=0;
      const mid=window.innerWidth/2;
      strip.querySelectorAll<HTMLElement>(".explore-gallery-card").forEach(card=>{
        if(reduced.matches){card.style.transform="";return;}
        const box=card.getBoundingClientRect();
        const d=Math.max(-1.4,Math.min(1.4,(box.left+box.width/2-mid)/mid));
        card.style.transform=`perspective(1600px) rotateY(${-d*9}deg) scale(${.93+Math.min(1,Math.abs(d))*.07})`;
      });
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(tilt);};
    strip.scrollTo({left:0});
    tilt();
    strip.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);
    return()=>{cancelAnimationFrame(frame);strip.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
  },[category]);

  const move=(direction:number)=>{
    const strip=rail.current;if(!strip)return;
    const card=strip.querySelector<HTMLElement>(".explore-gallery-card");
    strip.scrollBy({left:direction*((card?.offsetWidth??400)+28),behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
  };
  const onPointerDown=(event:React.PointerEvent<HTMLDivElement>)=>{
    if(event.pointerType!=="mouse"||event.button!==0||!rail.current)return;
    drag.current={active:true,moved:false,x:event.clientX,left:rail.current.scrollLeft};
  };
  const onPointerMove=(event:React.PointerEvent<HTMLDivElement>)=>{
    const state=drag.current;
    if(!state.active||!rail.current)return;
    const dx=event.clientX-state.x;
    if(!state.moved&&Math.abs(dx)>5){state.moved=true;setDragging(true);event.currentTarget.setPointerCapture(event.pointerId);}
    if(state.moved)rail.current.scrollLeft=state.left-dx;
  };
  const endDrag=()=>{drag.current.active=false;setDragging(false);};

  return <section id="experiences" className="explore-gallery" aria-labelledby="explore-gallery-title">
    <div className="explore-gallery-heading"><div><p className="eyebrow">Rooted in Nazareth. Open to discovery.</p><h2 id="explore-gallery-title">Many journeys.<br/><em>One starting point.</em></h2></div><div className="explore-gallery-intro"><p>Stay in Nazareth. Discover the south.<br/>Swipe or drag through a few places worth knowing.</p><div className="gallery-controls" role="group" aria-label="Browse destinations"><button aria-label="Previous destinations" onClick={()=>move(-1)}><ChevronLeft size={20} aria-hidden="true" /></button><button aria-label="Next destinations" onClick={()=>move(1)}><ChevronRight size={20} aria-hidden="true" /></button></div></div></div>
    <div className="category-filters" role="group" aria-label="Filter destinations">{categories.map(item=><button key={item} aria-pressed={category===item} onClick={()=>onCategoryChange(item)}>{item}</button>)}</div>
    <div className={`explore-gallery-window ${dragging?"dragging":""}`} ref={rail} data-lenis-prevent-horizontal onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onPointerLeave={endDrag} data-cursor="Drag" onClickCapture={event=>{if(drag.current.moved){event.preventDefault();event.stopPropagation();drag.current.moved=false;}}} onDragStart={event=>event.preventDefault()}>
      <div className="explore-gallery-rail">{shown.map((place,index)=><a key={place.name} className="destination explore-gallery-card" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`} target="_blank" rel="noreferrer" onFocus={event=>event.currentTarget.scrollIntoView({block:"nearest",inline:"center"})}>{photos[place.name]?<div className="explore-card-art photo"><Image src={photos[place.name].src} alt={photos[place.name].alt} fill sizes="(max-width:700px) 82vw, 30vw" loading="eager"/></div>:<div className="explore-card-art" role="img" aria-label={`Illustrated landscape inspired by ${place.name}`} style={{backgroundPosition:positions[place.name]||"50% 50%"}}/>}<div className="explore-card-shade"/><span className="explore-card-number">{String(index+1).padStart(2,"0")} / {String(shown.length).padStart(2,"0")}</span><div className="explore-card-caption"><h3>{place.name}</h3><span className="explore-card-rule"/><p>{place.detail}</p><span className="explore-card-link">Discover on Google Maps</span></div></a>)}</div>
    </div>
    <div className="explore-gallery-note"><p>Swipe, drag or use the arrows to explore.<small className="explore-credits">Photo credits: {Object.entries(photos).filter(([,photo])=>photo.credit).map(([name,photo])=>`${name} by ${photo.credit}`).join(" · ")}</small></p><a className="text-link" href="#discovery-map">See the discovery map</a></div>
  </section>;
}
