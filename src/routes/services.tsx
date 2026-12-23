import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Smile, ShieldCheck, HeartPulse, Stethoscope, CheckCircle2, Baby, Crown, Wrench, ChevronRight, Microscope, Scissors, Anchor, Activity, Siren, Leaf, Moon, Wind, Accessibility, Plane, Cpu, BadgePercent } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { INSURANCE_CARRIERS, absoluteUrl } from "@/lib/site-config";
import { BUSINESS_ID } from "@/lib/business-jsonld";
import { SectionHeader } from "@/components/SectionHeader";
import { Marquee } from "@/components/Marquee";
import { FAQ } from "@/components/FAQ";
import { TrustBar } from "@/components/TrustBar";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Dental Services in RT Nagar, Bengaluru | Shine Ark Dental" },
      { name: "description", content: "Explore dental services in RT Nagar, Bengaluru including cleanings, Invisalign, implants, whitening, veneers, pediatric care, and emergency dentistry." },
      { name: "keywords", content: "dental services RT Nagar, dentist services Bengaluru, Invisalign RT Nagar, dental implants Bangalore, teeth whitening Bengaluru, veneers RT Nagar, pediatric dental care Bengaluru" },
      { property: "og:title", content: "Dental Services in RT Nagar, Bengaluru | Shine Ark Dental" },
      { property: "og:description", content: "Explore dental services in RT Nagar, Bengaluru including cleanings, Invisalign, implants, whitening, veneers, pediatric care, and emergency dentistry." },
      { property: "og:url", content: absoluteUrl("/services") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/services") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
              ],
            },
            {
              "@type": "WebPage",
              name: "Dental Services in RT Nagar, Bangalore | Shine Ark Dental",
              url: absoluteUrl("/services"),
              inLanguage: "en-IN",
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ_ITEMS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            ...TIERS.slice(0, 8).map((tier) => ({
              "@type": "Service",
              name: tier.title,
              serviceType: tier.title,
              provider: { "@id": BUSINESS_ID },
              areaServed: "RT Nagar, Bengaluru",
              description: tier.tagline,
            })),
          ],
        }),
      },
    ],
  }),
  component: ServicesPage,
});

/** Dedicated treatment pages for a tier, so the hub links into them. */
const TIER_PAGES: Record<string, { to: string; label: string } | undefined> = {
  preventive: { to: "/cleanings", label: "Cleanings & check-ups" },
  restorative: { to: "/dental-fillings", label: "Tooth-coloured fillings in RT Nagar" },
  endodontics: { to: "/root-canal", label: "Root canal treatment in RT Nagar" },
  surgery: { to: "/tooth-extraction", label: "Tooth & wisdom tooth extraction" },
  prosthodontics: { to: "/full-mouth-rehabilitation", label: "Dentures & full mouth rehabilitation" },
  implants: { to: "/dental-implants-bangalore", label: "Dental implants in RT Nagar" },
  ortho: { to: "/clear-aligners", label: "Clear aligners & braces in RT Nagar" },
  cosmetic: { to: "/smile-makeover", label: "Smile makeover & smile design" },
  periodontics: { to: "/gum-treatment", label: "Gum treatment in RT Nagar" },
  pediatric: { to: "/kids-dentist", label: "Kids dentist in RT Nagar" },
  emergency: { to: "/emergency-dentist", label: "Emergency dentist in RT Nagar" },
};

type Tier = {
  id: string;
  tier: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  tagline: string;
  services: string[];
};

const TIERS: Tier[] = [
  { id: "preventive", tier: "Tier 1", icon: Sparkles, title: "Preventive & Diagnostic", tagline: "Stop problems before they start.",
    services: ["Comprehensive consultations", "Digital X-rays & OPG", "Intra-oral camera exam", "Periodontal probing chart", "Scaling & polishing cleanings", "Guided Biofilm Therapy (GBT) / AirFlow", "Fluoride applications", "Pit & fissure sealants", "Oral cancer screening", "Salivary diagnostics", "Halitosis (bad-breath) treatment", "Nutritional & tobacco counseling", "Custom mouth guards"] },
  { id: "restorative", tier: "Tier 2", icon: Wrench, title: "Restorative", tagline: "Repair quietly. Restore beautifully.",
    services: ["Tooth-colored composite fillings", "GIC fillings", "Porcelain inlays & onlays", "CEREC same-day glass-ceramic restorations", "Indirect composites", "Core build-ups", "Post & core", "Amalgam removal (SMART protocol)", "Anterior aesthetic restorations", "Posterior load-bearing restorations"] },
  { id: "endodontics", tier: "Tier 3", icon: Microscope, title: "Endodontics", tagline: "Save the tooth, end the pain.",
    services: ["Anterior root canal therapy", "Premolar RCT", "Molar RCT", "Microscopic endodontics", "Re-treatment (Re-RCT)", "Pulp capping (direct & indirect)", "Pulpectomy (primary teeth)", "Internal bleaching of non-vital teeth", "Apexification", "Apexogenesis"] },
  { id: "surgery", tier: "Tier 4", icon: Scissors, title: "Oral Surgery", tagline: "Calm, precise, gentle.",
    services: ["Simple extractions", "Surgical extractions", "Wisdom teeth removal", "Apicoectomy", "Frenectomy", "Alveoloplasty", "Biopsy of oral lesions", "Cyst & tumor enucleation", "Exposure of impacted canines", "Ridge preservation", "TMJ arthrocentesis"] },
  { id: "periodontics", tier: "Tier 5", icon: Leaf, title: "Periodontics", tagline: "Healthy gums, lasting teeth.",
    services: ["Scaling & root planing (deep cleaning)", "Gum grafts", "Crown lengthening", "Periodontal flap surgery", "Laser gum therapy", "LANAP laser-assisted regeneration", "Gingivectomy", "Peri-implantitis treatment"] },
  { id: "prosthodontics", tier: "Tier 6", icon: Crown, title: "Prosthodontics", tagline: "Crowns, bridges, and full rehab.",
    services: ["Stainless-steel crowns", "PFM crowns", "Zirconia crowns", "E-Max all-ceramic crowns", "Gold crowns", "Complete dentures", "Immediate dentures", "Overdentures", "Implant-supported dentures", "Removable partial dentures", "Flexible (Valplast) partials", "Maxillofacial prosthetics", "Full-mouth rehabilitation", "Reline & repair"] },
  { id: "implants", tier: "Tier 7", icon: Anchor, title: "Implants", tagline: "Permanent teeth, planned in 3D.",
    services: ["Single-tooth implants", "Mini implants", "Standard dental implants", "Premium implant systems", "Immediate-load (same-day) implants", "Guided digital implant surgery", "All-on-4 full-arch", "All-on-6 full-arch", "Zygomatic implants", "Bone grafting", "Sinus lift", "Membrane (GBR/GTR) procedures"] },
  { id: "ortho", tier: "Tier 8", icon: ShieldCheck, title: "Orthodontics", tagline: "Straight teeth, your way.",
    services: ["Early interceptive (Phase 1) ortho", "Myobrace & habit appliances", "Palatal expanders", "Metal braces", "Ceramic braces", "Self-ligating braces", "Lingual (behind-the-teeth) braces", "Invisalign®-type clear aligners", "Shine ARK Clear Aligners (in-house brand)", "Accelerated ortho (Propel / AcceleDent)", "Surgical orthodontics (orthognathic prep)", "Retainers"] },
  { id: "cosmetic", tier: "Tier 9", icon: Smile, title: "Cosmetic Dentistry", tagline: "Subtle to transformative.",
    services: ["In-office whitening", "Laser whitening", "Take-home whitening kits", "Porcelain veneers", "Lumineers®", "Composite bonding", "Tooth contouring & reshaping", "Full smile design with digital preview", "Gum contouring", "Teeth jewelry", "Dermal fillers & lip enhancement (where licensed)"] },
  { id: "pediatric", tier: "Tier 10", icon: Baby, title: "Pediatric Dentistry", tagline: "Kids actually look forward to it.",
    services: ["Infant oral exam (1st-birthday visit)", "Pedo consultations", "Fluoride treatments", "Sealants", "Silver Diamine Fluoride (SDF)", "Pulpotomy", "Stainless-steel (SSC) crowns", "Space maintainers", "Habit-breaking appliances (thumb / tongue)", "Behavior management", "Pediatric sedation"] },
  { id: "tmj", tier: "Tier 11", icon: Activity, title: "TMJ / TMD Therapy", tagline: "Relief for jaws, clicks, and clenching.",
    services: ["Bite & occlusion analysis", "Custom occlusal splints", "BOTOX® for clenching & bruxism", "Jaw physiotherapy", "Trigger-point therapy", "TMJ joint injections (referral-supported)"] },
  { id: "sleep", tier: "Tier 12", icon: Moon, title: "Sleep & Airway Dentistry", tagline: "Better breathing, better sleep.",
    services: ["Sleep-apnea screening", "Home sleep-test coordination", "Mandibular Advancement Devices (MAD)", "Snore guards", "Myofunctional therapy", "Pediatric airway evaluation"] },
  { id: "sedation", tier: "Tier 13", icon: Wind, title: "Sedation Dentistry", tagline: "However calm you need to be.",
    services: ["Nitrous oxide (laughing gas)", "Oral conscious sedation", "IV sedation", "General anesthesia (hospital referral)", "Anxiety-management protocols"] },
  { id: "emergency", tier: "Tier 14", icon: Siren, title: "Emergency Services", tagline: "We're here when it hurts.",
    services: ["Same-day emergency consultations", "Trauma management", "Avulsed-tooth replantation", "Broken or lost crown re-cementation", "Dry-socket treatment", "Post-op bleeding control", "Swollen-gum drainage (I&D)", "Same-day pain relief", "Emergency night guards"] },
  { id: "special-needs", tier: "Tier 15", icon: Accessibility, title: "Geriatric & Special-Needs Dentistry", tagline: "Care that meets you where you are.",
    services: ["Wheelchair-accessible operatories", "Denture care for seniors", "Dementia-friendly visits", "Mobility-assisted appointments", "Caregiver coordination"] },
  { id: "concierge", tier: "Tier 16", icon: Plane, title: "Dental Tourism & Concierge", tagline: "For patients travelling in.",
    services: ["Virtual consultations", "Treatment-plan coordination", "Airport pickup & hotel partnerships", "Multi-visit scheduling in one trip", "Post-treatment remote follow-up"] },
  { id: "tech", tier: "Tier 17", icon: Cpu, title: "Digital Workflow & Imaging", tagline: "Precision you can see.",
    services: ["iTero / 3Shape intra-oral scans", "CBCT 3D imaging", "Digital smile design simulation", "In-house CAD/CAM milling", "3D-printed surgical guides"] },
  { id: "membership", tier: "Tier 18", icon: BadgePercent, title: "Care Plan & Teledentistry", tagline: "Access without insurance hurdles.",
    services: ["Shine ARK in-house Care Plan (membership)", "Family discount tiers", "Teledentistry video consults", "Second-opinion reviews", "0% EMI financing partners"] },
];

const FAQ_ITEMS = [
  { q: "Are your prices final or estimates?", a: "Every price you see is a starting fee for a typical case. After your exam we provide a written, itemized treatment plan with exact costs — no hidden fees." },
  { q: "Do you offer payment plans?", a: "Yes. No-cost EMI over three, six or nine months is available on treatments above ₹10,000, and the Shine Ark Care Plan covers routine care for families paying out of pocket." },
  { q: "How long do crowns and veneers last?", a: "With normal care, our porcelain crowns and veneers last 15+ years. We back our restorations with a 5-year craftsmanship warranty." },
  { q: "Is whitening safe for my enamel?", a: "Our professional whitening is safe and FDA-approved. We use a desensitizing gel before and after to minimize sensitivity. We don't recommend OTC kits used long-term." },
];

function ServicesPage() {
  const carriers = [...INSURANCE_CARRIERS];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg animate-gradient-shift">
        <div className="absolute inset-0 dot-grid-bg opacity-[0.3] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="relative max-w-6xl mx-auto px-5 py-20 lg:py-28 text-center">
          <span className="badge-pill mx-auto"><Sparkles className="w-3 h-3" /> Full-service dentistry</span>
          <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.05" }}>
            Dental Services in RT Nagar, Bangalore — <span className="italic font-normal text-gradient">Modern & Gentle Care</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Whatever your smile needs, we've got it covered — using the latest tools and a calm, unhurried pace.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {TIERS.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium glass-card hover:bg-card transition">
                {t.title}
                <ChevronRight className="w-3.5 h-3.5 text-primary" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <SectionHeader
            eyebrow="Full treatment menu"
            title="Ten tiers of care,"
            accent="under one roof."
            description="From a routine cleaning to a full-arch implant rehab — every treatment we offer, organized so you can see exactly where your needs fit."
          />
          <div className="mt-14 grid md:grid-cols-2 gap-5">
            {TIERS.map((t) => (
              <article
                key={t.id}
                id={t.id}
                className="group rounded-3xl bg-card border border-border/60 p-7 lg:p-8 ring-frame hover:-translate-y-1 transition-all beam-card flex flex-col scroll-mt-24"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                      <t.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{t.tier}</span>
                      <h3 className="font-display font-semibold text-lg text-foreground leading-tight">{t.title}</h3>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.tagline}</p>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 flex-1">
                  {t.services.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-1" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                {TIER_PAGES[t.id] ? (
                  <Link to={TIER_PAGES[t.id]!.to} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all self-start">
                    {TIER_PAGES[t.id]!.label} <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all self-start">
                    Ask about {t.title.toLowerCase()} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Care plan callout */}
      <section className="py-20 lg:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-5">
          <div className="rounded-3xl p-10 lg:p-14 grid lg:grid-cols-5 gap-8 items-center" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}>
            <div className="lg:col-span-3 text-primary-foreground">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest bg-white/15 backdrop-blur px-2.5 py-1 rounded-full mb-4">
                Shine Ark Care Plan
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight" style={{ lineHeight: "1.1" }}>
                No insurance? Pay one flat fee.
              </h2>
              <p className="mt-4 text-primary-foreground/85 max-w-md">
                Two scalings, two exams, all X-rays, and 20% off any treatment — for ₹4,000 a year. Designed for families paying out of pocket.
              </p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-card text-primary hover:bg-card/90 transition active:scale-[0.97]">
                Join the plan <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ul className="lg:col-span-2 space-y-3 text-sm text-primary-foreground">
              {["2 professional cleanings/year", "2 comprehensive exams", "All routine X-rays included", "20% off any other treatment", "No deductibles, no waiting", "Cancel any time"].map((p) => (
                <li key={p} className="flex items-center gap-2.5 bg-white/10 backdrop-blur rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Insurance marquee */}
      <section className="py-16 border-y border-border/60 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-5">
          <p className="text-center text-xs uppercase tracking-[0.22em] text-muted-foreground mb-6">
            We verify your benefits for free — most major carriers accepted
          </p>
          <Marquee items={carriers.map((c) => (
            <span className="font-display text-xl font-semibold text-foreground/70 whitespace-nowrap">{c}</span>
          ))} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-5">
          <SectionHeader eyebrow="Service FAQ" title="Quick answers about" accent="treatment & pricing." align="center" />
          <div className="mt-12">
            <FAQ items={FAQ_ITEMS} />
          </div>
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">Don't see what you need? <Link to="/contact" className="text-primary font-semibold hover:underline">Get in touch</Link> — we're happy to help.</p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all active:scale-[0.97]"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
            >
              Book a visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-10">
            <TrustBar />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}