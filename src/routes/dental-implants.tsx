import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { serviceJsonLd } from "@/lib/service-jsonld";
import { absoluteUrl } from "@/lib/site-config";

const DATA = {
  eyebrow: "Permanent tooth replacement",
  title: "Dental Implants",
  accent: "that feel like your own.",
  intro: "Replace a single tooth or a full arch with implants planned in 3D and placed with a digital surgical guide. Titanium-grade, biocompatible, built to last decades.",
  priceFrom: "₹30,000",
  duration: "60-90 min",
  visits: "2-4 over 3-6 mo",
  benefits: [
    { title: "Guided digital surgery", description: "CBCT-planned placement with a 3D-printed guide — accurate to a fraction of a millimeter." },
    { title: "Premium implant systems", description: "We use internationally certified implant systems with long-term clinical research behind them, and tell you the brand before treatment." },
    { title: "Same-day temporaries", description: "In most single-tooth cases you walk out with a natural-looking temporary the same day." },
    { title: "All-on-4 full-arch option", description: "Replace an entire arch with just four implants and a fixed bridge — usually in one day." },
  ],
  process: [
    { step: "1", title: "3D consultation", description: "We capture a low-dose CBCT scan, evaluate bone density and plan the optimal implant position digitally." },
    { step: "2", title: "Guided placement", description: "The implant is placed through a 3D-printed surgical guide under local anesthesia or IV sedation." },
    { step: "3", title: "Healing (osseointegration)", description: "The implant fuses with your jawbone over 3-4 months. You leave with a temporary in most cases." },
    { step: "4", title: "Final crown", description: "We attach a custom porcelain crown, perfectly color-matched to your natural teeth." },
  ],
  includes: [
    "Free implant consult + 3D CBCT scan",
    "Digital surgical guide",
    "Certified premium implant",
    "Custom abutment + porcelain crown",
    "All follow-up visits and bite adjustments",
    "5-year warranty on the restoration",
  ],
  faqs: [
    { q: "Does it hurt?", a: "Most patients report less discomfort than a tooth extraction. Local anesthesia, IV sedation, and a careful surgical protocol keep it manageable. Paracetamol or the medicine we prescribe usually covers the post-operative soreness." },
    { q: "How long do implants last?", a: "With good hygiene, the implant itself often lasts a lifetime. The crown on top is typically replaced every 15-20 years." },
    { q: "Am I a candidate?", a: "Most healthy adults are. We screen for bone density and gum health at your consult. When bone is insufficient we can graft or use zygomatic implants." },
    { q: "Are implants covered by insurance?", a: "Implants are usually paid out of pocket in India, though some corporate OPD plans and cashless approvals contribute towards the surgical component. We check your policy free, and offer no-cost EMI on the balance." },
  ],
};

export const Route = createFileRoute("/dental-implants")({
  head: () => ({
    meta: [
      { title: "Dental Implants in RT Nagar, Bangalore | Tooth Implant Cost – Shine Ark Dental" },
      { name: "description", content: "Dental implants in RT Nagar, Bengaluru for single teeth and full-arch restoration with digital planning, premium implant systems, and expert care." },
      { name: "keywords", content: "dental implants RT Nagar, implant dentist Bengaluru, All-on-4 Bangalore, tooth implant RT Nagar, implant treatment Bengaluru" },
      { property: "og:title", content: "Dental Implants in RT Nagar, Bengaluru | Shine Ark Dental" },
      { property: "og:description", content: "Dental implants in RT Nagar, Bengaluru for single teeth and full-arch restoration with digital planning, premium implant systems, and expert care." },
      { property: "og:url", content: absoluteUrl("/dental-implants") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/dental-implants") }],
    scripts: serviceJsonLd({ name: "Dental Implants", description: DATA.intro, url: "/dental-implants", faqs: DATA.faqs, priceFrom: "30000" }).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  }),
  component: () => <ServiceDetailPage data={DATA} />,
});