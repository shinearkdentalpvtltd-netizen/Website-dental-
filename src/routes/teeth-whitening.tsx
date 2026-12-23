import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { serviceJsonLd } from "@/lib/service-jsonld";
import { absoluteUrl } from "@/lib/site-config";

const DATA = {
  eyebrow: "Brighter in one visit",
  title: "Teeth Whitening",
  accent: "in RT Nagar, Bangalore",
  intro: "Professional in-office whitening that lifts your teeth 4-8 shades in under an hour — using a desensitizing protocol so you barely feel a thing.",
  priceFrom: "₹12,000",
  duration: "60 min",
  visits: "1",
  benefits: [
    { title: "4-8 shades brighter", description: "Visible results in a single 60-minute appointment. Stable, real whitening — not a filter." },
    { title: "Low sensitivity protocol", description: "Pre and post desensitizing gel + cheek/gum isolation. Most patients report zero discomfort." },
    { title: "Safe for enamel", description: "FDA-approved peroxide gel, dentist-supervised. Far safer than long-term OTC whitening strips." },
    { title: "Take-home top-ups", description: "Includes a custom take-home kit so you can refresh whenever needed — no extra appointment required." },
  ],
  process: [
    { step: "1", title: "Quick check-up", description: "We confirm your teeth and gums are healthy enough to whiten safely. Cavities or gum issues are treated first." },
    { step: "2", title: "Isolation & shade record", description: "We protect your gums and lips, then record your starting shade for a before/after comparison." },
    { step: "3", title: "Three 15-min cycles", description: "Professional-strength whitening gel applied in three short cycles. You can listen to music or watch Netflix." },
    { step: "4", title: "Custom take-home kit", description: "Receive impression-fit trays + maintenance gel to keep your smile bright for years." },
  ],
  includes: [
    "Free pre-whitening exam",
    "In-office Zoom-grade whitening",
    "Pre + post desensitizing treatment",
    "Before/after shade photos",
    "Custom take-home top-up trays",
    "30-day touch-up promise",
  ],
  related: [
    { label: "Teeth whitening cost in Bangalore", to: "/blog/teeth-whitening-cost-bangalore" },
  ],
  faqs: [
    { q: "How long does it last?", a: "1-3 years on average. Coffee, tea, red wine and smoking will shorten that — but your take-home kit lets you top up whenever needed." },
    { q: "Does it hurt?", a: "Our protocol uses pre- and post-treatment desensitizing gels. About 80% of patients report zero sensitivity. Mild zing for 24 hrs is the most common side effect." },
    { q: "Will it damage my enamel?", a: "No. Dentist-supervised whitening uses controlled concentrations and isolation. The peer-reviewed evidence shows no enamel damage when done correctly." },
    { q: "Will my crowns / veneers whiten?", a: "No — crowns and veneers don't change color. We always recommend whitening before any cosmetic work so your restorations are matched to your new shade." },
  ],
};

export const Route = createFileRoute("/teeth-whitening")({
  head: () => ({
    meta: [
      { title: "Teeth Whitening in Bangalore | Whitening Cost from ₹12,000 – Shine Ark Dental" },
      { name: "description", content: "Professional teeth whitening in Bangalore at our RT Nagar clinic. In-clinic whitening from ₹12,000 and take-home kits from ₹7,000, with a gentle, low-sensitivity protocol." },
      { name: "keywords", content: "teeth whitening RT Nagar, in-office whitening Bengaluru, smile brightening Bangalore, dentist whitening RT Nagar" },
      { property: "og:title", content: "Teeth Whitening in Bangalore | Whitening Cost from ₹12,000 – Shine Ark Dental" },
      { property: "og:description", content: "Professional teeth whitening in Bangalore at our RT Nagar clinic. In-clinic whitening from ₹12,000 and take-home kits from ₹7,000, with a gentle, low-sensitivity protocol." },
      { property: "og:url", content: absoluteUrl("/teeth-whitening") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/teeth-whitening") }],
    scripts: serviceJsonLd({ name: "Professional Teeth Whitening", description: DATA.intro, url: "/teeth-whitening", faqs: DATA.faqs, priceFrom: "12000" }).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  }),
  component: () => <ServiceDetailPage data={DATA} />,
});