import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Bleeding gums? Loose teeth?",
  title: "Gum Treatment",
  accent: "in RT Nagar, before it costs you teeth.",
  localName: "gum treatment",
  intro:
    "Gums that bleed when you brush, bad breath that won't go away, receding gums or teeth that feel loose are signs of gum disease (gingivitis or periodontitis). Caught early, it is very treatable. At Shine Ark Dental in RT Nagar we measure your gum pockets, explain what we find, and treat with deep cleaning and a clear home-care plan.",
  priceFrom: "₹2,500",
  duration: "45-60 min",
  visits: "2-4 visits",
  benefits: [
    { title: "Measured, not guessed", description: "We chart the depth of the gum pocket around every tooth, so you can see where the disease is and track it getting better." },
    { title: "Deep cleaning under anaesthesia", description: "Scaling and root planing removes hardened tartar below the gumline. The area is numbed, so it is comfortable." },
    { title: "Saves teeth long-term", description: "Gum disease is the most common reason adults lose teeth. Treating it protects your teeth, crowns and implants." },
    { title: "A plan you can keep up", description: "We show you exactly how to clean between teeth and set a maintenance interval that suits your gums." },
  ],
  process: [
    { step: "1", title: "Gum check & X-rays", description: "We measure pocket depths, check bleeding and mobility, and take X-rays to look at the bone around the teeth." },
    { step: "2", title: "Deep cleaning", description: "Scaling and root planing, usually one or two quadrants (quarters of the mouth) per visit, under local anaesthesia." },
    { step: "3", title: "Re-evaluation", description: "After 4–6 weeks we measure again to confirm the gums have tightened and bleeding has stopped." },
    { step: "4", title: "Maintenance", description: "Regular professional cleanings, typically every 3–4 months, keep the disease from coming back." },
  ],
  includes: [
    "Full gum (periodontal) charting",
    "Diagnostic X-rays where needed",
    "Local anaesthesia for deep cleaning",
    "Scaling and root planing",
    "Home-care demonstration",
    "Re-evaluation visit",
  ],
  faqs: [
    { q: "How much does gum treatment cost in RT Nagar?", a: "Deep cleaning (scaling and root planing) at Shine Ark Dental is ₹2,500 per quadrant. A routine scaling and polishing for healthy gums is ₹1,500. We tell you how many quadrants need treatment after the gum check." },
    { q: "Why do my gums bleed when I brush?", a: "Bleeding is usually a sign of inflammation caused by plaque and tartar at the gumline. It is not normal and should not be ignored — it is the earliest, most reversible stage of gum disease." },
    { q: "Is deep cleaning painful?", a: "The area is numbed, so you feel pressure and vibration rather than pain. Gums can be a little tender for a day or two afterwards." },
    { q: "Can loose teeth become firm again?", a: "Teeth loosened by inflamed gums often firm up once the infection is controlled. Where bone has been lost, the tooth may stay slightly mobile, but treatment stops it getting worse." },
    { q: "Is gum disease linked to diabetes?", a: "Yes. Gum disease and diabetes affect each other — uncontrolled sugars make gum disease worse, and treating gum disease can help sugar control. Tell us if you are diabetic so we can plan accordingly." },
  ],
};

export const Route = createFileRoute("/gum-treatment")({
  head: () =>
    serviceHead({
      path: "/gum-treatment",
      title: "Gum Treatment in RT Nagar, Bangalore | Bleeding Gums & Deep Cleaning – Shine Ark Dental",
      description: "Treatment for bleeding gums, gum disease and loose teeth in RT Nagar, Bengaluru. Gum charting, deep cleaning (scaling & root planing) from ₹2,500 per quadrant.",
      schemaName: "Periodontal (Gum) Treatment",
      faqs: DATA.faqs,
      priceFrom: "2500",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
