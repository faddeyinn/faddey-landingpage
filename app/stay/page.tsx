import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Residence from "../components/Residence";
import Philosophy from "../components/Philosophy";
import Design from "../components/Design";
import ResidenceAbout from "../components/ResidenceAbout";
import Accommodations from "../components/Accommodations";
import Location from "../components/Location";
import Experiences from "../components/Experiences";
import Clientele from "../components/Clientele";
import Sustainability from "../components/Sustainability";
import Reservation from "../components/Reservation";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faddey | Room Stays in Nazareth, Thoothukudi",
  description:
    "Comfortable room stays in Nazareth, Thoothukudi. Clean rooms, warm hospitality, and a peaceful base for exploring Tamil Nadu's southern coast.",
};

export default function StayPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Residence />
      <Philosophy />
      <Design />
      <ResidenceAbout />
      <Accommodations />
      <Location />
      <Experiences />
      <Clientele />
      <Sustainability />
      <Reservation />
      <Contact />
      <Footer />
    </>
  );
}
