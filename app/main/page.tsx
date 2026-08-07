import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faddey | Coming Soon",
  description:
    "Faddey room stays in Nazareth, Thoothukudi. Our website is under construction.",
};

export default function MainPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <Image
        src="/faddey.svg"
        alt="Faddey"
        width={480}
        height={178}
        className="w-64 md:w-80 lg:w-96 h-auto mb-10"
        priority
      />

      <p className="text-accent text-sm md:text-base tracking-[0.35em] uppercase">
        Website Under Construction
      </p>

      <p className="text-muted text-sm md:text-base mt-4 max-w-sm">
        Room stays in Nazareth, Thoothukudi.
      </p>
    </main>
  );
}
