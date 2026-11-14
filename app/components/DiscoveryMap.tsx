"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// km = approximate road distance from Faddey Inn, Nazareth.
const destinations = [
  { id: "inn", name: "Faddey Inn", area: "Your starting point · Nazareth", km: 0, x: 40, y: 56, kind: "stay", description: "Come home to a restful AC room in Vazhaiyadi after a day discovering the south.", query: "Faddey Inn YMCA Square Nazareth", action: "Find Faddey Inn", photo: "/images/faddey-property-6.png" },
  { id: "nazareth", name: "St. John’s Cathedral", area: "Nazareth · Town & heritage", km: 1, x: 24, y: 38, kind: "heritage", description: "Nazareth’s landmark cathedral and the heart of the town’s church heritage.", query: "St Johns Cathedral Nazareth Tamil Nadu", action: "Explore on Google Maps", photo: null },
  { id: "kurumbur", offMap: true, name: "Kurumbur Railway Station", area: "Getting here · Tiruchendur line", km: 7, x: 50, y: 58, kind: "stay", description: "The nearby station on the Tirunelveli–Tiruchendur line — handy for arriving by train.", query: "Kurumbur Railway Station", action: "Explore on Google Maps", photo: null },
  { id: "vanathiruppathi", offMap: true, name: "Vanathiruppathi", area: "Punnai Nagar · Sri Srinivasa Perumal", km: 8, x: 46, y: 63, kind: "heritage", description: "Known as the Tirupati of the south, this Srinivasa Perumal temple near Kurumbur draws crowds on Puratasi Saturdays.", query: "Vanathirupathi Srinivasa Perumal Temple Punnai Nagar", action: "Explore on Google Maps", photo: null },
  { id: "jesusredeems", offMap: true, name: "Jesus Redeems", area: "Nalumavadi · Faith", km: 14, x: 60, y: 51, kind: "heritage", description: "The Jesus Redeems Ministries campus at Nalumavadi, which welcomes visitors and large gatherings.", query: "Jesus Redeems Nalumavadi", action: "Explore on Google Maps", photo: null },
  { id: "river", name: "Tamirabarani River", area: "The Porunai · River & paddy", km: 13, x: 66, y: 25, kind: "coast", description: "The lifeline of the south, flowing past temples, paddy fields and ancient settlements to the sea at Punnaikayal.", query: "Tamirabarani River Srivaikuntam", action: "Explore on Google Maps", photo: null },
  { id: "theri", name: "Theri Kaadu", area: "Red sand landscapes", km: 18, x: 36.5, y: 77, kind: "nature", description: "Discover the region’s distinctive red sand dunes. Ask locally about access and suitable visiting conditions.", query: "Theri Kaadu Tamil Nadu", action: "Explore on Google Maps", photo: null },
  { id: "adichanallur", name: "Adichanallur", area: "Archaeology & ancient stories", km: 16, x: 53.7, y: 31, kind: "heritage", description: "One of India’s oldest excavated burial sites, beside the Tamirabarani. Check site access before visiting.", query: "Adichanallur Site Museum", action: "Explore on Google Maps", photo: null },
  { id: "tiruchendur", name: "Tiruchendur", area: "Temple & seashore", km: 24, x: 74.5, y: 52, kind: "heritage", description: "Visit the seashore Murugan temple and spend time beside the Bay of Bengal.", query: "Tiruchendur Murugan Temple", action: "Explore on Google Maps", photo: null },
  { id: "punnaikayal", name: "Punnaikayal", area: "River meets sea", km: 24, x: 89.5, y: 35, kind: "coast", description: "A coastal fishing village at the Tamirabarani estuary, with waterside scenery and a slower pace of life.", query: "Punnaikayal Tamil Nadu", action: "Explore on Google Maps", photo: null },
  { id: "manapad", name: "Manapad", area: "Cliffs & coastal heritage", km: 29, x: 71.6, y: 75, kind: "coast", description: "A coastal village known for its cliffs and historic Holy Cross Church.", query: "Manapad Holy Cross Church", action: "Explore on Google Maps", photo: null },
  { id: "thoothukudicity", name: "Thoothukudi", area: "The Pearl City", km: 50, x: 83, y: 22, kind: "coast", description: "The port city famous for its pearl-fishing past, salt pans, seafood and the long Roche Park beach.", query: "Thoothukudi Tamil Nadu", action: "Explore on Google Maps", photo: null },
  { id: "thoothukudi", name: "Our Lady of Snows Basilica", area: "Thoothukudi · Panimaya Matha", km: 50, x: 77, y: 15, kind: "heritage", description: "The basilica of Panimaya Matha at the heart of Thoothukudi’s pearl-fishing coast. Its feast in early August draws pilgrims from across the region.", query: "Our Lady of Snows Basilica Thoothukudi", action: "Explore on Google Maps", photo: null },
  { id: "harbour", name: "Thoothukudi Harbour", area: "V.O. Chidambaranar Port", km: 52, x: 88, y: 10, kind: "coast", description: "One of India’s major ports — watch the cranes, ships and fishing harbour along the Thoothukudi waterfront.", query: "VOC Port Thoothukudi", action: "Explore on Google Maps", photo: null },
  { id: "tirunelveli", name: "Tirunelveli", area: "City on the Tamirabarani", km: 36, x: 10, y: 24, kind: "heritage", description: "The district’s historic city, home to the vast Nellaiappar Temple, busy bazaars and the famous Tirunelveli halwa.", query: "Nellaiappar Temple Tirunelveli", action: "Explore on Google Maps", photo: null },
  { id: "museum", name: "Porunai Museum", area: "Reddiarpatti, Palayamkottai · Ancient Tamirabarani", km: 33, x: 17, y: 31, kind: "heritage", description: "Tamil Nadu’s museum of the Porunai (Tamirabarani) civilisation, with finds from Adichanallur, Sivakalai and Korkai.", query: "Porunai Museum Tirunelveli", action: "Explore on Google Maps", photo: null },
  { id: "courtallam", name: "Courtallam Falls", area: "Waterfalls · Western Ghats", km: 95, x: 15, y: 12, kind: "nature", description: "Bathe beneath the famous cascades at the foot of the Western Ghats — at their best during the monsoon season.", query: "Courtallam Main Falls", action: "Explore on Google Maps", photo: null },
];

type Place = typeof destinations[number] & { offMap?: boolean };
const FILTERS = [["all", "All places"], ["heritage", "Heritage"], ["coast", "Coast & water"], ["nature", "Nature"]] as const;
const MAP_ART = "/images/nazareth-discovery-map-v2.png";

function PlaceCard({ place }: { place: Place }) {
  return <div className="map-card-body" key={place.id}>
    {place.photo && <div className="map-card-photo"><Image src={place.photo} alt={`${place.name} photo`} fill sizes="300px" /></div>}
    <div className="map-card-copy"><p className="eyebrow">{place.area}</p><h3>{place.name}</h3>{place.km > 0 && <p className="map-card-distance">≈ {place.km} km from Faddey Inn</p>}<p>{place.description}</p><a className="map-card-button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`} target="_blank" rel="noreferrer"><span aria-hidden="true">↗</span> {place.action}</a></div>
  </div>;
}

export default function DiscoveryMap() {
  const [selected, setSelected] = useState<Place | null>(null);
  const pinned = useRef(false);
  const close = () => { pinned.current = false; setSelected(null); };
  const closeTimer = useRef<number | undefined>(undefined);
  // Mouse users get a hover preview that closes shortly after leaving both the pin and the card.
  const keepOpen = () => window.clearTimeout(closeTimer.current);
  const closeSoon = (event: React.PointerEvent) => { if (event.pointerType === "mouse" && !pinned.current) { keepOpen(); closeTimer.current = window.setTimeout(() => setSelected(null), 220); } };
  const toggle = (place: Place) => { keepOpen(); pinned.current = true; setSelected(place); };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { pinned.current = false; setSelected(null); } };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); window.clearTimeout(closeTimer.current); };
  }, []);
  const [zoom, setZoom] = useState(1);
  const [filter, setFilter] = useState<Place["kind"] | "all">("all");
  const shown = (place: Place) => filter === "all" || place.kind === filter || place.kind === "stay";
  const byDistance = [...destinations].sort((a, b) => a.km - b.km);
  const world = useRef<HTMLDivElement>(null);
  // Fly towards the selected pin as the map zooms in, and gently tilt the diorama with the pointer.
  const pull = Math.min(1, (zoom - 1) * 1.4);
  const shift = (value = 50) => (50 - value) * pull;
  const tilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !world.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    world.current.style.setProperty("--tilt-x", `${((event.clientY - box.top) / box.height - .5) * -4}deg`);
    world.current.style.setProperty("--tilt-y", `${((event.clientX - box.left) / box.width - .5) * 5}deg`);
  };
  const untilt = () => { world.current?.style.setProperty("--tilt-x", "0deg"); world.current?.style.setProperty("--tilt-y", "0deg"); };

  return <section id="discovery-map" className="discovery-map-section" aria-labelledby="discovery-map-heading">
    <div className="map-heading"><div><p className="eyebrow">A little curiosity goes a long way</p><h2 id="discovery-map-heading">A world around you.<br /><em>Waiting to be discovered.</em></h2></div><p>Start in Nazareth. Follow your curiosity.<br />Select a pin to discover somewhere new.</p></div>
    <div className="map-experience">
      <div className="map-scroll" role="region" aria-label="Illustrated destination map. Select a pin or use the zoom controls to fly closer." onPointerMove={tilt} onPointerLeave={untilt}>
        <div ref={world} className="map-world" style={{"--zoom": zoom, "--pan-x": `${shift(selected?.offMap ? 50 : selected?.x)}%`, "--pan-y": `${shift(selected?.offMap ? 50 : selected?.y)}%`} as React.CSSProperties}>
          <Image className="discovery-map-art" src={MAP_ART} alt="Painted miniature landscape of southern Tamil Nadu: St. John’s Cathedral in Nazareth, Faddey Inn, the Adichanallur excavation, red Theri dunes, Tiruchendur temple, Manapad church on the cliffs and the Thoothukudi port. Illustrative, not to scale." width={1536} height={1024} sizes="(max-width: 700px) 200vw, 100vw" priority={false} />
          {destinations.filter(place => !("offMap" in place)).map((place,index) => <button key={place.id} className={`map-pin ${place.kind} ${selected?.id === place.id ? "selected" : ""} ${shown(place) ? "" : "muted"}`} tabIndex={shown(place) ? 0 : -1} style={{left: `${place.x}%`, top: `${place.y}%`, animationDelay: `${index * 90}ms`}} onClick={() => toggle(place)} onPointerEnter={event => { if (event.pointerType === "mouse" && !pinned.current) { keepOpen(); setSelected(place); } }} onPointerLeave={closeSoon} aria-label={`Discover ${place.name}`} aria-expanded={selected?.id === place.id} aria-controls="map-destination-details"><svg className="map-pin-icon" width="22" height="28" viewBox="0 0 22 28" aria-hidden="true"><path d="M11 27s9-8.4 9-15.5A9 9 0 0 0 2 11.5C2 18.6 11 27 11 27Z" /><circle cx="11" cy="11.5" r="3.4" /></svg><span className="map-pin-label">{place.name}{place.km > 0 && <small> · {place.km} km</small>}</span></button>)}
          <div className="map-compass" aria-hidden="true">N</div>
          {selected && !selected.offMap && <div className={`map-popover ${selected.x < 30 ? "start" : selected.x > 68 ? "end" : "middle"} ${selected.y > 55 ? "above" : "below"}`} style={{left: `${selected.x}%`, top: `${selected.y}%`}} id="map-destination-details" onPointerEnter={keepOpen} onPointerLeave={closeSoon}><button className="map-close" aria-label="Close destination details" onClick={close}>×</button><PlaceCard place={selected} /></div>}
        </div>
        <div className="map-filters" role="group" aria-label="Filter places">{FILTERS.map(([value, label]) => <button key={value} className={value} aria-pressed={filter === value} onClick={() => { setFilter(value); if (selected && value !== "all" && selected.kind !== value) setSelected(null); }}>{value !== "all" && <i />}{label}</button>)}</div>
        <div className="map-controls" role="group" aria-label="Map zoom controls"><button aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(value => Math.max(1, value - .5))}>−</button><span aria-live="polite">{Math.round(zoom * 100)}%</span><button aria-label="Zoom in" disabled={zoom >= 2.5} onClick={() => setZoom(value => Math.min(2.5, value + .5))}>+</button>{zoom > 1 && <button className="map-reset" aria-label="Reset zoom" onClick={() => setZoom(1)}>↺</button>}</div>
        <p className="map-hint" aria-hidden="true">Hover or tap a pin to explore</p>
      </div>
      {selected && <div className={`map-card ${selected.offMap ? "off-map" : ""}`}><button className="map-close" aria-label="Close destination details" onClick={close}>×</button><PlaceCard place={selected} /></div>}
    </div>
    <div className="map-places" role="group" aria-label="Places by distance from Faddey Inn">{byDistance.filter(shown).map(place => <button key={place.id} className={place.kind} onClick={() => toggle(place)} aria-pressed={selected?.id === place.id}><i /><span>{place.name}</span><small>{place.km ? `${place.km} km` : "Your stay"}</small></button>)}</div>
    <p className="map-footnote">Illustrated map · Not to scale · Distances are approximate road kilometres from Faddey Inn</p>
  </section>;
}
