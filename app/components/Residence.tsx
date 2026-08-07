export default function Residence() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          About Faddey
        </p>

        <h2 className="heading-xl mb-8">
          A welcoming stay in the heart of Nazareth.
        </h2>

        <p className="text-muted text-sm italic mb-8">
          More than just a room
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="body-text space-y-4">
            <p>
              Faddey offers comfortable room stays in Nazareth, a quiet town in
              Thoothukudi district. Whether you are visiting family, travelling
              along the Coromandel coast, or exploring southern Tamil Nadu, we
              provide a clean and restful place to unwind.
            </p>
          </div>

          <div className="body-text space-y-4">
            <p>
              Our rooms are kept simple and well maintained — with the essentials
              you need for a good night&apos;s sleep and a relaxed morning. No
              fuss, no noise. Just a straightforward stay in a town known for
              its warmth and unhurried pace.
            </p>
            <p>
              Nazareth sits close to Thoothukudi city, making it easy to reach
              the coast, local churches, markets, and transport links while
              staying somewhere calm.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border">
          <InfoBlock label="Rooms" value="Comfortable" note="Clean, well-furnished stays" />
          <InfoBlock label="Location" value="Nazareth" note="Thoothukudi district, TN" />
          <InfoBlock label="Booking" value="Direct" note="Simple enquiry & confirmation" />
        </div>
      </div>
    </section>
  );
}

function InfoBlock({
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
      <p className="font-serif text-2xl mb-1">{value}</p>
      <p className="text-xs text-muted">{note}</p>
    </div>
  );
}
