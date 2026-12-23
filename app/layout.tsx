import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import CustomCursor from "./components/CustomCursor";
import { siteUrl } from "./lib/site";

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
  metadataBase: new URL(siteUrl),
  title: "Faddey Inn | Room Stays in Nazareth",
  description: "Room stays in Nazareth, Thoothukudi.",
  openGraph: { images: [{ url: "/images/executive-room.jpg", alt: "Executive room at Faddey Inn, Nazareth" }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${mori.variable} ${optima.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());`}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PM2329SK"
          strategy="afterInteractive"
          async
        />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
