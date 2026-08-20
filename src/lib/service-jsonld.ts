import type { FAQItem } from "@/components/FAQ";

/** JSON-LD MedicalProcedure + FAQPage schema for a service page. */
export function serviceJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  faqs: FAQItem[];
  priceFrom?: string;
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: opts.name,
      description: opts.description,
      url: opts.url,
      provider: {
        "@type": "Dentist",
        "@id": "#shine-ark-dental",
        name: "Shine Ark Dental",
        url: "/",
        address: {
          "@type": "PostalAddress",
          streetAddress: "RT Nagar, Bengaluru",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
      },
      areaServed: { "@type": "City", name: "RT Nagar, Bengaluru" },
      ...(opts.priceFrom
        ? {
            offers: {
              "@type": "Offer",
              price: opts.priceFrom,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: opts.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
        { "@type": "ListItem", position: 3, name: opts.name, item: opts.url },
      ],
    },
  ];
}
