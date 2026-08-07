import SectionImage from "./SectionImage";

export default function Design() {
  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          The space
        </p>

        <h2 className="heading-xl mb-8">
          Clean, calm, and thoughtfully kept.
        </h2>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="body-text space-y-4">
            <p>
              Every room at Faddey is maintained with care — tidy layouts, good
              ventilation, and the basics done right. Comfortable beds, clean
              bathrooms, and a sense of order that lets you relax from the moment
              you arrive.
            </p>
            <p>
              The property sits in a residential part of Nazareth, away from
              heavy traffic and noise. Mornings are quiet. Evenings are unhurried.
            </p>
          </div>

          <div className="body-text space-y-4">
            <p>
              We keep things practical rather than flashy. Fresh towels, reliable
              water supply, and spaces that feel lived-in without feeling worn
              out. Whether you are travelling alone, with family, or as a couple,
              the rooms are set up for a straightforward, comfortable stay.
            </p>
            <p>
              If you need directions, local tips, or help arranging transport to
              Thoothukudi, we are happy to assist.
            </p>
          </div>
        </div>

        <SectionImage
          src="/images/room-interior.jpg"
          alt="Clean and comfortable room interior at Faddey"
        />
      </div>
    </section>
  );
}
