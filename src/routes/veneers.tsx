import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { serviceJsonLd } from "@/lib/service-jsonld";
import { absoluteUrl } from "@/lib/site-config";

const DATA = {
  eyebrow: "Smile transformation",
  title: "Dental Veneers",
  accent: "in RT Nagar, Bangalore",
  intro: "Hand-crafted porcelain veneers that look like nature, not a Hollywood prop. We design your smile in 3D, mock it up on your teeth, and only place when you say yes.",
  priceFrom: "₹14,000/tooth",
  duration: "2 hr",
  visits: "2 over 2-3 wks",
  benefits: [
    { title: "Try before you commit", description: "We mock the design directly onto your teeth (no drilling) so you can see and feel the result first." },
    { title: "Minimally prepped", description: "We preserve as much natural enamel as possible. In many cases, no shots and no drilling are needed." },
    { title: "Master ceramist", description: "Every veneer is hand-layered by our dedicated lab artist — never stock-shape, never mass-produced." },
    { title: "5-year warranty", description: "We back our cosmetic work with a 5-year craftsmanship warranty on chips, cracks, or de-bonding." },
  ],
  process: [
    { step: "1", title: "Smile design consult", description: "We take photos, scans and design your new smile digitally. You approve every detail." },
    { step: "2", title: "Mock-up try-in", description: "We place a temporary preview of the design on your teeth so you can live with it for a few days." },
    { step: "3", title: "Prep & temporary", description: "Minimal enamel reshaping, impressions taken, beautiful temporaries placed while your veneers are crafted." },
    { step: "4", title: "Bond & polish", description: "Veneers cemented permanently — typically a 2-hour appointment. You leave with your new smile." },
  ],
  includes: [
    "Full digital smile design",
    "Pre-treatment mock-up & photos",
    "Hand-layered porcelain veneers",
    "All temporaries and bite adjustments",
    "Custom night guard (protects your investment)",
    "5-year craftsmanship warranty",
  ],
  faqs: [
    { q: "How many veneers do I need?", a: "Most smile makeovers use 6, 8, or 10 veneers (the teeth that show when you smile). We'll recommend the minimum needed for a natural look." },
    { q: "Will they look fake?", a: "Not when done well. We use translucent porcelain and natural layering. The goal is 'you, on your best day' — not 'someone else's teeth'." },
    { q: "How long do they last?", a: "15-20 years on average with good care. The 5-year warranty covers craftsmanship issues. We replace them only when they wear out, not regularly." },
    { q: "Will my teeth be damaged?", a: "Veneer prep removes only 0.3-0.5 mm of enamel — about the thickness of a fingernail. With proper bonding, your teeth stay strong and protected." },
  ],
};

export const Route = createFileRoute("/veneers")({
  head: () => ({
    meta: [
      { title: "Dental Veneers in Bangalore | Veneers Cost from ₹14,000 – Shine Ark Dental" },
      { name: "description", content: "Porcelain dental veneers in Bangalore at our RT Nagar clinic. Smile design, try-before-you-commit mock-up and minimal preparation. Veneers cost from ₹14,000 per tooth." },
      { name: "keywords", content: "porcelain veneers Bengaluru, veneers cost Bangalore, cosmetic dentist RT Nagar, smile makeover Bangalore, dental veneers Bengaluru, Lumineers Bangalore, hollywood smile" },
      { property: "og:title", content: "Dental Veneers in Bangalore | Veneers Cost from ₹14,000 – Shine Ark Dental" },
      { property: "og:description", content: "Porcelain dental veneers in Bangalore at our RT Nagar clinic. Smile design, try-before-you-commit mock-up and minimal preparation. Veneers cost from ₹14,000 per tooth." },
      { property: "og:url", content: absoluteUrl("/veneers") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/veneers") }],
    scripts: serviceJsonLd({ name: "Porcelain Veneers", description: DATA.intro, url: "/veneers", faqs: DATA.faqs, priceFrom: "14000" }).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  }),
  component: () => <ServiceDetailPage data={DATA} />,
});