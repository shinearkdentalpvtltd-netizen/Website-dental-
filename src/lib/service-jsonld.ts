import type { FAQItem } from "@/components/FAQ";
import { absoluteUrl, SERVICE_AREAS } from "@/lib/site-config";
import { providerRef, breadcrumbJsonLd } from "@/lib/business-jsonld";

/** JSON-LD MedicalProcedure + FAQPage + BreadcrumbList for a service page. */
export function serviceJsonLd(opts: {
  name: string;
  description: string;
  /** Path, e.g. "/dental-implants-bangalore". Made absolute here. */
  url: string;
  faqs: FAQItem[];
  priceFrom?: string;
}) {
  const url = absoluteUrl(opts.url);
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      "@id": `${url}#procedure`,
      name: opts.name,
      description: opts.description,
      url,
      provider: providerRef(),
      areaServed: SERVICE_AREAS.slice(0, 8).map((n) => ({ "@type": "Place", name: `${n}, Bengaluru` })),
      ...(opts.priceFrom
        ? {
            offers: {
              "@type": "Offer",
              price: opts.priceFrom,
              priceCurrency: "INR",
              url,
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
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: opts.name, path: opts.url },
    ]),
  ];
}

/** Convenience: serviceJsonLd() mapped into TanStack head() script entries. */
export function serviceJsonLdScripts(opts: Parameters<typeof serviceJsonLd>[0]) {
  return serviceJsonLd(opts).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) }));
}

/** Full TanStack head() for a service page: title, description, OG, canonical, JSON-LD. */
export function serviceHead(opts: {
  path: string;
  title: string;
  description: string;
  schemaName: string;
  faqs: FAQItem[];
  priceFrom?: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: serviceJsonLdScripts({
      name: opts.schemaName,
      description: opts.description,
      url: opts.path,
      faqs: opts.faqs,
      priceFrom: opts.priceFrom,
    }),
  };
}
