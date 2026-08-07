export default function Clientele() {
  return (
    <section className="section-padding bg-foreground text-background">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          Guests & privacy
        </p>

        <h2 className="heading-xl mb-6">
          A respectful, quiet place to stay.
        </h2>

        <p className="text-background/60 italic mb-12">
          For travellers who value peace and privacy
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="text-background/80 leading-relaxed space-y-4">
            <p>
              Faddey welcomes solo travellers, couples, families, and small groups
              looking for a clean and quiet room stay. We ask guests to respect
              the residential neighbourhood — keep noise low, especially in the
              evenings, and treat the property with care.
            </p>
            <p>
              The property is intended for overnight stays and short visits. It
              is not suitable for large gatherings, parties, or commercial events.
            </p>
          </div>

          <div className="text-background/80 leading-relaxed space-y-4">
            <p>
              Your personal details and booking information are kept private and
              handled in accordance with applicable data protection laws. We do
              not share guest information with third parties except where required
              by law or with your consent.
            </p>
            <p>
              Valid government-issued ID may be required at check-in, as per
              local accommodation regulations.
            </p>
          </div>
        </div>

        <p className="text-xs text-background/40 mt-8">
          Further information regarding the processing of personal data can be
          found in our{" "}
          <a href="/datenschutz" className="underline hover:text-background/60">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </section>
  );
}
