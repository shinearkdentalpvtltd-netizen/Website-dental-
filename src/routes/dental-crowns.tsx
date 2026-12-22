import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Caps, crowns & bridges",
  title: "Dental Crowns & Bridges",
  accent: "in RT Nagar that look natural.",
  localName: "dental crowns or bridges",
  intro:
    "A crown (cap) protects a weak, broken or root-canal-treated tooth; a bridge replaces a missing tooth by joining to the teeth on either side. Shine Ark Dental in RT Nagar offers metal-ceramic, zirconia and all-ceramic crowns, shade-matched to your natural teeth.",
  priceFrom: "₹6,000",
  duration: "45-60 min",
  visits: "2 visits",
  benefits: [
    { title: "Choice of materials", description: "Metal-ceramic for strength and value, zirconia for strength with a natural look, all-ceramic for front teeth." },
    { title: "Accurate fit", description: "Precise impressions and a trial fit help the crown sit comfortably and seal properly." },
    { title: "Shade-matched", description: "We match the colour and shape to your surrounding teeth, so the crown blends in." },
    { title: "Temporary crown in between", description: "You leave the first visit with a temporary crown, so you're never without a tooth." },
  ],
  process: [
    { step: "1", title: "Assessment", description: "We examine the tooth, take an X-ray and explain crown or bridge options with costs." },
    { step: "2", title: "Preparation", description: "The tooth is shaped under local anaesthesia, an impression is taken and a temporary crown is fitted." },
    { step: "3", title: "Lab fabrication", description: "Your crown or bridge is made to the impression and chosen shade." },
    { step: "4", title: "Fitting", description: "We check fit, bite and colour, then cement the final crown." },
  ],
  includes: [
    "Examination and X-ray",
    "Tooth preparation under anaesthesia",
    "Impressions and shade selection",
    "Temporary crown",
    "Final crown or bridge and bite adjustment",
  ],
  faqs: [
    { q: "What is the cost of a dental crown in RT Nagar?", a: "At Shine Ark Dental, a metal-ceramic (PFM) crown starts from ₹6,000 and a zirconia crown from ₹12,000. A bridge is priced per unit. You get a written estimate before treatment." },
    { q: "Which crown is best — metal-ceramic or zirconia?", a: "Zirconia is very strong, metal-free and looks more natural, so it's popular for both front and back teeth. Metal-ceramic is a reliable, more affordable option for back teeth. We'll suggest what suits your bite and budget." },
    { q: "How long do crowns last?", a: "With good brushing, flossing and regular check-ups, crowns commonly last 10–15 years or more." },
    { q: "Bridge or implant for a missing tooth?", a: "A bridge is quicker and doesn't need surgery, but it involves shaping the neighbouring teeth. An implant replaces the tooth on its own without touching the adjacent teeth. We'll compare both for your situation." },
  ],
};

export const Route = createFileRoute("/dental-crowns")({
  head: () =>
    serviceHead({
      path: "/dental-crowns",
      title: "Dental Crowns & Bridges in RT Nagar, Bangalore | Zirconia Caps – Shine Ark Dental",
      description: "Dental crowns and bridges in RT Nagar, Bengaluru — metal-ceramic, zirconia and all-ceramic caps, shade-matched. Crowns from ₹6,000. Book a consultation.",
      schemaName: "Dental Crowns and Bridges",
      faqs: DATA.faqs,
      priceFrom: "6000",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
