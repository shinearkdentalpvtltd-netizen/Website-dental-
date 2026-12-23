import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Many problems, one plan",
  title: "Full Mouth Rehabilitation",
  accent: "in RT Nagar, planned step by step.",
  localName: "full mouth rehabilitation",
  intro:
    "When several teeth are missing, broken, worn down or failing, fixing them one at a time rarely works. Full mouth rehabilitation brings your bite, comfort and appearance back together with one coordinated plan — combining treatments such as root canals, crowns, bridges, implants and dentures. At Shine Ark Dental in RT Nagar, Dr. Allan Jebaseeli MDS plans the whole mouth first, then treats in clear stages.",
  visits: "Staged plan",
  benefits: [
    { title: "A plan for the whole mouth", description: "We look at every tooth, your gums and your bite before recommending anything, so each step supports the next." },
    { title: "Staged to suit your budget", description: "Urgent problems are treated first. The rest can be phased over months, with a written cost for each stage." },
    { title: "Fixed or removable options", description: "Depending on your bone, health and budget: crowns and bridges, implant-supported fixed teeth, or implant-retained dentures." },
    { title: "Bite and comfort, not just looks", description: "Worn and collapsed bites can cause jaw pain and headaches. Restoring the correct bite height is part of the plan." },
  ],
  process: [
    { step: "1", title: "Complete assessment", description: "Examination, X-rays, gum charting, bite analysis and photographs of your teeth and smile." },
    { step: "2", title: "Written treatment plan", description: "We explain the options, what each involves and costs, and the order we recommend — you decide." },
    { step: "3", title: "Foundation work", description: "Infection, decay and gum disease are treated first, so the final teeth sit on a healthy base." },
    { step: "4", title: "Final restorations", description: "Crowns, bridges, implants or dentures are placed in stages, with temporaries so you are never without teeth." },
  ],
  includes: [
    "Full examination, X-rays and gum charting",
    "Bite (occlusion) assessment",
    "Written, staged treatment plan with costs",
    "Temporary teeth between stages where needed",
    "Review visits after completion",
  ],
  faqs: [
    { q: "How much does full mouth rehabilitation cost in Bangalore?", a: "It depends entirely on what your mouth needs — it can range from a set of crowns to implant-supported fixed teeth. At Shine Ark Dental, implant-supported full-arch fixed teeth start from ₹2,75,000 per arch. You get a written, itemised estimate after the assessment." },
    { q: "Who needs full mouth rehabilitation?", a: "People with many missing or broken teeth, teeth badly worn from grinding or acid, failing old dental work, or a collapsed bite causing jaw pain." },
    { q: "How long does it take?", a: "Simple cases can be completed in a few weeks. Plans involving implants usually take three to six months because the implants need time to bond with the bone." },
    { q: "Can it be done in stages?", a: "Yes. We treat pain and infection first, then phase the rest over a timeline that suits you, with a cost for each stage." },
    { q: "Will I be without teeth during treatment?", a: "We plan temporary crowns, bridges or dentures so you can eat and smile throughout treatment." },
  ],
};

export const Route = createFileRoute("/full-mouth-rehabilitation")({
  head: () =>
    serviceHead({
      path: "/full-mouth-rehabilitation",
      title: "Full Mouth Rehabilitation in Bangalore | Full Mouth Restoration – Shine Ark Dental",
      description: "Full mouth rehabilitation in RT Nagar, Bengaluru for multiple missing, broken or worn teeth. Staged plans with crowns, bridges, implants or dentures by Dr. Allan Jebaseeli MDS.",
      schemaName: "Full Mouth Rehabilitation",
      faqs: DATA.faqs,
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
