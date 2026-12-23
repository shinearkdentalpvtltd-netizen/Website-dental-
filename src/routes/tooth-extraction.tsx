import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Including wisdom teeth",
  title: "Tooth Extraction",
  accent: "& wisdom tooth removal in RT Nagar, Bangalore",
  localName: "tooth extraction or wisdom tooth removal",
  intro:
    "When a tooth is too damaged to save, or a wisdom tooth is impacted and causing pain, a careful extraction brings relief. At Shine Ark Dental in RT Nagar we assess with an X-ray first, numb thoroughly, and remove teeth as gently as possible — then talk you through options to replace the gap.",
  priceFrom: "₹1,200",
  duration: "20-60 min",
  visits: "1 visit + review",
  benefits: [
    { title: "X-ray before every extraction", description: "We check the roots and nearby nerves first, so there are no surprises during the procedure." },
    { title: "Gentle, well-numbed technique", description: "Profound local anaesthesia and minimally traumatic instruments reduce discomfort and swelling." },
    { title: "Impacted wisdom teeth", description: "Partially erupted and impacted wisdom teeth are removed surgically, with clear aftercare instructions." },
    { title: "Plan for the gap", description: "If the tooth needs replacing, we explain implants, bridges and dentures before the extraction." },
  ],
  process: [
    { step: "1", title: "Examination & X-ray", description: "We confirm the tooth can't be saved and check root shape and position." },
    { step: "2", title: "Anaesthesia", description: "The area is fully numbed — you'll feel pressure, not pain." },
    { step: "3", title: "Removal", description: "The tooth is loosened and removed; surgical cases may need a few stitches." },
    { step: "4", title: "Aftercare & review", description: "You leave with written instructions and medicine, and we review healing a few days later." },
  ],
  includes: [
    "Examination and X-ray",
    "Local anaesthesia",
    "Extraction (simple or surgical)",
    "Stitches if needed",
    "Written aftercare instructions",
    "Review visit",
  ],
  faqs: [
    { q: "How much does tooth extraction cost in RT Nagar?", a: "A simple extraction at Shine Ark Dental starts from ₹1,200. Surgical or impacted wisdom tooth removal starts from ₹4,000, depending on how deeply the tooth is placed. We confirm the fee after the X-ray." },
    { q: "Does wisdom tooth removal hurt?", a: "The procedure itself is done under local anaesthesia, so you feel pressure rather than pain. Some swelling and soreness for 2–4 days is normal and is managed with prescribed medicine and cold compresses." },
    { q: "Should I remove my wisdom teeth if they don't hurt?", a: "Not always. Wisdom teeth that are fully erupted, healthy and easy to clean can stay. We recommend removal when they are impacted, decaying, causing gum infection or damaging the neighbouring tooth." },
    { q: "What should I eat after an extraction?", a: "Soft, cool foods for the first day — curd rice, idli, payasam, smoothies. Avoid hot drinks, spitting, straws and smoking for 24–48 hours so the clot can heal." },
  ],
};

export const Route = createFileRoute("/tooth-extraction")({
  head: () =>
    serviceHead({
      path: "/tooth-extraction",
      title: "Wisdom Tooth Removal & Tooth Extraction in Bangalore | Shine Ark Dental",
      description: "Gentle tooth extraction and wisdom tooth removal in RT Nagar, Bengaluru with X-ray assessment and clear aftercare. Extractions from ₹1,200. Same-day slots for pain.",
      schemaName: "Tooth Extraction",
      faqs: DATA.faqs,
      priceFrom: "1200",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
