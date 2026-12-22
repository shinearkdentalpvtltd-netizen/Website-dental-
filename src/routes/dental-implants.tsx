import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceJsonLd } from "@/lib/service-jsonld";
import { absoluteUrl } from "@/lib/site-config";

const DATA: ServiceDetail = {
  eyebrow: "Permanent tooth replacement",
  title: "Dental Implants",
  accent: "in RT Nagar, Bengaluru.",
  localName: "dental implants",
  intro:
    "Replace one tooth, several teeth or a full arch with implants planned in 3D and placed by a gum and implant specialist. Dr. Allan Jebaseeli holds an MDS in Periodontology & Implant Dentistry, so the bone and gum work that decides whether an implant lasts is done by the same specialist who places it.",
  priceFrom: "₹30,000",
  duration: "60-90 min",
  visits: "2-4 over 3-6 mo",
  benefits: [
    { title: "Placed by an implant specialist", description: "Dr. Allan Jebaseeli is an MDS in Periodontology & Implant Dentistry. Bone grafts, sinus lifts and gum shaping around implants are part of her specialty, not referred out." },
    { title: "3D-planned placement", description: "Low-dose CBCT 3D imaging and digital planning show bone height, width and nerve position before surgery, so the implant goes where it will last." },
    { title: "Brand named in writing", description: "We offer internationally certified implant systems at more than one price level and name the exact brand, abutment and crown material in your written quote, before treatment starts." },
    { title: "Same-day options", description: "Where bone allows, the implant can go in the same day the tooth comes out (immediate implant), often with a temporary tooth fitted the same day." },
  ],
  options: {
    eyebrow: "Implant options",
    title: "One tooth or",
    accent: "a full set.",
    description: "Which option suits you depends on how many teeth are missing, your bone, and your budget. We explain each at your consultation.",
    items: [
      { name: "Single tooth implant", price: "From ₹30,000 all-inclusive", description: "One implant, abutment and crown to replace one missing tooth, without touching the teeth next to it." },
      { name: "Immediate (same-day) implant", description: "Tooth removed and implant placed in the same visit when the bone is healthy, saving months of waiting and an extra surgery." },
      { name: "Implant-supported bridge", description: "Two or more missing teeth in a row replaced by a fixed bridge on two implants, instead of one implant per tooth." },
      { name: "All-on-4 / All-on-6 full arch", price: "From ₹2,75,000 per arch", description: "A full arch of fixed teeth on four or six implants, often with fixed temporary teeth the same day.", to: "/all-on-4-dental-implants" },
      { name: "Implant-supported dentures", description: "A removable denture that snaps onto two to four implants, so it stops slipping when you eat and speak.", to: "/dentures" },
      { name: "Bone grafting & sinus lift", description: "Rebuilds bone lost after an old extraction or gum disease, so an implant can be placed securely. Assessed on your 3D scan and quoted separately." },
    ],
  },
  comparison: {
    eyebrow: "Compare your options",
    title: "Implant, bridge",
    accent: "or denture?",
    columns: ["Dental implant", "Tooth-supported bridge", "Removable denture"],
    rows: [
      { label: "Neighbouring teeth", values: ["Untouched", "Two healthy teeth are trimmed for crowns", "Clasps rest on remaining teeth"] },
      { label: "Feels like", values: ["A natural, fixed tooth", "Fixed, but cleaned with a floss threader", "Removable; can move while eating"] },
      { label: "Jaw bone", values: ["Stimulated, so bone is preserved", "Bone under the gap keeps shrinking", "Bone keeps shrinking; denture loosens over time"] },
      { label: "Typical lifespan", values: ["Implant often lifelong; crown 15+ years", "10-15 years", "5-7 years before remake or reline"] },
      { label: "Upfront cost", values: ["Highest", "Medium", "Lowest"] },
    ],
    note: "Lifespans are typical ranges reported in dental literature and depend on hygiene, smoking, grinding and check-ups.",
  },
  suitability: [
    {
      title: "Usually a good fit",
      items: [
        "Adults with one or more missing teeth and healthy gums",
        "People tired of loose dentures or of bridges that need replacing",
        "Patients with enough bone, or willing to have a graft first",
        "Diabetes or blood pressure that is under control",
      ],
    },
    {
      title: "We'll plan more carefully if you",
      items: [
        "Smoke: it raises the failure rate, and we'll advise stopping around surgery",
        "Have active gum disease: we treat it first (gum treatment is our specialty)",
        "Have had bone loss after an old extraction: a graft or sinus lift may be needed",
        "Take blood thinners or bone medicines such as bisphosphonates: tell us at the consultation",
      ],
    },
  ],
  process: [
    { step: "1", title: "Consultation & 3D scan", description: "We examine your gums and bite, take a low-dose CBCT 3D scan, and explain the options, the implant brand and an itemised written quote." },
    { step: "2", title: "Gum & bone preparation", description: "If needed, gum disease is treated and bone is grafted first, so the implant has a healthy foundation." },
    { step: "3", title: "Implant placement", description: "The implant is placed under local anaesthesia, usually in under an hour per implant. Most patients return to work the next day." },
    { step: "4", title: "Healing", description: "The implant fuses with the jaw bone over about 3-4 months. You leave with a temporary tooth where appearance matters." },
    { step: "5", title: "Final crown", description: "A custom crown (zirconia or porcelain) is fitted to the implant and matched to your other teeth." },
  ],
  includes: [
    "Consultation and treatment planning",
    "Low-dose CBCT 3D scan for the implant site",
    "Certified implant fixture (brand named in your quote)",
    "Abutment and custom crown",
    "Follow-up visits and bite adjustments",
    "Written, itemised quote before treatment",
  ],
  faqs: [
    { q: "What is the dental implant cost in RT Nagar, Bangalore?", a: "A single tooth implant at Shine Ark Dental starts from ₹30,000 all-inclusive (implant, abutment and crown). The final cost depends on the implant brand, the crown material, and whether bone grafting or a sinus lift is needed. You get an itemised written quote after your 3D scan, and no-cost EMI is available." },
    { q: "Does getting an implant hurt?", a: "The procedure is done under local anaesthesia, so you feel pressure but not pain. Most patients say it was easier than having the tooth taken out. Soreness for two or three days is usually managed with paracetamol or the medicine we prescribe." },
    { q: "How long do dental implants last?", a: "With good brushing, flossing and regular check-ups, the implant itself often lasts a lifetime. The crown on top may need replacing after 15 years or more because of normal wear." },
    { q: "Can I get an implant if I have diabetes?", a: "Yes, if your blood sugar is well controlled. We may check your HbA1c and coordinate with your physician. Uncontrolled diabetes slows healing and raises the risk of failure." },
    { q: "What if I don't have enough bone?", a: "Bone lost after an old extraction or gum disease can often be rebuilt with a bone graft, or with a sinus lift for upper back teeth. As a periodontist and implant specialist, Dr. Allan does this in-house. Your 3D scan shows whether you need it." },
    { q: "Can the implant be placed the same day the tooth is removed?", a: "Often, yes. If the area is free of infection and there is enough bone, an immediate implant can be placed in the same visit, sometimes with a temporary tooth. Otherwise we let the socket heal for a few weeks first." },
    { q: "Which implant brand do you use?", a: "We work with internationally certified implant systems at more than one price level, and name the exact brand in your written quote so you can check it. We'll explain the difference between options rather than push the most expensive one." },
    { q: "How many visits does it take?", a: "Usually two to four visits over three to six months: consultation and scan, implant placement, a check during healing, and the final crown. Grafting or full-arch cases take longer." },
    { q: "Are implants covered by insurance?", a: "Implants are usually paid out of pocket in India, though some corporate OPD plans contribute. We check your policy for free and offer no-cost EMI on the balance." },
  ],
  related: [
    { label: "All-on-4 full-arch implants", to: "/all-on-4-dental-implants" },
    { label: "Tooth extraction", to: "/tooth-extraction" },
    { label: "Gum treatment", to: "/gum-treatment" },
    { label: "Dentures", to: "/dentures" },
    { label: "Crowns & bridges", to: "/dental-crowns" },
    { label: "Full mouth rehabilitation", to: "/full-mouth-rehabilitation" },
  ],
};

const DESCRIPTION =
  "Dental implants in RT Nagar, Bengaluru from ₹30,000 per tooth, placed by an MDS periodontist & implant specialist. 3D-planned single, same-day and All-on-4 implants, bone grafting, EMI.";

export const Route = createFileRoute("/dental-implants")({
  head: () => ({
    meta: [
      { title: "Dental Implants in RT Nagar, Bangalore | Cost from ₹30,000 – Shine Ark Dental" },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "dental implants RT Nagar, dental implant cost Bangalore, implant dentist RT Nagar, same day implants Bangalore, All-on-4 Bangalore, bone graft sinus lift Bangalore, implant specialist Hebbal" },
      { property: "og:title", content: "Dental Implants in RT Nagar, Bengaluru | Shine Ark Dental" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/dental-implants") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/dental-implants") }],
    scripts: serviceJsonLd({ name: "Dental Implants", description: DESCRIPTION, url: "/dental-implants", faqs: DATA.faqs, priceFrom: "30000" }).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  }),
  component: () => <ServiceDetailPage data={DATA} />,
});
