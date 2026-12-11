/**
 * OWNER CONTENT — the one file to edit when the owner's details change.
 *
 * VERIFIED from the business's Google Maps listing (Place ID below, read on
 * 11 Dec 2026) and its own printed menu card: name, address, phone, rating,
 * opening hours, coordinates, features, photos, and every menu item and price.
 * Anything not confirmed is `null` / empty so the site shows clean fallback
 * wording instead of guesses. See OWNER_CONTENT_CHECKLIST.md.
 */

import type { DayHours } from "./hours";

/* ------------------------------------------------------------------ */
/* Business basics                                                      */
/* ------------------------------------------------------------------ */

export const BUSINESS = {
  /** Name as listed on Google Maps. */
  name: "Tranquility Outdoor Restaurant & Catering",
  short: "Tranquility",
  /** Registered-style name used in the earlier draft; kept for the footer. */
  legal: "Tranquility Outdoor and Catering",
  type: "African restaurant and catering",
  line: "Outdoor tables, takeaway and catering in a garden on Rixile Street, Malamulele.",
  street: "Rixile Street",
  suburb: "Malamulele Section B",
  town: "Malamulele",
  postalCode: "0982",
  region: "Limpopo",
  country: "ZA",
  /** Google Maps. */
  rating: "4.6",
  ratingCount: 34,
  /** Typical spend per person, from Google Maps guest reviews — not a menu price. */
  priceRange: "R50–R100",
  priceRangeNote: "typical spend per person",
  /** Verified Google Maps phone. Used for Call and WhatsApp (see checklist). */
  phoneDisplay: "081 759 1045",
  phoneIntl: "+27 81 759 1045",
  phoneTel: "+27817591045",
  phoneWa: "27817591045",
  email: null as string | null,
  facebook: null as string | null,
  instagram: null as string | null,
  tiktok: null as string | null,
  /** Google Maps place details. */
  googlePlaceId: "ChIJl7Jvh92xxR4Rqu6XFZfhfdA",
  geo: { lat: -22.9970437, lng: 30.7017527 },
  plusCode: "2P32+5P Malamulele",
  /**
   * The live website address. CONFIRM: set to the real preview / owner domain
   * (canonical, sitemap, Open Graph and structured data all follow it).
   */
  publicUrl: "https://tranquilityoutdoor.grok.me",
  /** Google Maps embed query (business name + address, no API key needed). */
  mapEmbedQuery: "Tranquility outdoor restaurant and catering, Rixile Street, Malamulele",
} as const;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Tranquility outdoor restaurant and catering Rixile Street Malamulele",
)}&query_place_id=${BUSINESS.googlePlaceId}`;

export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  BUSINESS.mapEmbedQuery,
)}&ll=${BUSINESS.geo.lat},${BUSINESS.geo.lng}&z=17&output=embed`;

export const REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${BUSINESS.googlePlaceId}`;
export const WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${BUSINESS.googlePlaceId}`;

/* ------------------------------------------------------------------ */
/* Logo and photos (all real, from the business's Google Maps listing)  */
/* ------------------------------------------------------------------ */

export type Photo = { src: string; alt: string; caption?: string; width: number; height: number };

export const LOGO = {
  src: "/images/logo.webp",
  alt: "Tranquility outdoor restaurant & catering logo: three utensils in a cup inside a teal circle",
  width: 512,
  height: 512,
};

export const PHOTOS: { hero: Photo; night: Photo; event: Photo; sides: Photo } = {
  hero: {
    src: "/images/hero-garden.webp",
    alt: "The Tranquility garden in daylight: a lawn with stone stepping paths, wooden picnic tables and benches, a brick counter and a grey boundary wall with trees behind.",
    width: 1600,
    height: 900,
  },
  night: {
    src: "/images/seating-night.webp",
    alt: "Guests at wooden tables in the garden at night under string lights, beside a brick bar counter lit green.",
    caption: "The garden in the evening",
    width: 1200,
    height: 576,
  },
  event: {
    src: "/images/catering-event-tent.webp",
    alt: "Guests eating at a long table and standing together under a marquee strung with lights at an evening gathering.",
    caption: "An evening gathering under the marquee",
    width: 640,
    height: 853,
  },
  sides: {
    src: "/images/food-sides.webp",
    alt: "Two takeaway bowls on a wooden table: shredded cabbage on the left and a spicy bean chakalaka on the right.",
    width: 800,
    height: 599,
  },
};

/** The food photos shown in "From the kitchen". */
export const FOOD: (Photo & { title: string; copy: string })[] = [
  {
    src: "/images/food-ribs-wings-chips.webp",
    alt: "A wooden board of glazed ribs and chicken wings with chips drizzled in sauce, and sauce bottles on the picnic table beside it.",
    title: "Ribs, wings and chips",
    copy: "The plate guests recommend in their Google reviews. Ribs, wings and chips is R160 on the menu card.",
    width: 640,
    height: 804,
  },
  {
    src: "/images/food-african-plates.webp",
    alt: "Two enamel plates of African meat dishes in rich gravy, with bowls of cabbage salad, chakalaka and spinach, on a steel tray.",
    title: "African cuisine",
    copy: "Meat dishes in gravy, each served with two sides, from R65 on the menu card.",
    width: 640,
    height: 853,
  },
  {
    src: "/images/food-stews-sides.webp",
    alt: "A table of enamel plates holding meat stews, cabbage salad, chakalaka and spinach.",
    title: "Stews and sides",
    copy: "Pap, samp, chakalaka, spinach, beetroot and potato salad are on the sides and starch list.",
    width: 640,
    height: 863,
  },
  {
    src: "/images/food-meat-sides.webp",
    alt: "Meat in gravy in a foil takeaway tray with bowls of cabbage salad, chakalaka and spinach on a steel platter.",
    title: "Takeaway",
    copy: "Takeaway is one of the service options listed for the restaurant.",
    width: 960,
    height: 719,
  },
];

/* ------------------------------------------------------------------ */
/* Menu — transcribed from the business's printed menu card             */
/* ------------------------------------------------------------------ */

export type MenuGroupId = "ribs" | "pizzas" | "african" | "sides";

export type MenuItem = { name: string; detail?: string; price: number | null };

export const MENU: { id: MenuGroupId; label: string; note?: string; items: MenuItem[] }[] = [
  {
    id: "ribs",
    label: "Ribs & wings",
    items: [
      { name: "Ribs and chips", price: 90 },
      { name: "Ribs, wings and chips", price: 160 },
      { name: "Wings and chips", price: 75 },
    ],
  },
  {
    id: "pizzas",
    label: "Pizzas",
    items: [
      { name: "Something meaty", price: 150 },
      { name: "Chicken and mushroom", price: 130 },
      { name: "Creamy chicken", detail: "Double cheese", price: 160 },
      { name: "Chicken and ham", price: 120 },
    ],
  },
  {
    id: "african",
    label: "African cuisine",
    note: "Each with two sides.",
    items: [
      { name: "Cow head", detail: "With two sides", price: 65 },
      { name: "Muhori", detail: "With two sides", price: 65 },
      { name: "Cow trotters", detail: "With two sides", price: 65 },
      { name: "Goat meat (mbuti)", detail: "With two sides", price: 75 },
    ],
  },
  {
    id: "sides",
    label: "Sides & starch",
    items: [
      { name: "Pap", price: null },
      { name: "Samp", price: null },
      { name: "Chakalaka", price: null },
      { name: "Spinach", price: null },
      { name: "Beetroot", price: null },
      { name: "Potato salad", price: null },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Opening hours — verified on Google Maps                              */
/* ------------------------------------------------------------------ */

export const HOURS: DayHours[] = [
  { day: "Monday", hours: "09:30–19:00" },
  { day: "Tuesday", hours: "09:00–19:00" },
  { day: "Wednesday", hours: "09:30–19:00" },
  { day: "Thursday", hours: "09:30–19:00" },
  { day: "Friday", hours: "09:30–19:00" },
  { day: "Saturday", hours: "09:30–19:00" },
  { day: "Sunday", hours: "Closed" },
];

export const HOURS_NOTE =
  "Public holidays can change these hours — call before you travel on a holiday.";

/** Time slots offered in the table-request form (all inside opening hours). */
export const BOOKING_TIMES = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
] as const;

/* ------------------------------------------------------------------ */
/* Facilities (Google Maps / Restaurant Guru listing)                   */
/* ------------------------------------------------------------------ */

export const FACILITIES = {
  outdoorSeating: true,
  takeaway: true,
  wheelchairAccess: true,
  cardsAccepted: true,
};

/* ------------------------------------------------------------------ */
/* Catering enquiry options (enquiry choices only — not promises)       */
/* ------------------------------------------------------------------ */

export const OCCASIONS = [
  "Family gathering",
  "Wedding",
  "Funeral",
  "Church",
  "Work",
  "Birthday",
  "Other",
] as const;

export const CATERING_PLACES = [
  { id: "restaurant", label: "At the restaurant" },
  { id: "my-venue", label: "At my venue" },
  { id: "unsure", label: "Not sure yet" },
] as const;

export const CATERING_DISHES = [
  "Ribs",
  "Wings",
  "Chips",
  "Pizza",
  "African cuisine",
  "Pap and samp",
  "Sides",
] as const;

/* ------------------------------------------------------------------ */
/* Guest reviews                                                        */
/* ------------------------------------------------------------------ */

/**
 * Owner-approved, word-for-word guest reviews. Leave empty until the owner
 * confirms specific quotes — the site then shows only the verified Google
 * rating and a link to read the reviews.
 */
export const ownerReviews: { quote: string; author: string; when?: string }[] = [];

/** Dishes guests tag as recommended in Google reviews (Google Maps). */
export const RECOMMENDED_IN_REVIEWS = "Ribs, wings and chips";
