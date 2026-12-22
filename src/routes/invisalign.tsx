import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import digitalScanImg from "@/assets/digital-scan.webp";
import { serviceJsonLd } from "@/lib/service-jsonld";
import { absoluteUrl } from "@/lib/site-config";

const DATA: ServiceDetail = {
  image: { src: digitalScanImg, alt: "3D digital intraoral scan at Shine Ark Dental — a comfortable scan without messy moulds, used to plan aligner treatment", width: 1200, height: 800 },
  eyebrow: "Clear aligners",
  title: "Invisalign",
  accent: "in RT Nagar, Bengaluru.",
  intro: "Straighten your smile discreetly with custom-fit clear aligners. We plan every case in 3D so you see the final result before you start.",
  priceFrom: "₹90,000",
  duration: "30-45 min",
  visits: "6-18 mo",
  benefits: [
    { title: "3D treatment preview", description: "Your 3D scan becomes a ClinCheck plan that shows how your teeth will move and the expected result, before aligners are ordered." },
    { title: "Digitally planned", description: "Every aligner case is planned on a 3D scan, so you see the expected result and timeline before you commit." },
    { title: "Virtually invisible", description: "Smooth, BPA-free SmartTrack aligners that almost no one will notice you're wearing." },
    { title: "Removable for meals", description: "Eat what you want. Just brush and pop them back in — no food restrictions." },
  ],
  process: [
    { step: "1", title: "Free consultation", description: "We take a 3D intraoral scan and photos, and confirm Invisalign is right for you, or tell you if braces or another aligner would suit you better." },
    { step: "2", title: "Custom 3D plan", description: "We design every movement of every tooth. You approve the final smile before aligners are ordered." },
    { step: "3", title: "Receive your aligners", description: "Wear each tray 20-22 hrs/day, switching every 1-2 weeks. Check-ins every 6-8 weeks." },
    { step: "4", title: "Retention", description: "Retainers hold your new smile in place. We show you how long to wear them." },
  ],
  includes: [
    "Consultation, photos and 3D intraoral scan",
    "Full Invisalign Comprehensive treatment",
    "All aligners and refinements",
    "Progress visits every 6-8 weeks",
    "Retainers at the end of treatment",
  ],
  faqs: [
    { q: "How long does Invisalign take?", a: "Most adult cases finish in 9-15 months. Minor cases (Invisalign Lite) can be done in as little as 6 months. We give you an exact timeline at your consult." },
    { q: "Does insurance cover it?", a: "Orthodontic treatment is rarely covered by Indian health policies, though some corporate OPD plans contribute. Send us your policy details and we will check, free. No-cost EMI over 3, 6 or 9 months is available either way." },
    { q: "Is it really invisible?", a: "Yes — the aligners are clear and form-fitting. In normal conversation, almost no one notices them." },
    { q: "What about payment plans?", a: "Yes — no-cost EMI over three, six or nine months on most debit and credit cards, plus an in-house instalment plan tied to your treatment stages." },
  ],
  related: [
    { label: "Clear aligners: all options & pricing", to: "/clear-aligners" },
    { label: "Braces", to: "/braces" },
    { label: "Teeth whitening", to: "/teeth-whitening" },
    { label: "Smile makeover", to: "/smile-makeover" },
  ],
};

export const Route = createFileRoute("/invisalign")({
  head: () => ({
    meta: [
      { title: "Invisalign in RT Nagar, Bengaluru | Shine Ark Dental" },
      { name: "description", content: "Discreet Invisalign treatment in RT Nagar, Bengaluru with 3D smile planning, clear aligners, and flexible payment options." },
      { name: "keywords", content: "Invisalign RT Nagar, clear aligners Bengaluru, invisible braces Bangalore, orthodontist RT Nagar, aligner treatment Bengaluru" },
      { property: "og:title", content: "Invisalign in RT Nagar, Bengaluru | Shine Ark Dental" },
      { property: "og:description", content: "Discreet Invisalign treatment in RT Nagar, Bengaluru with 3D smile planning, clear aligners, and flexible payment options." },
      { property: "og:url", content: absoluteUrl("/invisalign") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/invisalign") }],
    scripts: serviceJsonLd({ name: "Invisalign Clear Aligners", description: DATA.intro, url: "/invisalign", faqs: DATA.faqs, priceFrom: "90000" }).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  }),
  component: () => <ServiceDetailPage data={DATA} />,
});