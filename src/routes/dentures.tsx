import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Eat and smile with confidence",
  title: "Dentures",
  accent: "in RT Nagar that fit and feel right.",
  localName: "dentures",
  intro:
    "Missing several or all of your teeth makes eating, speaking and smiling harder. Well-made dentures restore all three. At Shine Ark Dental in RT Nagar we make complete dentures, partial dentures, flexible partials and implant-supported dentures, with careful measurements and try-ins so they fit comfortably.",
  visits: "4-5 visits",
  benefits: [
    { title: "Options for every situation", description: "Complete dentures, partial dentures, flexible (metal-free) partials and implant-supported dentures that snap in firmly." },
    { title: "Try before it's final", description: "You see and try a wax version of your new teeth, so we can adjust the look and bite before the denture is made." },
    { title: "Natural-looking teeth", description: "Tooth shade, shape and size are chosen to suit your face, not a one-size set." },
    { title: "Adjustments included", description: "New dentures usually need small adjustments in the first weeks. We schedule review visits so sore spots are fixed quickly." },
  ],
  process: [
    { step: "1", title: "Examination & planning", description: "We check your gums and remaining teeth, take X-rays and discuss which type of denture suits you." },
    { step: "2", title: "Impressions & bite", description: "Accurate impressions and bite records are taken so the denture fits your mouth." },
    { step: "3", title: "Wax try-in", description: "You try a wax model of the teeth to approve the appearance, speech and bite." },
    { step: "4", title: "Fitting & reviews", description: "The finished denture is fitted, with follow-up visits to adjust any pressure points." },
  ],
  includes: [
    "Examination and X-rays",
    "Impressions and bite records",
    "Wax try-in before the final denture",
    "Fitting and care instructions",
    "Follow-up adjustment visits",
  ],
  faqs: [
    { q: "How much do dentures cost in RT Nagar?", a: "The cost depends on the type — a partial denture, a full set, a flexible partial or an implant-supported denture — and the materials used. We give you a written estimate for each option at your consultation." },
    { q: "How long does it take to make dentures?", a: "Usually four to five visits over two to four weeks, covering impressions, bite records, a wax try-in and the final fitting." },
    { q: "Will dentures affect how I eat and talk?", a: "There is an adjustment period of a few weeks. Start with soft foods cut into small pieces, and read aloud to get used to speaking. Most people adapt well." },
    { q: "What are implant-supported dentures?", a: "A denture that clips onto two or more dental implants. It doesn't slip when you eat or speak, and is a popular upgrade for loose lower dentures." },
    { q: "How do I take care of my dentures?", a: "Remove and brush them daily, soak them overnight, and handle them over a towel or basin of water so they don't break if dropped. Come in for a check every year — the gums change shape over time." },
  ],
};

export const Route = createFileRoute("/dentures")({
  head: () =>
    serviceHead({
      path: "/dentures",
      title: "Dentures in RT Nagar, Bangalore | Complete, Partial & Implant Dentures – Shine Ark Dental",
      description: "Complete dentures, partial and flexible dentures, and implant-supported dentures in RT Nagar, Bengaluru. Wax try-in before the final fit and follow-up adjustments.",
      schemaName: "Dentures",
      faqs: DATA.faqs,
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
