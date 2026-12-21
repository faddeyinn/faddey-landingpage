"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

const bookingSteps = [
  {
    step: "01",
    title: "Send your enquiry",
    desc: "Share your preferred dates, number of guests, and room preference.",
  },
  {
    step: "02",
    title: "We confirm availability",
    desc: "We review your request and get back to you with room availability and rates.",
  },
  {
    step: "03",
    title: "Complete payment",
    desc: "Once confirmed, you will receive payment details to secure your booking.",
  },
  {
    step: "04",
    title: "Arrive and settle in",
    desc: "You will receive check-in instructions and directions to Faddey in Nazareth.",
  },
];

export default function Reservation() {
  const month = "August 2026";

  return (
    <section id="reservation" className="section-padding bg-foreground text-background">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">
          Book a room
        </p>

        <h2 className="heading-xl mb-6">
          Reserve your stay
        </h2>

        <p className="text-background/60 italic mb-8">
          Simple, direct booking
        </p>

        <div className="mb-16">
          <p className="text-background/80 leading-relaxed max-w-2xl">
            Send us an enquiry with your travel dates and we will confirm
            availability personally. No instant booking — we review each request
            to make sure we can offer you the right room.
          </p>
        </div>

        <h3 className="heading-md mb-12">How it works</h3>

        <div className="space-y-8 mb-20">
          {bookingSteps.map((s) => (
            <div key={s.step} className="flex gap-6">
              <span className="font-serif text-2xl text-accent shrink-0 w-8">
                {s.step}
              </span>
              <div>
                <h4 className="font-serif text-lg mb-2">{s.title}</h4>
                <p className="text-sm text-background/70">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-background/5 rounded-lg p-8 md:p-12">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Name" type="text" required />
              <FormField label="Phone" type="tel" required />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Email" type="email" required />
              <FormField label="Guests" type="number" required />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Check-in" type="date" required />
              <FormField label="Check-out" type="date" required />
            </div>

            <div className="bg-background/10 rounded-lg p-6 text-center text-sm text-background/40">
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  className="hover:text-background/60 transition-colors"
                ><ChevronLeft size={16} aria-label="Previous month" /></button>
                <span className="text-background/60">{month}</span>
                <button
                  type="button"
                  className="hover:text-background/60 transition-colors"
                ><ChevronRight size={16} aria-label="Next month" /></button>
              </div>
              <p>Availability calendar</p>
              <div className="flex items-center justify-center gap-4 mt-2 text-xs">
                <span>Available</span>
                <span>Booked</span>
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Message</label>
              <textarea
                rows={4}
                className="w-full bg-background/10 rounded-lg px-4 py-3 text-sm text-background placeholder:text-background/30 focus:outline-none focus:ring-1 focus:ring-accent resize-none"
                placeholder="Room preference, arrival time, or any questions..."
              />
            </div>

            <label className="flex items-start gap-3 text-xs text-background/50 cursor-pointer">
              <input
                type="checkbox"
                required
                className="mt-0.5 accent-accent"
              />
              <span>
                I agree that my details may be processed to answer this request.
                I have read the{" "}
                <a
                  href="/datenschutz"
                  className="underline hover:text-background/80"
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
              Send enquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  type,
  required,
}: {
  label: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm mb-2">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        type={type}
        required={required}
        className="w-full bg-background/10 rounded-lg px-4 py-3 text-sm text-background placeholder:text-background/30 focus:outline-none focus:ring-1 focus:ring-accent"
      />
    </div>
  );
}
