import {
  SITE,
  NAP,
  DOCTORS,
  LEADERSHIP,
  SOCIAL,
  SERVICE_AREAS,
  openingHoursSpecification,
  absoluteUrl,
} from "@/lib/site-config";

/** Stable, absolute @ids so every page's JSON-LD points at the same entities. */
export const BUSINESS_ID = absoluteUrl("/#dentist");
export const WEBSITE_ID = absoluteUrl("/#website");
export const doctorId = (slug: string) => absoluteUrl(`/about#${slug}`);

export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: NAP.street,
  addressLocality: NAP.city,
  addressRegion: NAP.region,
  postalCode: NAP.postalCode,
  addressCountry: NAP.country,
} as const;

/** Compact provider reference for service and article schema. */
export function providerRef() {
  return {
    "@type": "Dentist",
    "@id": BUSINESS_ID,
    name: SITE.name,
    url: absoluteUrl("/"),
    telephone: NAP.phone,
    address: POSTAL_ADDRESS,
  };
}

const sameAs = [...new Set(Object.values(SOCIAL).filter(Boolean))];

/** Sitewide Dentist + Person + WebSite graph, rendered once in the root layout. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "MedicalClinic", "LocalBusiness"],
        "@id": BUSINESS_ID,
        name: SITE.name,
        alternateName: ["Shine Ark Dental Clinic", "Shine Ark Dental RT Nagar"],
        description: SITE.description,
        url: absoluteUrl("/"),
        image: absoluteUrl(SITE.ogImage),
        logo: absoluteUrl(SITE.logoPath),
        telephone: NAP.phone,
        email: NAP.email,
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Net Banking, EMI",
        address: POSTAL_ADDRESS,
        geo: { "@type": "GeoCoordinates", latitude: NAP.geo.lat, longitude: NAP.geo.lng },
        hasMap: NAP.googleBusinessUrl || "https://www.google.com/maps?q=Shine+Ark+Dental+RT+Nagar+Bengaluru",
        openingHoursSpecification: openingHoursSpecification(),
        areaServed: [
          ...SERVICE_AREAS.map((name) => ({ "@type": "Place", name: `${name}, Bengaluru` })),
          { "@type": "City", name: "Bengaluru" },
        ],
        medicalSpecialty: "Dentistry",
        isAcceptingNewPatients: true,
        availableService: [
          "Root Canal Treatment",
          "Dental Implants",
          "Braces",
          "Clear Aligners",
          "Invisalign",
          "Pediatric Dentistry",
          "Tooth Extraction",
          "Wisdom Tooth Removal",
          "Dental Crowns and Bridges",
          "Porcelain Veneers",
          "Teeth Whitening",
          "Scaling and Polishing",
          "Emergency Dental Care",
        ].map((name) => ({ "@type": "MedicalProcedure", name })),
        employee: DOCTORS.map((d) => ({ "@id": doctorId(d.slug) })),
        founder: [...DOCTORS, ...LEADERSHIP].map((p) => ({ "@id": doctorId(p.slug) })),
        ...(sameAs.length ? { sameAs } : {}),
        // aggregateRating intentionally omitted: self-published ratings are
        // ineligible for star snippets. Add only from real review data.
      },
      ...DOCTORS.map((d) => ({
        "@type": "Person",
        "@id": doctorId(d.slug),
        name: d.name,
        jobTitle: d.role,
        description: d.bio,
        hasCredential: d.credentials.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c,
        })),
        worksFor: { "@id": BUSINESS_ID },
        url: absoluteUrl("/about"),
      })),
      ...LEADERSHIP.map((p) => ({
        "@type": "Person",
        "@id": doctorId(p.slug),
        name: p.name,
        jobTitle: p.role,
        description: p.bio,
        worksFor: { "@id": BUSINESS_ID },
        url: absoluteUrl("/about"),
      })),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE.name,
        url: absoluteUrl("/"),
        inLanguage: "en-IN",
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** BreadcrumbList with absolute item URLs. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
