import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Save the tooth, stop the pain",
  title: "Root Canal Treatment",
  accent: "in RT Nagar, Bangalore",
  localName: "root canal treatment",
  intro:
    "Severe toothache, sensitivity that lingers, or swelling near a tooth usually means the nerve inside is infected. A root canal (RCT) removes the infection and keeps your natural tooth. At Shine Ark Dental in RT Nagar, Dr. Allan Jebaseeli MDS uses rotary instruments, apex locators and digital X-rays so most root canals are completed comfortably in one or two visits.",
  priceFrom: "₹4,500",
  duration: "45-90 min",
  visits: "1-2 visits",
  benefits: [
    { title: "Painless with modern anaesthesia", description: "Profound local anaesthesia and gentle technique — most patients say it feels like a long filling, not the root canal they feared." },
    { title: "Single-visit RCT when possible", description: "Rotary files and electronic apex locators let us clean and seal many teeth in a single appointment, so you miss less work." },
    { title: "Digital X-rays, less radiation", description: "Digital radiographs at each stage confirm the canals are fully cleaned and sealed before we finish." },
    { title: "Crown on the same plan", description: "Back teeth usually need a crown after RCT. We plan it upfront with a written cost, so there are no surprises." },
  ],
  process: [
    { step: "1", title: "Diagnosis & X-ray", description: "We confirm which tooth is causing pain, check the nerve and take a digital X-ray to see the root shape." },
    { step: "2", title: "Numbing & cleaning", description: "The tooth is numbed and isolated. Infected pulp is removed and the canals are shaped and disinfected." },
    { step: "3", title: "Sealing", description: "Canals are filled with biocompatible material and sealed to stop re-infection." },
    { step: "4", title: "Crown or filling", description: "We rebuild the tooth with a filling or a crown (metal-ceramic or zirconia) so it can chew normally again." },
  ],
  includes: [
    "Examination and diagnostic digital X-rays",
    "Local anaesthesia",
    "Rotary canal cleaning and sealing",
    "Temporary filling between visits",
    "Post-treatment review",
    "Written estimate for the crown, if needed",
  ],
  related: [
    { label: "Root canal cost in Bangalore", to: "/blog/root-canal-cost-bangalore" },
  ],
  faqs: [
    { q: "How much does a root canal cost in RT Nagar?", a: "At Shine Ark Dental a root canal starts from ₹4,500 for a front tooth and from ₹7,000 for a molar. A crown, if needed, is extra — from ₹6,000 for metal-ceramic and ₹12,000 for zirconia. You receive a written estimate after the X-ray." },
    { q: "Is root canal treatment painful?", a: "With modern anaesthesia, most patients feel pressure but not pain. The toothache you came in with usually goes away after the first visit. Mild soreness for 2–3 days is normal and settles with the medicine we prescribe." },
    { q: "Can a root canal be done in one visit?", a: "Often, yes. If the infection is controlled and the canals are straightforward, we complete the root canal in a single appointment. Teeth with swelling or curved canals may need two visits." },
    { q: "Do I need a crown after a root canal?", a: "Molars and premolars usually do, because the tooth becomes more brittle after treatment. Front teeth can often be restored with a filling. We'll tell you which applies to your tooth." },
    { q: "What happens if I delay a root canal?", a: "The infection can spread into the bone, cause an abscess and facial swelling, and the tooth may become impossible to save. If you have pain, call us — we keep same-day emergency slots." },
  ],
};

export const Route = createFileRoute("/root-canal")({
  head: () =>
    serviceHead({
      path: "/root-canal",
      title: "Root Canal Treatment in Bangalore | Root Canal Cost from ₹4,500 – Shine Ark Dental",
      description: "Painless root canal treatment in Bangalore at our RT Nagar clinic. Single-visit RCT, digital X-rays and crowns by Dr. Allan Jebaseeli MDS. RCT from ₹4,500. Same-day appointments.",
      schemaName: "Root Canal Treatment",
      faqs: DATA.faqs,
      priceFrom: "4500",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
