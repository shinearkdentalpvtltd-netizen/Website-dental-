import { createFileRoute } from "@tanstack/react-router";
import { AreaPage, areaHead, type Area } from "@/components/AreaPage";

const AREA: Area = {
  name: "Dinnur",
  path: "/dentist-dinnur",
  intro:
    "Shine Ark Dental is right here in Dinnur, on Dinnur Main Road opposite Nandini Mother Dairy, in Ex-Servicemen Colony. If you live in Dinnur, your dentist is a few minutes from home, for everything from cleanings and fillings to Invisalign, implants and children's dentistry.",
  gettingHere: [
    "We're on the 3rd floor at 21, Dinnur Main Road, opposite Nandini Mother Dairy, Ex-Servicemen Colony.",
    "Most Dinnur residents can walk or take a short auto ride.",
    "If you need any help reaching the 3rd floor, tell us when you book and we'll be ready for you.",
  ],
  faqs: [
    { q: "Where exactly is the clinic in Dinnur?", a: "3rd Floor, 21, Dinnur Main Road, opposite Nandini Mother Dairy, Ex-Servicemen Colony, Dinnur, RT Nagar, Bengaluru 560032." },
    { q: "Do you see children from Dinnur schools?", a: "Yes. We see children for check-ups, cleanings, fillings and fluoride, and we keep visits short and gentle. Evening and Saturday slots fit around school hours." },
  ],
};

export const Route = createFileRoute("/dentist-dinnur")({
  head: () => areaHead(AREA),
  component: () => <AreaPage area={AREA} />,
});
