import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import digitalScanImg from "@/assets/digital-scan.webp";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  image: { src: digitalScanImg, alt: "3D digital intraoral scan at Shine Ark Dental — a comfortable scan without messy moulds, used to plan orthodontic treatment", width: 1200, height: 800 },
  eyebrow: "Orthodontics for teens & adults",
  title: "Braces Treatment",
  shortName: "Braces",
  accent: "in RT Nagar, Bangalore",
  localName: "braces",
  intro:
    "Crowded, gapped or protruding teeth and bite problems can be corrected at any age. At Shine Ark Dental in RT Nagar we offer metal braces, tooth-coloured ceramic braces and clear aligners, and help you choose the option that fits your teeth, budget and lifestyle.",
  priceFrom: "₹30,000",
  duration: "Monthly reviews",
  visits: "12-24 months",
  benefits: [
    { title: "Every option under one roof", description: "Metal braces, ceramic braces and clear aligners — compared honestly on cost, visibility and treatment time." },
    { title: "Planned with digital records", description: "Photos, X-rays and scans let us show you the plan and expected timeline before you start." },
    { title: "No-cost EMI", description: "Spread the cost of braces over 3, 6 or 9 months on most debit and credit cards." },
    { title: "Retainers to keep the result", description: "Braces are only half the job. We fit retainers and review you after treatment so teeth stay straight." },
  ],
  process: [
    { step: "1", title: "Orthodontic consultation", description: "We examine your teeth, bite and jaw, take photos and X-rays, and explain your options and costs." },
    { step: "2", title: "Fitting the braces", description: "Brackets are bonded to the teeth and the wire is placed — a painless appointment of about an hour." },
    { step: "3", title: "Monthly adjustments", description: "Short review visits every 4–6 weeks gradually move the teeth into position." },
    { step: "4", title: "Retainers", description: "Once the teeth are aligned, braces come off and retainers hold the new position." },
  ],
  includes: [
    "Orthodontic records: photos and X-rays",
    "Brackets, wires and all adjustment visits",
    "Emergency repairs for loose brackets",
    "Removal and polishing",
    "Retainers at the end of treatment",
  ],
  related: [
    { label: "Braces cost in Bangalore", to: "/blog/braces-cost-bangalore" },
  ],
  faqs: [
    { q: "What is the cost of braces in RT Nagar, Bangalore?", a: "Metal braces at Shine Ark Dental start from ₹30,000. Ceramic braces cost more, and clear aligners start from ₹90,000. The final fee depends on how complex your case is — we give you a written estimate at the consultation." },
    { q: "What is the right age for braces?", a: "An orthodontic check around age 7–8 helps spot problems early, and most children start braces between 11 and 14. Adults can have braces at any age as long as the gums are healthy." },
    { q: "Do braces hurt?", a: "Fitting braces doesn't hurt. Teeth feel tender for a few days after fitting and after adjustments, which settles with soft food and mild pain relief." },
    { q: "Braces or clear aligners — which is better?", a: "Both straighten teeth well. Braces handle complex cases and cost less; aligners are nearly invisible and removable but need to be worn 20–22 hours a day. We'll recommend what suits your teeth." },
    { q: "How long does braces treatment take?", a: "Most cases take 12 to 24 months, depending on the amount of movement needed and how regularly appointments are kept." },
  ],
};

export const Route = createFileRoute("/braces")({
  head: () =>
    serviceHead({
      path: "/braces",
      title: "Braces Treatment in Bangalore | Braces Cost from ₹30,000 – Shine Ark Dental",
      description: "Braces treatment in Bangalore for teens and adults at our RT Nagar clinic — metal, ceramic and clear aligners with no-cost EMI. Braces from ₹30,000. Book an orthodontic consultation.",
      schemaName: "Orthodontic Braces",
      faqs: DATA.faqs,
      priceFrom: "30000",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
