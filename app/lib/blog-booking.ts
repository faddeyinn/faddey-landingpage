import type { Article } from "./articles";

export const PHONE = "+917200864304";
export const PHONE_LABEL = "+91 72008 64304";
export const MAP_ART = "/images/nazareth-discovery-map-v2.png";
export const whatsappLink = (message: string) => `https://wa.me/917200864304?text=${encodeURIComponent(message)}`;

export type Booking = NonNullable<Article["booking"]>;

const DEFAULT_BOOKING: Booking = { eyebrow: "Make Nazareth your starting point", heading: "Planning a stay?", copy: "Deluxe and Executive AC rooms in Vazhaiyadi, Nazareth. Tell us your dates and we’ll confirm availability.", message: "Hello Faddey Inn, I read your blog and would like to check room availability." };

// Booking prompts for the earlier guides, so every article closes with a trip-specific ask.
const BOOKING_BY_SLUG: Record<string, Booking> = {
  "nazareth-tamil-nadu-travel-guide": { eyebrow: "First time in Nazareth?", heading: "Stay in the heart of town", copy: "A calm AC room in Vazhaiyadi, a short walk from YMCA Square. Tell us your arrival date.", message: "Hello Faddey Inn, I’m visiting Nazareth for the first time and would like to check room availability for:" },
  "day-trips-from-nazareth": { eyebrow: "One base, many day trips", heading: "Book your Nazareth base", copy: "Explore the coast, temples and heritage sites by day — come back to a quiet room each night.", message: "Hello Faddey Inn, I’m planning day trips around Nazareth and would like to book a room for:" },
  "choosing-a-stay-in-nazareth": { eyebrow: "Ready to choose?", heading: "Check availability at Faddey Inn", copy: "AC rooms, hot water, Wi-Fi, parking and power backup. Send your dates and we’ll reply quickly.", message: "Hello Faddey Inn, I’m comparing places to stay in Nazareth. Could you confirm availability for:" },
  "nazareth-travel-packing-tips": { eyebrow: "Packed and ready?", heading: "Lock in your room", copy: "Share your arrival time and room preference, and we’ll have everything ready when you arrive.", message: "Hello Faddey Inn, I’m planning my trip to Nazareth and would like to book a room for:" },
  "family-stay-in-nazareth": { eyebrow: "Travelling as a family?", heading: "Find the right room for everyone", copy: "Tell us how many adults and children are coming, and we’ll suggest the best room combination.", message: "Hello Faddey Inn, I’m planning a family stay. We are __ adults and __ children, arriving on:" },
  "nalumavadi-visit-stay-planning": { eyebrow: "Visiting Nalumavadi?", heading: "Stay close, sleep well", copy: "A quiet AC room in Nazareth, within easy reach of Nalumavadi. Tell us your meeting dates.", message: "Hello Faddey Inn, I’m visiting Nalumavadi and would like to book a room for:" },
  "two-days-in-nazareth": { eyebrow: "Two nights, no rush", heading: "Book your two-night stay", copy: "Send us your dates and we’ll help you shape a relaxed two-day plan around your room.", message: "Hello Faddey Inn, I’d like to book a two-night stay. My dates are:" },
  "heritage-outing-korkai-adichanallur": { eyebrow: "History on your doorstep", heading: "Base your heritage trip in Nazareth", copy: "Adichanallur and Korkai are an easy outing from Faddey Inn. Tell us your dates.", message: "Hello Faddey Inn, I’m planning to visit Adichanallur and Korkai and would like to book a room for:" },
  "work-trip-room-stay-nazareth": { eyebrow: "Here for work?", heading: "A reliable room for your work trip", copy: "Wi-Fi, power backup, AC and parking — confirm your dates and invoice needs on WhatsApp.", message: "Hello Faddey Inn, I’m in Nazareth for work and would like to book a room for:" },
  "booking-ac-rooms-nazareth": { eyebrow: "Deluxe or Executive?", heading: "Ask us which room suits you", copy: "Tell us your dates and number of guests — we’ll recommend the right AC room and confirm availability.", message: "Hello Faddey Inn, I’d like to know the difference between Deluxe AC and Executive AC rooms and book for:" },
  "tirunelveli-visit-from-nazareth": { eyebrow: "Tirunelveli by day", heading: "Come back to a quiet room", copy: "Temple, museum and halwa in Tirunelveli — then a restful night in Nazareth.", message: "Hello Faddey Inn, I’m planning a Tirunelveli day trip and would like to book a room for:" },
  "our-lady-of-snows-basilica-thoothukudi": { eyebrow: "Pilgrimage to Thoothukudi?", heading: "Book a peaceful stay nearby", copy: "Feast days fill quickly. Send us your dates and we’ll hold your room.", message: "Hello Faddey Inn, I’m visiting Our Lady of Snows Basilica and would like to book a room for:" },
  "tirunelveli-government-museum-guide": { eyebrow: "A curious traveller’s base", heading: "Stay in Nazareth, explore Tirunelveli", copy: "Museums, temples and markets by day — a calm AC room by night.", message: "Hello Faddey Inn, I’m planning to visit Tirunelveli’s museums and would like to book a room for:" },
  "courtallam-waterfalls-trip-planning": { eyebrow: "Chasing the falls?", heading: "Rest well before and after Courtallam", copy: "Start early, return relaxed. Tell us your dates and we’ll confirm a room.", message: "Hello Faddey Inn, I’m planning a Courtallam trip and would like to book a room for:" },
};

export const bookingFor = (article: Article): Booking => article.booking ?? BOOKING_BY_SLUG[article.slug] ?? DEFAULT_BOOKING;

// Close-up crops of the painted map so map-illustrated posts don't all look the same.
const FOCUS_BY_SLUG: Record<string, string> = {
  "kulasai-dasara-kulasekarapattinam-stay": "80% 62%", "tiruchendur-kanda-sashti-stay": "75% 52%", "tirunelveli-halwa-guide": "10% 22%",
  "thoothukudi-macaroons": "84% 10%", "udangudi-karupatti-palm-jaggery": "36% 82%", "manapad-holy-cross-feast-stay": "72% 82%",
  "nazareth-tamil-nadu-travel-guide": "24% 44%", "day-trips-from-nazareth": "60% 40%", "nalumavadi-visit-stay-planning": "62% 48%",
  "heritage-outing-korkai-adichanallur": "53% 30%", "tirunelveli-visit-from-nazareth": "14% 20%", "our-lady-of-snows-basilica-thoothukudi": "78% 12%",
  "tirunelveli-government-museum-guide": "20% 28%", "courtallam-waterfalls-trip-planning": "10% 6%", "two-days-in-nazareth": "40% 56%",
};
export const artFor = (article: Pick<Article, "slug" | "image">) => ({ src: article.image, isMap: article.image === MAP_ART, focus: FOCUS_BY_SLUG[article.slug] ?? "50% 50%" });
