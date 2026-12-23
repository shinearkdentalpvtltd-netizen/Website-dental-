import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Full-arch fixed teeth",
  title: "All-on-4 Dental Implants",
  accent: "in RT Nagar, Bangalore",
  localName: "All-on-4 dental implants",
  intro:
    "Missing most of your teeth, or tired of a loose denture? All-on-4 and All-on-6 replace a whole upper or lower arch with fixed teeth on four or six implants. In suitable cases you leave with fixed temporary teeth on the day of surgery. Planned in 3D and placed by Dr. Allan Jebaseeli, MDS in Periodontology & Implant Dentistry.",
  priceFrom: "₹2,75,000 / arch",
  duration: "Surgery: 3-5 hrs",
  visits: "4-6 over 4-6 mo",
  benefits: [
    { title: "Fixed teeth, not a denture", description: "The bridge is screwed onto the implants. It doesn't come out at night, cover your palate or need adhesive." },
    { title: "Often teeth on the same day", description: "When the implants are stable enough, a fixed temporary bridge is fitted within a day of surgery, so you never go without teeth." },
    { title: "Fewer implants, less grafting", description: "Angled back implants use the strongest bone at the front of the jaw, which often avoids a bone graft or sinus lift." },
    { title: "Specialist-led planning", description: "CBCT 3D imaging, gum and bone assessment, and the full surgical plan are done by an implant specialist, with the brand and materials named in your written quote." },
  ],
  options: {
    eyebrow: "Full-arch options",
    title: "Choose the right",
    accent: "foundation.",
    items: [
      { name: "All-on-4", price: "From ₹2,75,000 per arch", description: "Four implants, two of them angled, carry a fixed bridge of 10-12 teeth. Suits most patients with moderate bone loss." },
      { name: "All-on-6", description: "Six implants spread the biting load further. Often preferred for the upper jaw, heavy biters or where bone allows." },
      { name: "Implant-supported denture", description: "A removable denture that snaps onto two to four implants. Lower cost than a fixed bridge and far more stable than a regular denture.", to: "/dentures" },
    ],
  },
  comparison: {
    eyebrow: "Compare",
    title: "Fixed full arch vs",
    accent: "dentures.",
    columns: ["All-on-4 / All-on-6", "Implant-supported denture", "Conventional denture"],
    rows: [
      { label: "Removable?", values: ["No, fixed in place", "Yes, snaps on and off", "Yes"] },
      { label: "Chewing", values: ["Close to natural teeth", "Much better than a denture", "Limited; hard foods are difficult"] },
      { label: "Covers the palate", values: ["No", "Usually not (lower), sometimes (upper)", "Yes (upper)"] },
      { label: "Bone preservation", values: ["Yes", "Yes, where implants sit", "No, bone keeps shrinking"] },
      { label: "Cost", values: ["Highest", "Medium", "Lowest"] },
    ],
  },
  suitability: [
    {
      title: "Good candidates",
      items: [
        "Most or all teeth in an arch missing, or failing because of decay or gum disease",
        "Denture wearers who struggle with a loose or painful denture",
        "Some bone loss, but enough bone at the front of the jaw",
        "General health stable enough for a few hours of minor surgery",
      ],
    },
    {
      title: "Talk to us first if you",
      items: [
        "Smoke heavily or have uncontrolled diabetes",
        "Grind your teeth: you'll need a night guard to protect the bridge",
        "Have had radiotherapy to the jaw, or take bisphosphonate medicines",
        "Have very little bone left: zygomatic or graft-based options may be discussed",
      ],
    },
  ],
  process: [
    { step: "1", title: "Consultation & 3D scan", description: "Gum and bone assessment with a CBCT 3D scan, photos and bite records. You get a written plan naming the implant system, bridge material and cost." },
    { step: "2", title: "Surgery day", description: "Any remaining failing teeth are removed and four or six implants placed under anaesthesia. Sedation can be discussed." },
    { step: "3", title: "Fixed temporary teeth", description: "When the implants are stable, a lightweight fixed temporary bridge is fitted, usually within 24 hours. Soft diet for the first weeks." },
    { step: "4", title: "Healing", description: "The implants fuse with the bone over 3-6 months, with review visits to check healing and hygiene." },
    { step: "5", title: "Final bridge", description: "The permanent bridge is made to your bite and smile, in zirconia or a titanium-reinforced acrylic, and screwed into place." },
  ],
  includes: [
    "Consultation, CBCT 3D scan and treatment plan",
    "Extraction of remaining failing teeth in the arch",
    "Four or six certified implants (brand named in your quote)",
    "Fixed temporary bridge",
    "Final fixed bridge",
    "Review visits through healing",
  ],
  faqs: [
    { q: "What is the All-on-4 implant cost in Bangalore?", a: "At Shine Ark Dental, a full-arch fixed bridge starts from ₹2,75,000 per arch. The final price depends on the implant brand, four versus six implants, and the bridge material (acrylic or zirconia). You get an itemised written quote after your 3D scan, and staged payments or no-cost EMI can be arranged." },
    { q: "Will I really get teeth on the same day?", a: "In most cases a fixed temporary bridge is fitted within a day of surgery. It depends on the implants being stable enough when placed. If they aren't, we use a temporary denture during healing instead. We'll tell you which is likely after your scan." },
    { q: "Does it hurt?", a: "Surgery is done under anaesthesia, and sedation can be discussed. Expect swelling and soreness for several days, managed with prescribed medicine. Most patients return to desk work within a few days." },
    { q: "What can I eat afterwards?", a: "Soft foods for the first six to eight weeks while the implants heal. After the final bridge, most people eat a normal diet, including chapati and most vegetables." },
    { q: "How long does an All-on-4 bridge last?", a: "The implants can last decades with good care. The bridge teeth may need maintenance or replacement after 10-15 years, depending on material and grinding. Regular professional cleaning is essential." },
    { q: "All-on-4 or All-on-6: which is better?", a: "Neither is better for everyone. Six implants spread the load further and are often chosen for the upper jaw. Four angled implants can avoid bone grafting. Your CBCT scan decides which is safer for you." },
    { q: "I already wear a denture. Can it be converted?", a: "Sometimes an existing lower denture can be adapted to snap onto implants, as a lower-cost first step. We'll check its fit and condition at the consultation." },
  ],
  related: [
    { label: "All-on-4 dental implants explained", to: "/blog/all-on-4-dental-implants-explained" },
    { label: "Dental implant cost in Bangalore", to: "/blog/dental-implant-cost-bangalore" },
    { label: "Implants for senior citizens", to: "/blog/dental-implants-senior-citizens" },
    { label: "Single tooth implants", to: "/dental-implants-bangalore" },
    { label: "Dentures", to: "/dentures" },
    { label: "Full mouth rehabilitation", to: "/full-mouth-rehabilitation" },
    { label: "Gum treatment", to: "/gum-treatment" },
    { label: "Tooth extraction", to: "/tooth-extraction" },
  ],
};

export const Route = createFileRoute("/all-on-4-implants")({
  head: () =>
    serviceHead({
      path: "/all-on-4-implants",
      title: "All-on-4 Dental Implants in Bangalore | Full Mouth Implants – Shine Ark Dental",
      description:
        "All-on-4 dental implants in Bangalore for full mouth fixed teeth, from ₹2,75,000 per arch. All-on-4 implant cost, same-day teeth and recovery explained by an MDS implant specialist in RT Nagar.",
      schemaName: "All-on-4 Full-Arch Dental Implants",
      faqs: DATA.faqs,
      priceFrom: "275000",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
