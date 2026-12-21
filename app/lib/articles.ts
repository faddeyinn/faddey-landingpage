import { destinationArticles } from "./destination-articles";
import { moreArticles } from "./more-articles";
import { foodFestivalArticles } from "./food-festival-articles";

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  image: string;
  imageAlt: string;
  imageCredit?: { author: string; license?: string; url: string; source?: string };
  sections: { heading: string; paragraphs: string[] }[];
  sources: { title: string; url: string }[];
  booking?: { eyebrow: string; heading: string; copy: string; message: string };
};

export const articles: Article[] = [
  ...foodFestivalArticles,
  {
    slug: "nazareth-tamil-nadu-travel-guide",
    title: "A first-time visitor’s guide to Nazareth, Tamil Nadu",
    description: "Get to know Nazareth in Thoothukudi district, from St. John’s Cathedral to planning a relaxed visit with time for the surrounding region.",
    category: "Know Nazareth", readTime: "2 min read",
    image: "/images/nazareth-discovery-map-v2.png", imageAlt: "Illustrated discovery landscape inspired by the Nazareth region",
    sections: [
      { heading: "Start with the town itself", paragraphs: ["Nazareth is a town in Tamil Nadu’s Thoothukudi district. For a visitor, it offers a different rhythm from the larger cities: a place to spend time with family, attend a local occasion or begin a journey into the surrounding region.", "Resist the temptation to turn every day into a long driving circuit. Leave your arrival day open, settle into your room and get your bearings before deciding how far you want to travel."] },
      { heading: "Notice its church heritage", paragraphs: ["St. John’s Cathedral is an important landmark in Nazareth. The town panchayat describes the cathedral’s tall, flat-topped tower and the Gothic-style churches found in this part of southern Tamil Nadu.", "If you would like to visit, check local access and service arrangements first. Dress respectfully, avoid interrupting worship and ask before taking photographs inside a church."] },
      { heading: "Choose one direction for a day out", paragraphs: ["Our discovery guide groups places into coast, heritage, nature and local life. Choose a theme rather than trying to see everything at once. A coastal outing and an archaeological visit can each deserve a day of their own.", "Use live mapping for the journey from your accommodation. Our illustrated map is a way to discover places, rather than a source of driving distances or exact geography."] },
      { heading: "Make your stay practical", paragraphs: ["Share your arrival time, number of guests and preferred room type when you enquire. If your trip centres on an event, confirm the venue and date before arranging transport.", "Faddey Inn is at 35/9, First St, YMCA Square, Vazhaiyadi, Nazareth. Deluxe AC and Executive AC rooms, Wi-Fi, hot water, car parking and power backup provide the essentials for a stay here. Contact the property directly for current rates and availability."] },
    ],
    sources: [{title:"Nazareth Town Panchayat", url:"https://townpanchayat.in/nazareth"}],
  },
  {
    slug: "day-trips-from-nazareth",
    title: "Day trips from Nazareth: choose your kind of journey",
    description: "Ideas for coastal outings and heritage visits from Nazareth, with a practical approach to planning a day around southern Tamil Nadu.",
    category: "Local guide", readTime: "2 min read",
    image: "/images/blog/day-trips-from-nazareth.jpg", imageAlt: "Waves on the rocky beach beside the Tiruchendur Murugan temple", imageCredit: { author: "Aravind Sivaraj", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Beach_at_the_Thiruchendur_Murugan_Temple.JPG" },
    sections: [
      {heading:"For a coastal day", paragraphs:["Tiruchendur and Manapad feature in the district’s tourism guide. You could build a day around one of them, leaving time for the journey and a relaxed meal rather than rushing between several stops.","If you want to combine destinations, preview the route before committing. Opening hours, traffic and time spent at a place of worship can change how much comfortably fits into the day."]},
      {heading:"For stories from the past", paragraphs:["Korkai and Adichanallur are places to consider for a heritage-focused outing. District tourism information identifies Korkai with ancient Pandyan port history and Adichanallur with archaeological discoveries near the Tamirabarani.","Confirm what is accessible to visitors before travelling. An archaeological area may have different access arrangements from a museum, and excavation work is not automatically open for casual entry."]},
      {heading:"For a town and city outing", paragraphs:["Thoothukudi can form a separate excursion rather than an extra stop at the end of an already full itinerary. Its port-city character offers a different experience from the inland villages.","Plan your return transport in advance. If you are visiting with children or older family members, allow a shorter schedule with pauses for food and rest."]},
      {heading:"Make the route your own", paragraphs:["Start with one must-see place, then add an optional stop nearby after checking the map. Keep enough room in the plan to change your mind if the weather or travel conditions suggest a quieter day.","At Faddey Inn, you can return to an air-conditioned room after your outing. Ask us about your proposed plans when booking, and confirm transport arrangements directly with the provider you choose."]},
    ], sources:[{title:"Thoothukudi district places of interest",url:"https://thoothukudi.nic.in/tourism/places-of-interest/"}],
  },
  {
    slug: "choosing-a-stay-in-nazareth",
    title: "Looking for a top stay in Nazareth? Start with these essentials",
    description: "A practical checklist for comparing rooms in Nazareth: location, air conditioning, parking, room photos, rates and arrival arrangements.",
    category: "Stay tips", readTime: "2 min read",
    image: "/images/executive-room.jpg", imageAlt: "Executive room at Faddey Inn with a wide double bed and wooden wardrobe",
    sections:[
      {heading:"Choose for your trip, not just a ranking",paragraphs:["The right place to stay depends on why you are travelling. A family visit, pilgrimage and work trip can each call for a different location and daily routine. Start with your main destination and check the actual route from the property.","A list of top stays cannot tell you whether a particular room suits your needs. Compare current room details, recent photographs and the booking terms before deciding."]},
      {heading:"Confirm the room and its comforts",paragraphs:["Ask which room category is available, how many guests it accommodates and whether air conditioning is included. If stairs, bed arrangements or bathroom access matter to your party, discuss those details directly.","At Faddey Inn, the room options are Deluxe AC and Executive AC. Ask for photographs and details of the room offered for your dates rather than assuming every photograph represents every category."]},
      {heading:"Check the everyday details",paragraphs:["Wi-Fi, hot water, parking and power backup can make a short stay much easier. Confirm anything essential to your visit before booking, including space for your vehicle and the time you expect to arrive.","Faddey Inn offers 24/7 Wi-Fi, hot water and power backup, along with car parking and CCTV surveillance. These are useful practical features to include in your comparison."]},
      {heading:"Get a clear quote before confirming",paragraphs:["Share your dates, guest count and preferred room type. Request the total price, check-in and check-out arrangements, payment instructions and cancellation terms in writing.","For Faddey Inn enquiries, call or WhatsApp +91 72008 64304. The address is 35/9, First St, YMCA Square, Vazhaiyadi, Nazareth, Tamil Nadu 628617. Availability and rates are confirmed directly by the property."]},
    ],sources:[],
  },
  {
    slug:"nazareth-travel-packing-tips",
    title:"A little preparation: practical tips for your Nazareth stay",
    description:"Plan a smoother visit to Nazareth with a simple packing list, arrival checklist and advice for organising family visits and days out.",
    category:"Travel tips", readTime: "2 min read",
    image: "/images/hero-towels.jpg",imageAlt: "Fresh rolled towels on a wooden bench at Faddey Inn",
    sections:[
      {heading:"Before you set off",paragraphs:["Save your accommodation address, phone number and booking confirmation on your phone. Share your expected arrival time with the property, especially if your journey involves a late arrival or a connection.","Confirm the name and location of any event or place of worship you plan to visit. Similar place names and alternate spellings can cause confusion, so use the venue’s own address when arranging your journey."]},
      {heading:"Pack for a flexible day",paragraphs:["Keep drinking water, sun protection, comfortable footwear, a charging cable and a small day bag handy. Check the weather forecast near your departure date and pack a light rain layer if needed.","For visits to places of worship, bring clothing that suits the venue and be prepared to follow local guidance about footwear and photography. A change of plan is easier when you have left space in your day."]},
      {heading:"Keep outings manageable",paragraphs:["Choose one main destination per outing, particularly when travelling with children or older relatives. Allow time for meals, rest and the return journey rather than judging the day only by distance.","Check access with the relevant destination or operator before leaving. Our map is an illustrated introduction to the area, while live maps and local advice are better tools for route planning."]},
      {heading:"Settle in at Faddey Inn",paragraphs:["Let us know your guest count, room preference and parking needs when you enquire. Ask about arrival arrangements and any particular requirements before confirming your stay.","Faddey Inn’s air-conditioned rooms, Wi-Fi, hot water and power backup cover the everyday essentials. Call or WhatsApp +91 72008 64304 to discuss your visit to Vazhaiyadi, Nazareth."]},
    ],sources:[],
  },
  ...moreArticles,
  ...destinationArticles,
];
