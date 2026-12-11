export const PLACE = {
  name: "Tranquility",
  legal: "Tranquility Outdoor and Catering",
  street: "Rixile Street",
  town: "Malamulele",
  code: "0982",
  region: "Limpopo",
  phoneDisplay: "081 759 1045",
  phoneE164: "27817591045",
  rating: "4.7",
  reviews: 48,
  priceUsual: "R50–R100",
  priceFull: "R150–R200",
} as const;

export const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Tranquility+Outdoor+And+Catering+Rixile+Street+Malamulele";

export function whatsappLink(text: string) {
  return `https://wa.me/${PLACE.phoneE164}?text=${encodeURIComponent(text)}`;
}

export const PLATES = [
  {
    name: "Ribs & chips",
    kicker: "Named by guests",
    copy: "The plate people send their friends for. Char, glaze, and a proper pile of chips.",
    image: "/photos/ribs.jpg",
    alt: "Charred ribs and chips on a ceramic plate outdoors",
  },
  {
    name: "Wings & chips",
    kicker: "Named by guests",
    copy: "Crisp wings, hot chips, sauce on the side. The lunch that keeps showing up in reviews.",
    image: "/photos/wings.jpg",
    alt: "Fried chicken wings and chips on a wooden outdoor table",
  },
  {
    name: "Fish on the fire",
    kicker: "The other reason",
    copy: "Grilled or fried, as the kitchen has it that day. Lemon, chips, and something green beside it.",
    image: "/photos/fish.jpg",
    alt: "Whole grilled fish with lemon, chips and slaw",
  },
] as const;

export const WAYS = [
  {
    title: "Sit outside",
    copy: "Tables in the open air on Rixile Street. Come for one plate, or hold the table if you are more than a few.",
  },
  {
    title: "Take it with you",
    copy: "Most guests spend between R50 and R100. Takeaway is how a lot of Malamulele already eats here.",
  },
  {
    title: "Have it sent",
    copy: "Delivery for lunch, and for the fuller orders that land closer to R150–R200.",
  },
  {
    title: "Bring the kitchen",
    copy: "Weddings, funerals, church, work, and the family yard. The same food, set up where the people are.",
  },
] as const;

export const OCCASIONS = [
  { id: "family", label: "Family", line: "A reunion, a Sunday, a long lunch." },
  { id: "wedding", label: "Wedding", line: "The meal around the vows." },
  { id: "traditional", label: "Traditional", line: "A ceremony that needs a full kitchen." },
  { id: "funeral", label: "Funeral", line: "Quiet, on time, and enough for everyone." },
  { id: "church", label: "Church", line: "A service, a conference, a gathering." },
  { id: "work", label: "Work", line: "A proper lunch for the office or site." },
  { id: "birthday", label: "Birthday", line: "From a small yard to a full tent." },
] as const;

export const SERVICES = [
  { id: "tables", label: "At our tables", line: "The function comes to Rixile Street." },
  { id: "travel", label: "We travel", line: "Buffet set up at your place." },
  { id: "drop", label: "Drop-off", line: "Platters. You host." },
] as const;

export const FIRE = ["Ribs", "Wings", "Fish", "Chips", "Pap & veg", "Salad"] as const;

export const TIMES = [
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
] as const;

export const PARTIES = [1, 2, 3, 4, 5, 6, 8, 10, 12] as const;

export const VOICES = [
  {
    name: "Mkateko Maluleke",
    when: "October 2023 · Lunch",
    quote:
      "Every dish was packed with flavour and beautifully presented. The staff stayed attentive, and the room felt warm. For R50–R100 a person, it was exceptional value.",
  },
  {
    name: "Masana",
    when: "February 2025 · Takeaway",
    quote: "The service was prompt and highly efficient. The food tastes delicious.",
  },
  {
    name: "Mixo Dexter",
    when: "Lunch · R50–R100",
    quote:
      "I highly recommend the wings and chips, and the ribs and chips. Both were outstanding.",
  },
  {
    name: "Mikateko",
    when: "January 2025 · Delivery",
    quote:
      "Food, service and atmosphere all at a five. Asked for again: ribs, wings and chips.",
  },
] as const;

export type OccasionId = (typeof OCCASIONS)[number]["id"];
export type ServiceId = (typeof SERVICES)[number]["id"];
export type FireItem = (typeof FIRE)[number];

export function functionMessage(input: {
  name: string;
  occasion: OccasionId;
  service: ServiceId;
  guests: number;
  date: string;
  fire: FireItem[];
  note: string;
}) {
  const occasion = OCCASIONS.find((item) => item.id === input.occasion)?.label;
  const service = SERVICES.find((item) => item.id === input.service)?.label;
  const when = input.date
    ? new Date(input.date + "T12:00:00").toLocaleDateString("en-ZA", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date still open";
  const lines = [
    "Avuxeni Tranquility — function brief",
    "",
    `Name: ${input.name.trim() || "—"}`,
    `Occasion: ${occasion}`,
    `Service: ${service}`,
    `Guests: ${input.guests}`,
    `Date: ${when}`,
    `On the table: ${input.fire.length ? input.fire.join(", ") : "Kitchen’s choice"}`,
  ];
  if (input.note.trim()) lines.push(`Note: ${input.note.trim()}`);
  lines.push("", "Please confirm if you can take this.");
  return lines.join("\n");
}

export function tableMessage(input: {
  name: string;
  date: string;
  time: string;
  party: number;
  note: string;
}) {
  const when = input.date
    ? new Date(input.date + "T12:00:00").toLocaleDateString("en-ZA", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "Date still open";
  const lines = [
    "Avuxeni Tranquility — table request",
    "",
    `Name: ${input.name.trim() || "—"}`,
    `When: ${when} at ${input.time}`,
    `Party: ${input.party}`,
    "Seating: Outdoor",
  ];
  if (input.note.trim()) lines.push(`Note: ${input.note.trim()}`);
  lines.push("", "Please confirm if you can hold this.");
  return lines.join("\n");
}
