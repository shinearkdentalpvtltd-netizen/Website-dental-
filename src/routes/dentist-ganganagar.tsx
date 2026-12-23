import { createFileRoute } from "@tanstack/react-router";
import { AreaPage, areaHead, type Area } from "@/components/AreaPage";

const AREA: Area = {
  name: "Ganganagar",
  path: "/dentist-ganganagar",
  intro:
    "Shine Ark Dental is in RT Nagar, next door to Ganganagar, on Dinnur Main Road. It's close enough for Ganganagar families to come for regular cleanings, root canal treatment, braces for teenagers, Invisalign for adults and dental implants, with clear written costs before treatment starts.",
  gettingHere: [
    "The clinic is on Dinnur Main Road, RT Nagar, opposite Nandini Mother Dairy, on the 3rd floor.",
    "Ganganagar borders RT Nagar, so it's a short drive or auto ride; use the Google Maps link below for the quickest route.",
    "Call or WhatsApp before you leave if you're coming for an emergency, and we'll be ready.",
  ],
  faqs: [
    { q: "Is Shine Ark Dental close to Ganganagar?", a: "Yes. Ganganagar borders RT Nagar, and the clinic on Dinnur Main Road is a short drive or auto ride away." },
    { q: "Do you offer braces for teenagers from Ganganagar?", a: "Yes. Metal and ceramic braces start from ₹30,000, and clear aligners are an option for older teens who will wear them consistently." },
  ],
};

export const Route = createFileRoute("/dentist-ganganagar")({
  head: () => areaHead(AREA),
  component: () => <AreaPage area={AREA} />,
});
