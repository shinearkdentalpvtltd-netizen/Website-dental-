/**
 * Central business configuration. Fill in real values where marked TODO_.
 * Single source of truth for NAP (Name/Address/Phone), doctors, and links.
 */

/**
 * Canonical origin, e.g. "https://shinearkdental.com".
 *
 * Read from the environment so the domain can be set at deploy time without a
 * code change — VITE_SITE_URL for the browser bundle, SITE_URL during SSR.
 * While it is empty, canonical tags, Open Graph URLs and the sitemap all emit
 * bare paths, and the robots.txt Sitemap directive is ignored by crawlers.
 */
function resolveSiteUrl(): string {
  const fromEnv =
    (typeof import.meta !== "undefined" && import.meta.env?.["VITE_SITE_URL"]) ||
    (typeof process !== "undefined" && process.env?.["SITE_URL"]) ||
    "";
  // Fallback to the live canonical host so canonical tags, og:url, JSON-LD and
  // the sitemap are always absolute. The site is served at
  // https://www.shinearkdental.com (the apex domain 308-redirects there).
  return String(fromEnv || DEFAULT_SITE_URL).replace(/\/$/, "");
}

const DEFAULT_SITE_URL = "https://www.shinearkdental.com";

export const SITE: {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  logoPath: string;
  /** 1200x630 social share card, served from /public. */
  ogImage: string;
} = {
  name: "Shine Ark Dental",
  legalName: "Shine Ark Dental", // TODO_LEGAL_NAME — exact registered entity name
  tagline: "Gentle, modern dentistry in RT Nagar, Bengaluru",
  description:
    "Shine Ark Dental is a dental clinic in RT Nagar, Bengaluru led by Dr. Allan Jebaseeli MDS — root canal treatment, dental implants, braces and aligners, kids dentistry, cleanings, whitening and same-day emergency care on Dinnur Main Road.",
  url: resolveSiteUrl(),
  logoPath: "/logo.png",
  ogImage: "/og-image.jpg",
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
  googleBusinessUrl: "https://share.google/KRmyEeAKqRxzETj5C",
  googleMapsEmbed:
    "https://www.google.com/maps?q=Shine+Ark+Dental+RT+Nagar+Bengaluru&output=embed", // TODO_MAP_EMBED
  // Public Google Calendar Appointment Schedule URL (Workspace) — embed src/href.
  // Replace with your real schedule URL.
  googleCalendarBookingUrl: "", // TODO_GCAL_BOOKING_URL
};

export type OpeningSession = {
  /** 24h "HH:MM". */
  opens: string;
  closes: string;
};

export type OpeningHours = {
  /** Label shown in the footer and on /contact. */
  day: string;
  /** schema.org day names this row covers. */
  dayOfWeek: string[];
  /** Open sessions for these days, in order. Empty when closed. */
  sessions: OpeningSession[];
};

/**
 * Single source of truth for opening hours — the footer, /contact, the local
 * clinic section and the LocalBusiness JSON-LD all render from this array.
 * Weekdays run two sessions with an afternoon break.
 */
export const HOURS: OpeningHours[] = [
  {
    day: "Mon – Sat",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    sessions: [
      { opens: "09:30", closes: "14:00" },
      { opens: "17:00", closes: "21:30" },
    ],
  },
  { day: "Sunday", dayOfWeek: ["Sunday"], sessions: [{ opens: "18:00", closes: "21:30" }] },
];

/** Shown under every hours table. */
export const HOURS_NOTE =
  "Special appointments available during the 2:00–5:00 PM break and on Sunday — call or WhatsApp to arrange.";

/** "09:30" -> "9:30 AM". */
function formatTime(value: string): string {
  const [h, m] = value.split(":").map(Number);
  const suffix = h < 12 ? "AM" : "PM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Each session of a row as text, e.g. ["9:30 AM – 2:00 PM", "5:00 PM – 9:30 PM"]. */
export function formatSessions(entry: OpeningHours): string[] {
  return entry.sessions.map((s) => `${formatTime(s.opens)} – ${formatTime(s.closes)}`);
}

/** One-line window for a row, e.g. "9:30 AM – 2:00 PM, 5:00 PM – 9:30 PM" or "Closed". */
export function formatHours(entry: OpeningHours): string {
  const parts = formatSessions(entry);
  return parts.length ? parts.join(", ") : "Closed";
}

/** schema.org openingHoursSpecification, derived so it cannot drift from HOURS. */
export function openingHoursSpecification() {
  return HOURS.flatMap((h) =>
    h.sessions.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek.length === 1 ? h.dayOfWeek[0] : h.dayOfWeek,
      opens: s.opens,
      closes: s.closes,
    })),
  );
}

/**
 * Neighbourhoods within a short drive of the clinic on Dinnur Main Road.
 * Used for on-page "areas we serve" copy and LocalBusiness areaServed, so
 * searches like "dentist near Hebbal" or "dental clinic Sanjaynagar" have a
 * relevant page to match.
 */
export const SERVICE_AREAS = [
  // Order matters: the first entries appear in page copy (SEO target areas).
  "RT Nagar",
  "Dinnur",
  "Hebbal",
  "Ganganagar",
  "Sanjaynagar",
  "Sahakara Nagar",
  "Nagavara",
  "Sultanpalya",
  "Kaval Byrasandra",
  "HMT Layout",
  "Matadahalli",
  "Cholanayakanahalli",
  "Jayamahal",
  "Dollars Colony",
  "Mekhri Circle",
  "Kempapura",
] as const;

/** Landmarks patients use to find the clinic. */
export const LANDMARKS = [
  "Opposite Nandini Mother Dairy, Dinnur Main Road",
  "Ex-Servicemen Colony, Dinnur, RT Nagar",
] as const;

/** Google Maps directions link for the clinic. */
export const DIRECTIONS_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Shine Ark Dental, Dinnur Main Rd, RT Nagar, Bengaluru 560032");

export const SOCIAL = {
  instagram: "https://www.instagram.com/shinearkdental/",
  facebook: "", // TODO_FACEBOOK_URL
  justdial: "", // TODO_JUSTDIAL_URL
  googleReviews: "https://share.google/KRmyEeAKqRxzETj5C",
} as const;

export type Doctor = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  /** Dental Council of India / State Dental Council registration number. */
  licenseNumber?: string; // TODO_DCI_REG_NO
  initials: string;
};

export const DOCTORS: Doctor[] = [
  // TODO_TEAM: confirm bios, qualifications and DCI registration numbers.
  {
    slug: "dr-allan-jebaseeli",
    name: "Dr. Allan Jebaseeli",
    role: "Co-Founder & Chief Dentist",
    bio: "Master of Dental Surgery in Periodontology & Implant Dentistry — a gum and implant specialist. Focused on implants, gum health, and restorative and cosmetic dentistry, with a preference for treatment that feels calm and uneventful.",
    credentials: ["MDS – Periodontology & Implant Dentistry", "Dental Council of India"],
    initials: "AJ",
  },
];

/** Non-clinical co-founders and leadership, shown on /about and in JSON-LD. */
export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  initials: string;
};

export const LEADERSHIP: TeamMember[] = [
  {
    slug: "samuel",
    name: "Samuel",
    role: "Co-Founder & CEO",
    bio: "Leads business and technology at Shine Ark Dental, so the clinical team can focus on patient care.",
    credentials: ["ME (Ph.D)", "Business & Technology"],
    initials: "S",
  },
];

/**
 * Health insurers and TPAs commonly presented at Indian dental clinics.
 *
 * Routine dentistry is usually cash-pay in India — cover generally comes through
 * a corporate/group OPD plan, an OPD rider, or cashless approval for surgical
 * work. TODO_INSURERS: trim this to the panels the practice is actually empanelled with.
 */
export const INSURANCE_CARRIERS = [
  "Star Health",
  "HDFC ERGO",
  "ICICI Lombard",
  "Bajaj Allianz",
  "Niva Bupa",
  "Care Health",
  "Tata AIG",
  "Aditya Birla Health",
  "New India Assurance",
  "Corporate / group OPD plan",
] as const;

/** Payment routes patients actually use locally. */
export const PAYMENT_METHODS = [
  "UPI",
  "Cash",
  "Debit & credit cards",
  "No-cost EMI (3 / 6 / 9 months)",
  "Net banking",
] as const;

/** Indian numbering: 250000 -> "2,50,000". */
export function formatINR(amount: number): string {
  const s = String(Math.round(amount));
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last3}`;
}

/** "₹25,000" — the single place currency formatting is decided. */
export function rupees(amount: number): string {
  return `₹${formatINR(amount)}`;
}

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