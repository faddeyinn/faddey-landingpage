"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    src: "/images/room-1.jpg",
    alt: "Comfortable guest room at Faddey",
  },
  {
    src: "/images/room-2.jpg",
    alt: "Bright and tidy room interior",
  },
  {
    src: "/images/room-3.jpg",
    alt: "Cosy room setup for short stays",
  },
  {
    src: "/images/room-interior.jpg",
    alt: "Well-kept room interior at Faddey",
  },
  {
    src: "/images/room-overview.jpg",
    alt: "Overview of a Faddey guest room",
  },
  {
    src: "/images/family-room-1.jpg",
    alt: "Spacious family room",
  },
  {
    src: "/images/family-room-2.jpg",
    alt: "Family room with ample seating",
  },
  {
    src: "/images/family-room-3.jpg",
    alt: "Family-friendly room in Nazareth",
  },
];

const SLIDE_INTERVAL_MS = 5000;
const FADE_DURATION_MS = 1800;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.src}
              className="absolute inset-0 transition-opacity ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                transitionDuration: `${FADE_DURATION_MS}ms`,
              }}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index < 2}
                sizes="100vw"
                className={`object-cover ${isActive ? "animate-hero-ken-burns" : ""}`}
              />
            </div>
          );
        })}

        <div className="absolute inset-0 bg-background/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/15 to-background/70" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto drop-shadow-[0_2px_24px_rgba(250,249,246,0.85)]">
        <p className="text-accent text-sm md:text-base tracking-[0.3em] uppercase mb-10 animate-fade-in">
          Room stays
        </p>

        <div className="mb-8 animate-fade-in-delay flex justify-center">
          <Image
            src="/faddey.svg"
            alt="Faddey"
            width={480}
            height={178}
            className="w-72 md:w-[26rem] lg:w-[32rem] h-auto"
            priority
          />
        </div>

        <p className="text-accent font-serif text-xl md:text-2xl italic mb-2 animate-fade-in-delay-2">
          Comfortable stays in Nazareth
        </p>

        <p className="text-muted text-sm md:text-base mb-12 animate-fade-in-delay-2">
          A peaceful place to rest in Thoothukudi district, Tamil Nadu
        </p>

        <div className="flex items-center justify-center gap-8 animate-fade-in-delay-2">
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-serif">Clean</span>
            <span className="text-xs tracking-widest uppercase text-muted mt-1">
              Well-kept rooms
            </span>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-serif">Calm</span>
            <span className="text-xs tracking-widest uppercase text-muted mt-1">
              Quiet Nazareth
            </span>
          </div>
        </div>

        <div
          className="flex items-center justify-center gap-2 mt-12 animate-fade-in-delay-2"
          aria-label="Carousel progress"
        >
          {heroSlides.map((slide, index) => (
            <span
              key={slide.src}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === activeIndex
                  ? "w-8 bg-accent"
                  : "w-1.5 bg-foreground/25"
              }`}
            />
          ))}
        </div>

        <a
          href="#about"
          className="inline-block mt-10 text-muted hover:text-foreground transition-colors animate-fade-in-delay-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
