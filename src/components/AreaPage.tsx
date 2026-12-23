import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, Navigation, Phone } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ, type FAQItem } from "@/components/FAQ";
import { TrustBar } from "@/components/TrustBar";
import { LocalClinicSection } from "@/components/LocalClinicSection";
import { GoogleReviewsSection } from "@/components/GoogleReviews";
import { NAP, TEL_HREF, absoluteUrl } from "@/lib/site-config";
import { BUSINESS_ID, POSTAL_ADDRESS, breadcrumbJsonLd } from "@/lib/business-jsonld";

/** A neighbourhood near the clinic, for "dentist near <area>" searches. */
export type Area = {
  /** Display name, e.g. "Hebbal". */
  name: string;
  /** Route path, e.g. "/dentist-hebbal". */
  path: string;
  /** One or two sentences unique to this area: how it relates to the clinic. */
  intro: string;
  /** Short, accurate notes on getting to the clinic from this area. */
  gettingHere: string[];
  /** Extra FAQs specific to this area. */
  faqs: FAQItem[];
};

const TREATMENTS: { label: string; to: string; note: string }[] = [
  { label: "Invisalign & clear aligners", to: "/invisalign-bangalore", note: "From ₹90,000 · no-cost EMI" },
  { label: "Dental implants", to: "/dental-implants-bangalore", note: "From ₹30,000 per tooth" },
  { label: "All-on-4 full-mouth implants", to: "/all-on-4-implants", note: "From ₹2,75,000 per arch" },
  { label: "Root canal treatment", to: "/root-canal", note: "From ₹4,500" },
  { label: "Braces", to: "/braces", note: "From ₹30,000" },
  { label: "Teeth cleaning", to: "/cleanings", note: "From ₹1,500" },
  { label: "Teeth whitening", to: "/teeth-whitening", note: "From ₹12,000" },
  { label: "Kids dentist", to: "/kids-dentist", note: "Gentle care for children" },
  { label: "Emergency dentist", to: "/emergency-dentist", note: "Same-day pain relief" },
];

function commonFaqs(area: string): FAQItem[] {
  return [
    { q: `Is there a good dentist near ${area}?`, a: `Shine Ark Dental on Dinnur Main Road, RT Nagar is a short drive from ${area}. Treatment is led by Dr. Allan Jebaseeli, MDS in Periodontology & Implant Dentistry, and covers everything from cleanings and root canals to Invisalign and dental implants.` },
    { q: "What are your timings?", a: "Monday to Saturday 9:30 AM–2:00 PM and 5:00–9:30 PM; Sunday 6:00–9:30 PM. Special appointments can be arranged during the afternoon break and on Sunday — call or WhatsApp." },
    { q: "Do you take emergency patients?", a: "Yes. Call or WhatsApp and we'll fit you in the same day during clinic hours for tooth pain, swelling, a broken tooth or a lost crown." },
    { q: "Do you offer EMI?", a: "Yes. No-cost EMI over 3, 6 or 9 months is available on most cards for larger treatments such as implants, Invisalign and braces." },
  ];
}

export function areaHead(area: Area) {
  const url = absoluteUrl(area.path);
  const title = `Dentist near ${area.name}, Bangalore | Shine Ark Dental, RT Nagar`;
  const description = `Looking for a dentist near ${area.name}? Shine Ark Dental in RT Nagar offers Invisalign, dental implants, root canal, braces and family dentistry, a short drive from ${area.name}.`;
  const faqs = [...area.faqs, ...commonFaqs(area.name)];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: `dentist ${area.name}, dentist near ${area.name}, dental clinic ${area.name}, dental clinic near ${area.name}, Invisalign ${area.name}, dental implants ${area.name}` },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        about: { "@id": BUSINESS_ID },
        mentions: { "@type": "Place", name: `${area.name}, Bengaluru` },
      },
      {
        "@context": "https://schema.org",
        "@type": "Dentist",
        "@id": BUSINESS_ID,
        name: "Shine Ark Dental",
        address: POSTAL_ADDRESS,
        telephone: NAP.phone,
        areaServed: { "@type": "Place", name: `${area.name}, Bengaluru` },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
        { name: `Dentist near ${area.name}`, path: area.path },
      ]),
    ].map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  };
}

export function AreaPage({ area }: { area: Area }) {
  const directions =
    "https://www.google.com/maps/dir/?api=1&origin=" +
    encodeURIComponent(`${area.name}, Bengaluru`) +
    "&destination=" +
    encodeURIComponent("Shine Ark Dental, Dinnur Main Rd, RT Nagar, Bengaluru 560032");
  const faqs = [...area.faqs, ...commonFaqs(area.name)];
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden mesh-bg animate-gradient-shift">
          <div className="relative max-w-5xl mx-auto px-5 py-20 lg:py-28">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">Home</Link> <span aria-hidden>/</span>{" "}
              <span>Dentist near {area.name}</span>
            </nav>
            <span className="badge-pill mt-5"><MapPin className="w-3 h-3" /> Serving {area.name} from RT Nagar</span>
            <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.05" }}>
              Dentist near {area.name}, <span className="italic font-normal text-gradient">Bangalore</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">{area.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-95 transition"
                style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}
              >
                <Calendar className="w-4 h-4" /> Book an appointment
              </Link>
              <a href={TEL_HREF} className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold border border-border bg-card hover:bg-secondary/40 transition">
                <Phone className="w-4 h-4" /> {NAP.phoneDisplay}
              </a>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold border border-border bg-card hover:bg-secondary/40 transition">
                <Navigation className="w-4 h-4" /> Directions from {area.name}
              </a>
            </div>
          </div>
        </section>

        <TrustBar />

        <section className="py-20 lg:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <SectionHeader
              eyebrow="Treatments"
              title={`Dental care for ${area.name} families,`}
              accent="all under one roof."
              description="Every treatment is planned and explained before it starts, with a written cost estimate."
            />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TREATMENTS.map((t) => (
                <Link
                  key={t.to}
                  to={t.to}
                  className="group rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/50 transition flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-display font-semibold text-foreground">{t.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-primary mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-24">
          <div className="max-w-4xl mx-auto px-5">
            <div className="rounded-3xl border border-border/60 bg-card p-8 lg:p-10">
              <h2 className="font-display text-2xl font-bold text-foreground">Getting here from {area.name}</h2>
              <ul className="mt-5 space-y-3 text-muted-foreground">
                {area.gettingHere.map((g) => (
                  <li key={g} className="flex gap-3"><MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-1" /> <span>{g}</span></li>
                ))}
              </ul>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Open directions from {area.name} in Google Maps <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24 bg-secondary/30 border-y border-border/60">
          <div className="max-w-6xl mx-auto px-5">
            <SectionHeader eyebrow="Reviews" title="What our patients" accent="say on Google." />
            <GoogleReviewsSection limit={3} className="mt-10" />
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="max-w-3xl mx-auto px-5">
            <SectionHeader eyebrow="FAQ" title={`Questions from ${area.name}`} accent="patients ask." />
            <div className="mt-10"><FAQ items={faqs} /></div>
          </div>
        </section>

        <LocalClinicSection />
      </main>
      <SiteFooter />
    </div>
  );
}
