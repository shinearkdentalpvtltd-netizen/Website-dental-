import { createFileRoute } from "@tanstack/react-router";
import { AreaPage, areaHead, type Area } from "@/components/AreaPage";

const AREA: Area = {
  name: "Hebbal",
  path: "/dentist-hebbal",
  intro:
    "Live or work in Hebbal? Shine Ark Dental is a short drive away in neighbouring RT Nagar, on Dinnur Main Road. It's a convenient choice if you live in Hebbal or work around Manyata Tech Park and Outer Ring Road, for Invisalign, dental implants, root canal treatment and routine check-ups, with evening appointments after work.",
  gettingHere: [
    "The clinic is on Dinnur Main Road, RT Nagar, opposite Nandini Mother Dairy, on the 3rd floor.",
    "From Hebbal, head into RT Nagar towards Dinnur Main Road; the Google Maps link below gives the quickest route for current traffic.",
    "Evening appointments run until 9:30 PM Monday to Saturday, so you can come after work.",
  ],
  faqs: [
    { q: "Can I come after office hours from Hebbal or Manyata?", a: "Yes. The evening session runs 5:00–9:30 PM Monday to Saturday, and 6:00–9:30 PM on Sunday, so you can come after work from Hebbal or Manyata Tech Park." },
    { q: "Do you do dental implants for Hebbal patients?", a: "Yes. Implants are planned in 3D and placed by Dr. Allan Jebaseeli, MDS in Periodontology & Implant Dentistry. Single implants start from ₹30,000 including the crown." },
  ],
};

export const Route = createFileRoute("/dentist-hebbal")({
  head: () => areaHead(AREA),
  component: () => <AreaPage area={AREA} />,
});
