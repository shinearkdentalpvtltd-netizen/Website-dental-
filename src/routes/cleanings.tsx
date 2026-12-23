import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { serviceJsonLd } from "@/lib/service-jsonld";
import { absoluteUrl } from "@/lib/site-config";

const DATA = {
  eyebrow: "Twice a year",
  title: "Cleanings & Exams",
  accent: "the way they should be.",
  intro: "A real cleaning isn't a 15-minute scrape and rinse. We use Guided Biofilm Therapy (GBT) and AirFlow to gently remove plaque, stain and biofilm — even between teeth and below the gum line.",
  priceFrom: "₹1,500",
  duration: "45-60 min",
  visits: "2/year",
  benefits: [
    { title: "Guided Biofilm Therapy", description: "AirFlow + warm-water spray dissolves plaque and stain at the source — gentler and more thorough than scaling alone." },
    { title: "Real exam, not a glance", description: "Digital X-rays, intraoral camera, oral-cancer screen, gum-pocket measurement and bite check at every visit." },
    { title: "No upselling", description: "If you don't need a deep cleaning, we won't sell you one. We show you the X-rays and explain our reasoning." },
    { title: "Patient-Owned 60 minutes", description: "Unhurried 45-60 min appointment with the same hygienist each visit. Get to know your mouth, not a stranger." },
  ],
  process: [
    { step: "1", title: "Health check", description: "Update your medical history, blood pressure check, and review any concerns since your last visit." },
    { step: "2", title: "Digital imaging", description: "Low-radiation X-rays (every 1-2 yrs) and intraoral photos so you see what we see." },
    { step: "3", title: "GBT cleaning", description: "Stain & biofilm removed with AirFlow, hardened tartar with ultrasonic, polish, floss, fluoride." },
    { step: "4", title: "Doctor exam & plan", description: "Dentist reviews everything, screens for oral cancer, and walks you through your plan — if any." },
  ],
  includes: [
    "Full periodontal exam",
    "Digital X-rays when due",
    "Intraoral camera photos",
    "Oral-cancer screening",
    "GBT / AirFlow cleaning",
    "Fluoride varnish (optional)",
  ],
  faqs: [
    { q: "How often should I come?", a: "Twice a year for most adults. If you have gum disease, diabetes, or smoke, every 3-4 months is safer. We'll recommend a personalized interval." },
    { q: "Do you take my insurance?", a: "Routine cleanings are usually paid out of pocket in India. If you have a corporate or group OPD plan, send us the details and we will check what it covers, free, before your visit." },
    { q: "What if I haven't been in years?", a: "Totally welcome. No judgment, no lectures. We start with a comprehensive exam, then build a plan to get you healthy at a pace you're comfortable with." },
    { q: "What's GBT and why use it?", a: "Guided Biofilm Therapy is a research-backed cleaning protocol that uses warm-water AirFlow to remove plaque + stain before scaling. It's gentler, faster, and more thorough than traditional cleanings." },
  ],
};

export const Route = createFileRoute("/cleanings")({
  head: () => ({
    meta: [
      { title: "Teeth Cleaning in Bangalore | Dental Cleaning from ₹1,500 in RT Nagar – Shine Ark Dental" },
      { name: "description", content: "Gentle 45-60 min dental cleanings in RT Nagar, Bengaluru using Guided Biofilm Therapy (GBT). Same hygienist every visit, no upselling. From ₹1,500." },
      { name: "keywords", content: "dental cleaning RT Nagar, teeth cleaning Bengaluru, dental hygienist RT Nagar, dental exam Bangalore, Guided Biofilm Therapy, GBT, AirFlow, prophy, professional cleaning Bengaluru, deep cleaning dentist RT Nagar" },
      { property: "og:title", content: "Teeth Cleaning in Bangalore | Dental Cleaning from ₹1,500 in RT Nagar – Shine Ark Dental" },
      { property: "og:description", content: "Gentle 45-60 min dental cleanings in RT Nagar, Bengaluru using Guided Biofilm Therapy (GBT). Same hygienist every visit, no upselling. From ₹1,500." },
      { property: "og:url", content: absoluteUrl("/cleanings") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/cleanings") }],
    scripts: serviceJsonLd({ name: "Dental Cleaning and Exam", description: DATA.intro, url: "/cleanings", faqs: DATA.faqs, priceFrom: "1500" }).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  }),
  component: () => <ServiceDetailPage data={DATA} />,
});