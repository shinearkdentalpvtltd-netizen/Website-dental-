import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import digitalScanImg from "@/assets/digital-scan.webp";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  image: { src: digitalScanImg, alt: "3D digital intraoral scan at Shine Ark Dental, used to plan clear aligner treatment without messy moulds", width: 1200, height: 800 },
  eyebrow: "Invisible teeth straightening",
  title: "Clear Aligners",
  accent: "in RT Nagar, Bangalore",
  localName: "clear aligners",
  intro:
    "Straighten crooked, gapped or crowded teeth with near-invisible, removable aligners. We scan your teeth in 3D (no messy moulds), show you a preview of the planned result, and supervise every stage in the clinic, not over an app.",
  priceFrom: "₹90,000",
  duration: "20-30 min",
  visits: "Every 6-8 wks, 6-18 mo",
  benefits: [
    { title: "See your result first", description: "A 3D digital scan becomes a treatment plan that shows how your teeth will move, stage by stage, before you pay for aligners." },
    { title: "Dentist-supervised, in person", description: "Regular in-clinic check-ups to track fit and progress, and to make adjustments, instead of mail-order aligners checked only through photos." },
    { title: "Choice of aligner systems", description: "Invisalign and other certified clear aligner systems, so we can match the brand to your case and budget, and explain the difference honestly." },
    { title: "Retainers planned from day one", description: "Teeth drift back without retention. Your plan includes retainers and tells you how long to wear them." },
  ],
  options: {
    eyebrow: "Plans & pricing",
    title: "Pick the plan that",
    accent: "fits your case.",
    description: "The price depends on how much your teeth need to move. After your scan you get a fixed written quote, with no-cost EMI available.",
    items: [
      { name: "Lite: mild cases", price: "From ₹90,000", description: "Small gaps, mild crowding or relapse after old braces. Typically 6-9 months." },
      { name: "Comprehensive: moderate to complex", price: "From ₹1,80,000", description: "Crowding, deep bite, crossbite or open bite that needs more tooth movement. Typically 12-18 months, with refinements included." },
      { name: "Invisalign®", description: "The original clear aligner system, with SmartTrack material and ClinCheck 3D planning. See our Invisalign page for details.", to: "/invisalign-bangalore" },
    ],
  },
  comparison: {
    eyebrow: "Aligners vs braces",
    title: "Which one",
    accent: "suits you?",
    columns: ["Clear aligners", "Metal / ceramic braces"],
    rows: [
      { label: "Visibility", values: ["Almost invisible", "Visible (ceramic is less noticeable)"] },
      { label: "Eating", values: ["Remove to eat; no food restrictions", "Avoid hard and sticky foods"] },
      { label: "Brushing & flossing", values: ["Normal: aligners come out", "Harder around brackets and wires"] },
      { label: "Comfort", values: ["Smooth plastic; pressure for a day or two with each new set", "Brackets can rub cheeks; wire adjustments ache"] },
      { label: "Discipline needed", values: ["High: wear 20-22 hours a day", "Low: braces are always working"] },
      { label: "Best for", values: ["Mild to moderate cases, adults, teens who will wear them", "Complex cases, younger children, anyone who won't wear aligners consistently"] },
      { label: "Starting cost", values: ["From ₹90,000", "From ₹30,000"] },
    ],
    note: "Some complex bites move more predictably with braces. We'll tell you honestly which works better for your teeth.",
  },
  suitability: [
    {
      title: "Aligners can treat",
      items: [
        "Crowded or overlapping teeth",
        "Gaps between teeth",
        "Overbite, underbite and crossbite (mild to moderate)",
        "Open bite",
        "Teeth that moved back after old braces",
      ],
    },
    {
      title: "Braces may work better if",
      items: [
        "The bite problem is severe or involves the jaw position",
        "Teeth need large rotations or vertical movement",
        "Your child is still losing milk teeth",
        "You can't commit to wearing aligners 20-22 hours a day",
      ],
    },
  ],
  process: [
    { step: "1", title: "Consultation & 3D scan", description: "We check your teeth, gums and bite, take photos and a 3D intraoral scan, and confirm aligners are right for you. Any cavities or gum problems are treated first." },
    { step: "2", title: "Digital treatment plan", description: "Your plan shows how each tooth will move and how long it will take. You approve it before aligners are made." },
    { step: "3", title: "Wear your aligners", description: "Wear each set 20-22 hours a day, removing them to eat and brush, and switch sets every one to two weeks." },
    { step: "4", title: "Check-ups & refinements", description: "In-clinic reviews every six to eight weeks. If any tooth lags behind, refinement aligners correct it." },
    { step: "5", title: "Retainers", description: "Once your teeth are straight, retainers hold them in place. We show you how long to wear them." },
  ],
  includes: [
    "Consultation, photos and 3D intraoral scan",
    "Digital treatment plan and preview",
    "All aligner sets for your plan",
    "In-clinic progress check-ups",
    "Refinement aligners where your plan includes them",
    "Retainers at the end of treatment",
  ],
  faqs: [
    { q: "What is the clear aligner cost in Bangalore?", a: "At Shine Ark Dental, clear aligners start from ₹90,000 for mild cases and from ₹1,80,000 for comprehensive cases. After your 3D scan you get a fixed written quote, and no-cost EMI over 3, 6 or 9 months is available on most cards." },
    { q: "How long does aligner treatment take?", a: "Mild cases often finish in 6-9 months and comprehensive cases in 12-18 months. Your digital plan shows the expected number of aligner sets and timeline before you start." },
    { q: "How many hours a day do I need to wear them?", a: "20 to 22 hours a day. Take them out only to eat, drink anything other than plain water, and brush. Wearing them less is the most common reason treatment takes longer." },
    { q: "Do aligners hurt?", a: "You'll feel pressure for a day or two with each new set, which shows the teeth are moving. Most people find it milder than braces, with no wires or brackets to rub." },
    { q: "Are aligners suitable for teenagers?", a: "Yes, for teens with all or most of their adult teeth who will wear them consistently. For younger children, or teens who may not wear them enough, braces are often the more reliable choice." },
    { q: "What's the difference between Invisalign and other aligners?", a: "Invisalign is the longest-established system, with its own aligner material and planning software. Other certified systems also give good results for many cases, usually at a lower cost. We'll recommend one based on your teeth, not on the brand." },
    { q: "What happens if I lose an aligner?", a: "Call us. Usually you move to the next set or go back to the previous one while a replacement is made. Keep the case with you whenever the aligners are out." },
    { q: "Do I need retainers after aligners?", a: "Yes. Teeth naturally try to drift back. A retainer, worn full-time at first and then at night, keeps the result. Your plan includes retainers." },
    { q: "Are aligners better than braces?", a: "Not always. Aligners are more discreet and easier to clean around. Braces handle some complex movements more predictably and don't depend on you wearing them. We'll show you both options for your case." },
  ],
  related: [
    { label: "Invisalign", to: "/invisalign-bangalore" },
    { label: "Invisalign cost in Bangalore", to: "/blog/invisalign-cost-bangalore" },
    { label: "Can aligners fix gaps?", to: "/blog/can-invisalign-fix-gaps" },
    { label: "Braces", to: "/braces" },
    { label: "Teeth whitening", to: "/teeth-whitening" },
    { label: "Smile makeover", to: "/smile-makeover" },
    { label: "Veneers", to: "/veneers" },
  ],
};

export const Route = createFileRoute("/clear-aligners")({
  head: () =>
    serviceHead({
      path: "/clear-aligners",
      title: "Clear Aligners in Bangalore | Invisible Braces Cost from ₹90,000 – Shine Ark Dental",
      description:
        "Clear aligners and invisible braces in Bangalore from ₹90,000, at our RT Nagar clinic. 3D scan and result preview, in-clinic check-ups, Invisalign and other systems, retainers included, no-cost EMI.",
      schemaName: "Clear Aligner Treatment",
      faqs: DATA.faqs,
      priceFrom: "90000",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
