"use client";

import { useEffect, useRef, useState } from "react";

type Place = {name:string;category:string;detail:string;query:string};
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
    <div className="explore-gallery-heading"><div><p className="eyebrow">Rooted in Nazareth. Open to discovery.</p><h2 id="explore-gallery-title">Many journeys.<br/><em>One starting point.</em></h2></div><div className="explore-gallery-intro"><p>Stay in Nazareth. Discover the south.<br/>Swipe or drag through a few places worth knowing.</p><div className="gallery-controls" role="group" aria-label="Browse destinations"><button aria-label="Previous destinations" onClick={()=>move(-1)}>←</button><button aria-label="Next destinations" onClick={()=>move(1)}>→</button></div></div></div>
    <div className="category-filters" role="group" aria-label="Filter destinations">{categories.map(item=><button key={item} aria-pressed={category===item} onClick={()=>onCategoryChange(item)}>{item}</button>)}</div>
    <div className={`explore-gallery-window ${dragging?"dragging":""}`} ref={rail} data-lenis-prevent-horizontal onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onPointerLeave={endDrag} data-cursor="Drag" onClickCapture={event=>{if(drag.current.moved){event.preventDefault();event.stopPropagation();drag.current.moved=false;}}} onDragStart={event=>event.preventDefault()}>
      <div className="explore-gallery-rail">{shown.map((place,index)=><a key={place.name} className="destination explore-gallery-card" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`} target="_blank" rel="noreferrer" onFocus={event=>event.currentTarget.scrollIntoView({block:"nearest",inline:"center"})}><div className="explore-card-art" role="img" aria-label={`Illustrated landscape inspired by ${place.name}`} style={{backgroundPosition:positions[place.name]||"50% 50%"}}/><div className="explore-card-shade"/><span className="explore-card-number">{String(index+1).padStart(2,"0")} / {String(shown.length).padStart(2,"0")}</span><div className="explore-card-caption"><h3>{place.name}</h3><span className="explore-card-rule"/><p>{place.detail}</p><span className="explore-card-link">Discover on Google Maps ↗</span></div></a>)}</div>
    </div>
    <div className="explore-gallery-note"><p>Illustrated destination scenes · Swipe, drag or use the arrows to explore.</p><a className="text-link" href="#discovery-map">See the discovery map ↗</a></div>
  </section>;
}
