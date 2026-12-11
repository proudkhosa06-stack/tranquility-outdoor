import { BOOKING_TIMES, BUSINESS, HOURS, MAPS_URL } from "./owner-content";
import { hoursStatus, isClosedOnDate, openingHoursSpecification } from "./hours";

export { BOOKING_TIMES };

/** Short-hand used by the page. Every value comes from owner-content.ts. */
export const PLACE = {
  name: BUSINESS.short,
  fullName: BUSINESS.name,
  legal: BUSINESS.legal,
  street: BUSINESS.street,
  town: BUSINESS.town,
  code: BUSINESS.postalCode,
  region: BUSINESS.region,
  phoneDisplay: BUSINESS.phoneDisplay,
  phoneE164: BUSINESS.phoneTel.replace("+", ""),
  rating: BUSINESS.rating,
  reviews: BUSINESS.ratingCount,
  priceUsual: BUSINESS.priceRange,
} as const;

export const MAPS = MAPS_URL;

export function whatsappLink(text: string) {
  return `https://wa.me/${BUSINESS.phoneWa}?text=${encodeURIComponent(text)}`;
}

export function openStatus(date = new Date()) {
  return hoursStatus(HOURS, date);
}

export function closedOn(iso: string) {
  return isClosedOnDate(HOURS, iso);
}

/** Restaurant structured data (schema.org) built only from verified content. */
export function restaurantSchema() {
  const url = `${BUSINESS.publicUrl}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS.name,
    url,
    image: `${BUSINESS.publicUrl}/og.jpg`,
    logo: `${BUSINESS.publicUrl}/images/logo.webp`,
    description: BUSINESS.line,
    telephone: BUSINESS.phoneIntl,
    servesCuisine: "African",
    priceRange: BUSINESS.priceRange,
    hasMap: MAPS_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.street}, ${BUSINESS.suburb}`,
      addressLocality: BUSINESS.town,
      postalCode: BUSINESS.postalCode,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    openingHoursSpecification: openingHoursSpecification(HOURS),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating,
      reviewCount: BUSINESS.ratingCount,
      bestRating: "5",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Outdoor seating", value: true },
      { "@type": "LocationFeatureSpecification", name: "Takeaway", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible entrance", value: true },
    ],
    sameAs: [MAPS_URL],
  };
}

export type CateringInput = {
  name: string;
  occasion: string;
  place: string;
  guests: string;
  date: string;
  dishes: string[];
  note: string;
};

function longDate(date: string, weekday: boolean) {
  return date
    ? new Date(date + "T12:00:00").toLocaleDateString("en-ZA", {
        ...(weekday ? { weekday: "long" as const } : {}),
        day: "numeric",
        month: "long",
        ...(weekday ? {} : { year: "numeric" as const }),
      })
    : "Date still open";
}

export function cateringMessage(input: CateringInput) {
  const lines = [
    "Avuxeni Tranquility — catering enquiry",
    "",
    `Name: ${input.name.trim() || "—"}`,
    `Occasion: ${input.occasion}`,
    `Where: ${input.place}`,
    `Approximate guests: ${input.guests.trim() || "Not sure yet"}`,
    `Date: ${longDate(input.date, false)}`,
    `Interested in: ${input.dishes.length ? input.dishes.join(", ") : "Open to suggestions"}`,
  ];
  if (input.note.trim()) lines.push(`Note: ${input.note.trim()}`);
  lines.push("", "Please let me know if you can do this and what it would cost.");
  return lines.join("\n");
}

export function tableMessage(input: {
  name: string;
  date: string;
  time: string;
  party: number;
  note: string;
}) {
  const lines = [
    "Avuxeni Tranquility — table request",
    "",
    `Name: ${input.name.trim() || "—"}`,
    `When: ${longDate(input.date, true)} at ${input.time}`,
    `Party: ${input.party}`,
    "Seating: Outdoor",
  ];
  if (input.note.trim()) lines.push(`Note: ${input.note.trim()}`);
  lines.push("", "Please confirm if you can hold this.");
  return lines.join("\n");
}
