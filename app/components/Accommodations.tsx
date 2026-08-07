import SectionImage from "./SectionImage";

const standardRooms = [
  { src: "/images/room-1.jpg", alt: "Standard room with comfortable bed" },
  { src: "/images/room-2.jpg", alt: "Well-lit standard room at Faddey" },
  { src: "/images/room-3.jpg", alt: "Cosy room setup for short stays" },
];

const familyRooms = [
  { src: "/images/family-room-1.jpg", alt: "Spacious family room" },
  { src: "/images/family-room-2.jpg", alt: "Family room with ample seating" },
  { src: "/images/family-room-3.jpg", alt: "Family-friendly room in Nazareth" },
];

export default function Accommodations() {
  return (
    <section id="rooms" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          Rooms
        </p>

        <h2 className="heading-xl mb-6">
          Comfortable rooms for every kind of traveller.
        </h2>

        <p className="text-muted text-sm italic mb-16">
          Clean spaces, restful nights
        </p>

        <p className="body-text max-w-2xl mb-16">
          Faddey offers well-maintained rooms suited for solo travellers, couples,
          and families. Each room includes the essentials for a comfortable stay —
          a good bed, attached or shared bathroom facilities, and a quiet
          setting in Nazareth.
        </p>

        <SectionImage
          src="/images/room-overview.jpg"
          alt="Overview of a Faddey guest room"
          className="mb-20"
        />

        <div className="mb-20">
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-xs tracking-widest uppercase text-accent">
              Standard room
            </span>
          </div>
          <h3 className="heading-md mb-8">
            Cosy and well-kept
          </h3>
          <p className="text-muted text-sm italic mb-8">
            Ideal for short stays and solo travellers
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {standardRooms.map((room) => (
              <SectionImage
                key={room.src}
                src={room.src}
                alt={room.alt}
                aspect="4/3"
              />
            ))}
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-xs tracking-widest uppercase text-accent">
              Family room
            </span>
          </div>
          <h3 className="heading-md mb-8">
            Space for families and groups
          </h3>
          <p className="text-muted text-sm italic mb-8">
            Room for everyone to settle in together
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {familyRooms.map((room) => (
              <SectionImage
                key={room.src}
                src={room.src}
                alt={room.alt}
                aspect="4/3"
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-border">
          <Amenity label="Clean linens" />
          <Amenity label="Attached bath" />
          <Amenity label="Parking nearby" />
          <Amenity label="24h water supply" />
        </div>

        <p className="body-text text-center text-sm text-muted mt-16 pt-12 border-t border-border">
          Parking is available near the property. Please mention your vehicle
          when booking so we can guide you on arrival.
        </p>
      </div>
    </section>
  );
}

function Amenity({ label }: { label: string }) {
  return (
    <div className="text-center">
      <p className="text-xs tracking-widest uppercase text-accent mb-1">
        Included
      </p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}
