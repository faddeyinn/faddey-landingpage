import type { Metadata } from "next";
import InnWebsite from "./components/InnWebsite";

export const metadata: Metadata = {
  title: "Faddey Inn | Stay in Nazareth. Discover Southern Tamil Nadu.",
  description: "Deluxe and executive AC rooms at Faddey Inn, Vazhaiyadi, Nazareth. Wi-Fi, hot water, parking and power backup. Explore Tiruchendur, Manapad and southern Tamil Nadu.",
};

export default function Home() {
  return <InnWebsite />;
}
