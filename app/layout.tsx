import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import CustomCursor from "./components/CustomCursor";

const mori = localFont({
  src: [
    { path: "../public/fonts/mori-regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/mori-medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/mori-semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const optima = localFont({
  src: "../public/fonts/Optima.woff2",
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Faddey Inn | Room Stays in Nazareth",
  description: "Room stays in Nazareth, Thoothukudi.",
  openGraph: { images: [{ url: "/images/executive-room.jpg", alt: "Executive room at Faddey Inn, Nazareth" }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${mori.variable} ${optima.variable} h-full antialiased`}><body className="min-h-full flex flex-col">{children}<CustomCursor /></body></html>;
}
