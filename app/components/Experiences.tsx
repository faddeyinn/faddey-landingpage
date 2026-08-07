import SectionImage from "./SectionImage";

export default function Experiences() {
  return (
    <section id="experiences" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          Explore the area
        </p>

        <h2 className="heading-lg mb-6">
          Things to see around Thoothukudi
        </h2>

        <p className="body-text max-w-2xl mb-16">
          Nazareth is a quiet base for exploring one of Tamil Nadu&apos;s most
          distinctive coastal districts. Here are a few places worth visiting
          during your stay.
        </p>

        <SectionImage
          src="/images/coast.jpg"
          alt="Thoothukudi coastline along the Bay of Bengal"
          aspect="21/9"
          className="mb-20"
        />

        <div className="mb-16">
          <h3 className="heading-md mb-2">Coast & harbour</h3>
          <p className="text-muted text-sm italic mb-4">Bay of Bengal</p>

          <div className="grid md:grid-cols-2 gap-8">
            <p className="body-text">
              Thoothukudi is a historic port city on the Coromandel coast. Visit
              the harbour, walk along the beach at Roche Park or Harbour Beach,
              and watch fishing boats return with the day&apos;s catch.
            </p>
            <p className="body-text">
              The city earned its nickname as the Pearl City for its long
              association with pearl fishing and maritime trade along the
              southern coast.
            </p>
          </div>
        </div>

        <SectionImage
          src="/images/church.jpg"
          alt="Historic church in the Thoothukudi region"
          aspect="21/9"
          className="mb-20"
        />

        <div className="mb-16">
          <h3 className="heading-md mb-2">Heritage & faith</h3>
          <p className="text-muted text-sm italic mb-4">Churches & local history</p>

          <div className="grid md:grid-cols-2 gap-8">
            <p className="body-text">
              The Our Lady of Snows Basilica in Thoothukudi is one of the most
              visited churches in southern Tamil Nadu. Nazareth itself is deeply
              rooted in Christian tradition, with local churches that draw
              pilgrims and visitors throughout the year.
            </p>
            <p className="body-text">
              The region&apos;s history spans centuries of coastal trade, colonial
              influence, and a living Tamil culture that shows up in its food,
              festivals, and everyday life.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="heading-md mb-2">Food & local life</h3>
          <p className="text-muted text-sm italic mb-4">Tamil flavours</p>

          <div className="grid md:grid-cols-2 gap-8">
            <p className="body-text">
              Thoothukudi is known for its seafood — fresh fish curry, fried
              prawns, and meals served on banana leaf in local hotels. In
              Nazareth, small eateries and tea shops offer homely Tamil breakfast
              and snacks.
            </p>
            <p className="body-text">
              Ask us for recommendations on where to eat, what to try, and how
              to get around. We know the area and are happy to point you in the
              right direction.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-12">
          <SectionImage
            src="/images/market.jpg"
            alt="Local market in Thoothukudi district"
            aspect="4/3"
          />
          <SectionImage
            src="/images/harbour.jpg"
            alt="Fishing harbour on the southern Tamil Nadu coast"
            aspect="4/3"
          />
        </div>
      </div>
    </section>
  );
}
