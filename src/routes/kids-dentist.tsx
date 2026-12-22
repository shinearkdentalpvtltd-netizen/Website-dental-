import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Pediatric dentistry",
  title: "Kids Dentist",
  accent: "in RT Nagar that children like visiting.",
  localName: "a kids dentist",
  intro:
    "Good habits start early. Shine Ark Dental sees children from their first tooth onward — check-ups, cleanings, fluoride, fissure sealants, fillings for milk teeth and gentle treatment for toothache — in a calm, unhurried setting where parents can stay in the room.",
  priceFrom: "₹1,000",
  duration: "30-45 min",
  visits: "Every 6 months",
  benefits: [
    { title: "Gentle, tell-show-do approach", description: "We explain each step in child-friendly language and show the instruments before using them, so visits feel safe." },
    { title: "Prevention first", description: "Fluoride varnish and fissure sealants protect new teeth from cavities — the cheapest dental treatment there is." },
    { title: "Parents in the room", description: "You can stay with your child throughout. We also coach you on brushing, diet and thumb-sucking habits." },
    { title: "Early orthodontic check", description: "We watch jaw growth and spacing so crooked teeth or bite problems are caught early." },
  ],
  process: [
    { step: "1", title: "Friendly first visit", description: "A relaxed look at the teeth and gums, with time to get comfortable in the chair." },
    { step: "2", title: "Cleaning & prevention", description: "Gentle cleaning, fluoride varnish and sealants where needed." },
    { step: "3", title: "Treatment if needed", description: "Fillings, pulp treatment for milk teeth or extractions — done patiently and with parents informed at every step." },
    { step: "4", title: "Six-monthly reviews", description: "Regular check-ups keep small problems small as permanent teeth come in." },
  ],
  includes: [
    "Examination and growth check",
    "Gentle cleaning",
    "Brushing and diet guidance for parents",
    "Fluoride varnish (where recommended)",
    "Reminder for the next review",
  ],
  faqs: [
    { q: "When should my child first see a dentist?", a: "By their first birthday or within six months of the first tooth appearing. Early visits are short and mostly about getting comfortable and checking for early decay." },
    { q: "Do milk teeth really need fillings?", a: "Yes. Milk teeth hold space for permanent teeth and help children eat and speak. Untreated decay can cause pain, infection and crooked permanent teeth." },
    { q: "How much does a child's dental check-up cost?", a: "A child's cleaning and check-up at Shine Ark Dental starts from ₹1,000. We tell you the cost of any further treatment before we begin." },
    { q: "My child is scared of the dentist. What do you do?", a: "We go slowly, explain everything, keep parents in the room and never force treatment. Many anxious children are comfortable after one or two short visits." },
  ],
};

export const Route = createFileRoute("/kids-dentist")({
  head: () =>
    serviceHead({
      path: "/kids-dentist",
      title: "Kids Dentist in RT Nagar, Bangalore | Child Dental Care – Shine Ark Dental",
      description: "Gentle pediatric dentist in RT Nagar, Bengaluru. Check-ups, cleanings, fluoride, sealants and fillings for children, with parents in the room. Book your child's visit.",
      schemaName: "Pediatric Dentistry",
      faqs: DATA.faqs,
      priceFrom: "1000",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
