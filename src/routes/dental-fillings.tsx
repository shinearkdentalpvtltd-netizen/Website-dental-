import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Fix cavities early",
  title: "Tooth-Coloured Fillings",
  accent: "in RT Nagar, done in one visit.",
  localName: "tooth-coloured fillings",
  intro:
    "A small cavity is quick and inexpensive to fix. Left alone, it grows until the tooth needs a root canal or a crown. At Shine Ark Dental in RT Nagar we repair decayed, chipped or worn teeth with tooth-coloured composite fillings that bond to the tooth and blend in — usually in a single visit.",
  priceFrom: "₹1,200",
  duration: "30-45 min",
  visits: "1 visit",
  benefits: [
    { title: "Matches your tooth", description: "Composite is shaded to your natural tooth colour, so fillings on front and back teeth are hard to spot." },
    { title: "Keeps more natural tooth", description: "Bonded fillings need less drilling than older silver fillings, preserving healthy tooth structure." },
    { title: "Done in one sitting", description: "Most fillings are placed, set and polished in a single appointment — you can eat normally the same day." },
    { title: "Old fillings replaced", description: "Cracked, leaking or dark old fillings can be replaced with tooth-coloured material." },
  ],
  process: [
    { step: "1", title: "Check & X-ray", description: "We find the cavity and check its depth on an X-ray, so we know whether a filling is enough." },
    { step: "2", title: "Numbing (if needed)", description: "Small, shallow fillings may not need it. Deeper ones are numbed so you stay comfortable." },
    { step: "3", title: "Remove decay & bond", description: "Decay is removed, the tooth is prepared and composite is layered in and hardened with a curing light." },
    { step: "4", title: "Shape & polish", description: "We adjust your bite and polish the filling so it feels smooth and natural." },
  ],
  includes: [
    "Examination and X-ray where needed",
    "Local anaesthesia if needed",
    "Shade-matched composite filling",
    "Bite adjustment and polishing",
  ],
  faqs: [
    { q: "How much does a tooth filling cost in RT Nagar?", a: "A tooth-coloured filling at Shine Ark Dental starts from ₹1,200 for a single surface. Larger fillings that cover more of the tooth cost more; we confirm the fee before we start." },
    { q: "Does getting a filling hurt?", a: "Most patients feel little or nothing. Shallow fillings often need no anaesthesia, and deeper ones are numbed first." },
    { q: "How long do composite fillings last?", a: "With good brushing, flossing and regular check-ups, composite fillings commonly last many years. Grinding your teeth or frequent sugary snacks shortens their life." },
    { q: "Do I need a filling or a root canal?", a: "If decay has not reached the nerve, a filling is usually enough. Lingering pain, night pain or swelling suggest the nerve is involved and a root canal may be needed. An X-ray tells us which." },
    { q: "Can I eat after a filling?", a: "Yes. Composite fillings are hardened with a light before you leave. If you were numbed, wait until the numbness wears off so you don't bite your cheek." },
  ],
};

export const Route = createFileRoute("/dental-fillings")({
  head: () =>
    serviceHead({
      path: "/dental-fillings",
      title: "Dental Fillings in Bangalore | Tooth-Coloured Filling Cost from ₹1,200 – Shine Ark Dental",
      description: "Tooth-coloured composite fillings for cavities, chipped and worn teeth in RT Nagar, Bengaluru. Single-visit fillings from ₹1,200. Same-week appointments.",
      schemaName: "Tooth-Coloured Composite Filling",
      faqs: DATA.faqs,
      priceFrom: "1200",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
