import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import digitalScanImg from "@/assets/digital-scan.webp";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  image: { src: digitalScanImg, alt: "3D digital intraoral scan for Invisalign treatment at Shine Ark Dental, RT Nagar, Bangalore — no messy moulds", width: 1200, height: 800 },
  eyebrow: "Invisalign clear aligners · Bangalore",
  title: "Invisalign Treatment",
  shortName: "Invisalign",
  accent: "in RT Nagar, Bangalore",
  localName: "Invisalign treatment",
  intro:
    "Straighten crooked teeth and close gaps with Invisalign, the clear, removable alternative to braces. At our Invisalign clinic in RT Nagar, Bengaluru, we scan your teeth in 3D, show you a ClinCheck preview of the planned result, and give you a written Invisalign cost before you decide. No-cost EMI is available.",
  priceFrom: "₹90,000",
  duration: "30-45 min",
  visits: "6-18 mo",
  benefits: [
    { title: "See your result before you start", description: "Your 3D scan becomes a ClinCheck plan that shows how each tooth will move and the expected final smile, before aligners are ordered." },
    { title: "Virtually invisible braces", description: "Clear SmartTrack aligners are hard to notice in conversation, which is why adults and working professionals in Bangalore choose them over metal braces." },
    { title: "Clear, written Invisalign price", description: "One fixed quote after your scan, covering aligners, refinements and check-ups, with no-cost EMI over 3, 6 or 9 months." },
    { title: "Dentist-supervised, in person", description: "Check-ups at the clinic every 6-8 weeks to track progress, rather than an app-only service." },
  ],
  options: {
    eyebrow: "What Invisalign treats",
    title: "Teeth straightening for",
    accent: "every common problem.",
    description: "Invisalign can correct most mild to moderate alignment problems in teens and adults. Your consultation confirms what it can do for your teeth.",
    items: [
      { name: "Gaps between teeth", description: "Teeth gap correction, including a gap between the front teeth, is one of the quickest Invisalign cases." },
      { name: "Crowded or crooked teeth", description: "Overlapping and twisted teeth are aligned gradually, making them easier to clean as well as better looking." },
      { name: "Overbite & underbite", description: "Mild to moderate bite problems, often with small elastics or attachments to guide the teeth." },
      { name: "Crossbite & open bite", description: "Teeth that don't meet properly when you bite can often be corrected without fixed braces." },
      { name: "Relapse after old braces", description: "Teeth that drifted back after braces you had as a teenager are a common reason adults choose Invisalign." },
      { name: "Before veneers or implants", description: "Straightening first can mean fewer or thinner veneers, or create the right space for an implant.", to: "/smile-makeover" },
    ],
  },
  comparison: {
    eyebrow: "Invisalign vs braces",
    title: "Which is",
    accent: "better for you?",
    columns: ["Invisalign", "Metal / ceramic braces"],
    rows: [
      { label: "How it looks", values: ["Clear, almost invisible", "Visible brackets and wires (ceramic is less noticeable)"] },
      { label: "Eating", values: ["Remove aligners to eat; no food restrictions", "Avoid hard and sticky foods"] },
      { label: "Cleaning teeth", values: ["Brush and floss normally", "Harder around brackets and wires"] },
      { label: "Comfort", values: ["Smooth plastic; mild pressure with each new set", "Brackets can rub; adjustments can ache"] },
      { label: "Your commitment", values: ["Wear 20-22 hours a day", "Always working, no wear time to manage"] },
      { label: "Typical duration", values: ["6-18 months", "12-24 months"] },
      { label: "Starting cost", values: ["From ₹90,000", "From ₹30,000"] },
    ],
    note: "Braces can be the better choice for some complex bites. We'll tell you honestly which works better for your teeth.",
  },
  suitability: [
    {
      title: "Invisalign suits",
      items: [
        "Adults and working professionals who want discreet teeth straightening",
        "Teens with their adult teeth who will wear aligners consistently",
        "Gaps, crowding and mild to moderate bite problems",
        "People who had braces before and whose teeth have moved back",
      ],
    },
    {
      title: "We'll suggest another option if",
      items: [
        "The bite problem is severe or involves the jaw position",
        "There is active gum disease or decay (we treat it first)",
        "You can't wear aligners 20-22 hours a day",
        "Lower-cost clear aligners or braces would give the same result for your case",
      ],
    },
  ],
  process: [
    { step: "1", title: "Invisalign consultation", description: "We check your teeth, gums and bite, take photos and a 3D intraoral scan, and confirm whether Invisalign is right for you." },
    { step: "2", title: "ClinCheck 3D plan & price", description: "You see how your teeth will move and the expected timeline, with a written Invisalign cost. Aligners are ordered only after you approve." },
    { step: "3", title: "Wear your aligners", description: "Wear each set 20-22 hours a day, removing them to eat and brush, and switch sets every one to two weeks." },
    { step: "4", title: "Check-ups & refinements", description: "Visits every 6-8 weeks. If a tooth lags behind, refinement aligners correct it." },
    { step: "5", title: "Retainers", description: "Retainers keep your new smile in place. We show you how long to wear them." },
  ],
  includes: [
    "Consultation, photos and 3D intraoral scan",
    "ClinCheck treatment plan and preview",
    "All aligners and refinements in your plan",
    "Progress check-ups every 6-8 weeks",
    "Retainers at the end of treatment",
    "Written quote with no-cost EMI options",
  ],
  faqs: [
    { q: "How much does Invisalign cost in Bangalore?", a: "At Shine Ark Dental in RT Nagar, Invisalign starts from ₹90,000. The final Invisalign price depends on how much your teeth need to move, the number of aligners and the treatment length. You get a fixed written quote after your 3D scan. Across Bangalore, Invisalign is commonly quoted from about ₹80,000 for minor cases to well over ₹3,00,000 for complex ones." },
    { q: "Is Invisalign better than braces?", a: "Invisalign is more discreet, removable for eating and easier to clean around. Braces don't depend on you wearing them and handle some complex movements more predictably. For most mild to moderate cases both work well; we'll show you both options for your teeth." },
    { q: "How long does Invisalign treatment take?", a: "Minor cases such as small gaps can finish in about 6 months; most adult cases take 9-15 months, and complex cases up to 18 months or more. Your ClinCheck plan shows the expected number of aligners and timeline before you start." },
    { q: "Can Invisalign fix gaps in teeth?", a: "Yes. Closing gaps, including a gap between the front teeth, is one of the most predictable things Invisalign does, and these are often among the shorter treatments." },
    { q: "Is Invisalign suitable for adults?", a: "Yes. There's no upper age limit as long as your gums and bone are healthy. Many of our Invisalign patients are adults who want to straighten their teeth without visible braces." },
    { q: "Can I see Invisalign before and after results?", a: "At your consultation you'll see a 3D before-and-after simulation of your own teeth. We publish real patient before-and-after photos only with written consent." },
    { q: "Do you offer Invisalign on EMI?", a: "Yes. No-cost EMI over 3, 6 or 9 months is available on most debit and credit cards, and payments can also be split across the stages of treatment." },
    { q: "What happens at an Invisalign consultation?", a: "We discuss what you'd like to change, examine your teeth and gums, take photos and a 3D scan, and explain whether Invisalign, other clear aligners or braces suit you best, with costs. It takes about 30-45 minutes." },
    { q: "Does Invisalign hurt?", a: "You'll feel pressure for a day or two with each new set of aligners, which shows the teeth are moving. Most people find it milder than braces." },
    { q: "Is there an Invisalign clinic near Hebbal, Dinnur or Ganganagar?", a: "Shine Ark Dental is on Dinnur Main Road in RT Nagar, a short drive from Hebbal, Dinnur, Ganganagar, Sanjaynagar, Sahakara Nagar and Nagavara." },
  ],
  related: [
    { label: "Invisalign cost in Bangalore", to: "/blog/invisalign-cost-bangalore" },
    { label: "Invisalign vs braces", to: "/blog/invisalign-vs-braces" },
    { label: "How long does Invisalign take?", to: "/blog/how-long-does-invisalign-take" },
    { label: "Can Invisalign fix gaps?", to: "/blog/can-invisalign-fix-gaps" },
    { label: "Invisalign for adults", to: "/blog/invisalign-for-adults" },
    { label: "What happens at an Invisalign consultation", to: "/blog/invisalign-consultation-what-to-expect" },
    { label: "Clear aligners", to: "/clear-aligners" },
    { label: "Braces", to: "/braces" },
  ],
};

export const Route = createFileRoute("/invisalign-bangalore")({
  head: () =>
    serviceHead({
      path: "/invisalign-bangalore",
      title: "Shine Ark Dental | Invisalign Treatment in RT Nagar, Bangalore",
      description:
        "Explore Invisalign and clear aligner treatment at Shine Ark Dental, RT Nagar, Bengaluru. Learn about treatment options, pricing and consultations.",
      schemaName: "Invisalign Treatment",
      faqs: DATA.faqs,
      priceFrom: "90000",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
