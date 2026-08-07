"use client";

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          Contact
        </p>

        <h2 className="heading-xl mb-6">
          Questions before your stay?
        </h2>

        <p className="text-muted text-sm italic mb-8">
          We are here to help
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <p className="body-text">
            For booking enquiries, directions to Nazareth, or local
            recommendations around Thoothukudi — reach out to us directly. We
            respond personally and usually within a day.
          </p>
          <p className="body-text">
            Faddey is a small, locally run room stay. There is no front desk or
            call centre — just a direct line to the people who manage the
            property. Ask us anything about your trip and we will do our best to
            help.
          </p>
        </div>

        <a
          href="mailto:hello@faddey.in"
          className="text-accent hover:text-foreground transition-colors text-lg mb-4 inline-block"
        >
          hello@faddey.in
        </a>

        <p className="text-muted text-sm mb-16">
          Nazareth, Thoothukudi district, Tamil Nadu
        </p>

        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2">
                Name <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                required
                className="w-full border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent bg-transparent"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">
                Email <span className="text-accent">*</span>
              </label>
              <input
                type="email"
                required
                className="w-full border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              rows={5}
              required
              className="w-full border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent bg-transparent resize-none"
              placeholder="Your message..."
            />
          </div>

          <label className="flex items-start gap-3 text-xs text-muted cursor-pointer">
            <input type="checkbox" required className="mt-0.5 accent-accent" />
            <span>
              I agree that my details may be processed to answer this message. I
              have read the{" "}
              <a
                href="/datenschutz"
                className="underline hover:text-foreground"
              >
                Privacy Policy
              </a>
              .
            </span>
          </label>

          <div className="hidden">
            <label>
              Leave this field empty
              <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-accent text-white text-sm tracking-widest uppercase hover:bg-accent/80 transition-colors"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
