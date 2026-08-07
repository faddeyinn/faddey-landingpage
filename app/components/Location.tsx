import SectionImage from "./SectionImage";

const locationImages = [
  { src: "/images/town-street.jpg", alt: "Quiet streets in Nazareth" },
  { src: "/images/church.jpg", alt: "Local church in the Nazareth area" },
  { src: "/images/market.jpg", alt: "Local market near Thoothukudi" },
  { src: "/images/coast.jpg", alt: "Thoothukudi coastline on the Bay of Bengal" },
];

export default function Location() {
  return (
    <section id="location" className="section-padding bg-foreground text-background">
      <div className="max-w-5xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          Location
        </p>

        <h2 className="heading-xl mb-6">
          Nazareth, Thoothukudi district.
        </h2>

        <p className="text-background/60 italic mb-12">
          Nazareth · Thoothukudi · Tamil Nadu
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="text-background/80 leading-relaxed space-y-4">
            <p>
              Faddey is located in Nazareth, a peaceful town in Thoothukudi
              district on Tamil Nadu&apos;s southern coast. The town is well known
              for its churches, quiet streets, and warm community — a contrast
              to the busier port city of Thoothukudi nearby.
            </p>
            <p>
              From here you can reach Thoothukudi city, coastal beaches, local
              markets, and major road connections to Madurai, Tirunelveli, and
              beyond.
            </p>
          </div>

          <div className="text-background/80 leading-relaxed space-y-4">
            <p>
              Nazareth sits inland from the Coromandel coast, making it a
              convenient base whether you are visiting for religious occasions,
              family events, business in Thoothukudi, or exploring the region.
            </p>
            <p>
              Thoothukudi Railway Station and the city bus stand are within
              driving distance. Auto-rickshaws and local taxis are readily
              available for getting around.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-16">
          {locationImages.map((image) => (
            <SectionImage
              key={image.src}
              src={image.src}
              alt={image.alt}
              aspect="4/3"
            />
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-12 border-t border-background/10">
          <DistBlock
            label="Thoothukudi city"
            value="~15 km"
            note="Port city, beaches & railway"
          />
          <DistBlock
            label="Nazareth town centre"
            value="Nearby"
            note="Shops, churches & local transport"
          />
          <DistBlock
            label="Madurai"
            value="~160 km"
            note="Major city & airport access"
          />
        </div>
      </div>
    </section>
  );
}

function DistBlock({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div>
      <p className="text-xs tracking-widest uppercase text-accent mb-2">
        {label}
      </p>
      {value && <p className="font-serif text-2xl mb-1">{value}</p>}
      <p className="text-xs text-background/50">{note}</p>
    </div>
  );
}
