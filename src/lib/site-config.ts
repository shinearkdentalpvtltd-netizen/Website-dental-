/**
 * Central business configuration. Fill in real values where marked TODO_.
 * Single source of truth for NAP (Name/Address/Phone), doctors, and links.
 */

export const SITE: {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  logoPath: string;
} = {
  name: "Shine Ark Dental",
  legalName: "Shine Ark Dental, PC", // TODO_LEGAL_NAME
  tagline: "Gentle, modern dentistry in RT Nagar, Bengaluru",
  description:
    "Calm, modern dental care for the whole family. Cleanings, whitening, Invisalign, implants, veneers and more.",
  // Use a relative URL until a real domain is configured.
  url: "", // TODO_DOMAIN (e.g. "https://shinearkdental.com")
  logoPath: "/favicon.png",
};

export const NAP: {
  phone: string;
  phoneDisplay: string;
  email: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  geo: { lat: number; lng: number };
  googleBusinessUrl: string;
  googleMapsEmbed: string;
  googleCalendarBookingUrl: string;
} = {
  // TODO: replace with real values before launch.
  phone: "+91 9943376504", // TODO_PHONE
  phoneDisplay: "+91 9943376504",
  email: "info@shinearkdental.com", // TODO_EMAIL
  street: "3rd Floor, Building, 21, Dinnur Main Rd, opp. Nandini Mother Dairy, Ex Servicemen Colony, Dinnur, RT Nagar", // TODO_STREET
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560032",
  country: "IN",
  geo: { lat: 13.0185, lng: 77.5950 }, // TODO_GEO
  googleBusinessUrl: "", // TODO_GBP
  googleMapsEmbed:
    "https://www.google.com/maps?q=Shine+Ark+Dental+RT+Nagar+Bengaluru&output=embed", // TODO_MAP_EMBED
  // Public Google Calendar Appointment Schedule URL (Workspace) — embed src/href.
  // Replace with your real schedule URL.
  googleCalendarBookingUrl: "", // TODO_GCAL_BOOKING_URL
};

export const HOURS = [
  { day: "Mon – Wed", hours: "10PM – 9PM" },
  { day: "Thursday", hours: "10PM – 9PM" },
  { day: "Friday", hours: "10PM – 9PM" },
  { day: "Saturday", hours: "6PM -9PM" },
] as const;

export const SOCIAL = {
  instagram: "", // TODO_INSTAGRAM_URL
  facebook: "", // TODO_FACEBOOK_URL
  yelp: "", // TODO_YELP_URL
  googleReviews: "", // TODO_GOOGLE_REVIEWS_URL
} as const;

export type Doctor = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  licenseNumber?: string; // TODO add real CA DDS license #
  initials: string;
};

export const DOCTORS: Doctor[] = [
  // TODO: replace with real team data.
  {
    slug: "dr-amelia-park",
    name: "Dr. Amelia Park",
    role: "Founder & Lead Dentist",
    bio: "20 years of practice. UCSF trained, AGD Fellow. Believes good dentistry should feel uneventful.",
    credentials: ["DDS", "FAGD", "UCSF"],
    initials: "AP",
  },
  {
    slug: "dr-marcus-chen",
    name: "Dr. Marcus Chen",
    role: "Cosmetic & Implants",
    bio: "Specializes in implants and full-mouth restoration. Invisalign Diamond Provider since 2019.",
    credentials: ["DDS", "MS Prosth.", "Invisalign Diamond+"],
    initials: "MC",
  },
];

/** Insurance carriers actually accepted (for marquee + verification form). */
export const INSURANCE_CARRIERS = [
  "Delta Dental",
  "Cigna",
  "Aetna",
  "MetLife",
  "Guardian",
  "United Healthcare",
  "Blue Shield of California",
  "Anthem",
  "Humana",
  "Principal",
] as const;

/** Telephone href helper. */
export const TEL_HREF = `tel:${NAP.phone.replace(/[^+\d]/g, "")}`;
export const MAILTO_HREF = `mailto:${NAP.email}`;
export const WHATSAPP_NUMBER = "919943376504";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Shine Ark Dental, I would like to ask a quick question and book an appointment.",
)}`;

/** Absolute URL helper — falls back to relative path when no domain is set. */
export function absoluteUrl(path: string): string {
  if (!SITE.url) return path;
  return `${SITE.url.replace(/\/$/, "")}${path}`;
}