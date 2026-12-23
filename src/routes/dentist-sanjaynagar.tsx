import { createFileRoute } from "@tanstack/react-router";
import { AreaPage, areaHead, type Area } from "@/components/AreaPage";

const AREA: Area = {
  name: "Sanjaynagar",
  path: "/dentist-sanjaynagar",
  intro:
    "Shine Ark Dental is a short drive from Sanjaynagar, in RT Nagar on Dinnur Main Road. If you live in Sanjaynagar or around New BEL Road, it's an easy trip for Invisalign, dental implants, smile makeovers and family dentistry, with a gum and implant specialist leading treatment.",
  gettingHere: [
    "The clinic is on Dinnur Main Road, RT Nagar, opposite Nandini Mother Dairy, on the 3rd floor.",
    "From Sanjaynagar, head towards RT Nagar and Dinnur Main Road; the Google Maps link below gives the quickest route for current traffic.",
    "Sunday evening appointments (6:00–9:30 PM) suit patients who are busy during the week.",
  ],
  faqs: [
    { q: "Do you offer Invisalign near Sanjaynagar?", a: "Yes. Invisalign starts from ₹90,000 at our RT Nagar clinic, with a 3D scan and a ClinCheck preview of your result before you decide. No-cost EMI is available." },
    { q: "Can you help with bleeding gums?", a: "Yes. Dr. Allan Jebaseeli is an MDS in Periodontology, the gum specialty, so gum treatment from deep cleaning to gum surgery is done in-house." },
  ],
};

export const Route = createFileRoute("/dentist-sanjaynagar")({
  head: () => areaHead(AREA),
  component: () => <AreaPage area={AREA} />,
});
