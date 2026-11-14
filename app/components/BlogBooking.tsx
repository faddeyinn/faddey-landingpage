"use client";

import { useState } from "react";

// Quick availability request: builds a WhatsApp message from the guest's dates and party size.
export function BookingForm({ message, compact = false }: { message: string; compact?: boolean }) {
  const [checkIn, setCheckIn] = useState("");
  const [nights, setNights] = useState("1");
  const [guests, setGuests] = useState("2");
  const [room, setRoom] = useState("Any AC room");
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const when = checkIn ? new Date(`${checkIn}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "flexible dates";
    const text = `${message}\n\nCheck-in: ${when}\nNights: ${nights}\nGuests: ${guests}\nRoom: ${room}`;
    window.open(`https://wa.me/917200864304?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  return <form className={`blog-booking-form ${compact ? "compact" : ""}`} onSubmit={submit}>
    <label><span>Check-in</span><input type="date" value={checkIn} onChange={event => setCheckIn(event.target.value)} /></label>
    <label><span>Nights</span><select value={nights} onChange={event => setNights(event.target.value)}>{["1", "2", "3", "4", "5", "6", "7+"].map(value => <option key={value}>{value}</option>)}</select></label>
    <label><span>Guests</span><select value={guests} onChange={event => setGuests(event.target.value)}>{["1", "2", "3", "4", "5", "6+"].map(value => <option key={value}>{value}</option>)}</select></label>
    <label><span>Room</span><select value={room} onChange={event => setRoom(event.target.value)}>{["Any AC room", "Standard AC", "Deluxe AC"].map(value => <option key={value}>{value}</option>)}</select></label>
    <button type="submit">Check availability <span aria-hidden="true">↗</span></button>
  </form>;
}
