import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ } from "@/components/FAQ";

type Row = { service: string; price: string; note?: string };
const TABLES: { title: string; rows: Row[] }[] = [
  {
    title: "Preventive",
    rows: [
      { service: "New patient exam + X-rays", price: "$149" },
      { service: "Adult cleaning (healthy gums)", price: "$179" },
      { service: "Child cleaning (under 13)", price: "$129" },
      { service: "Deep cleaning (per quadrant)", price: "$289" },
      { service: "Fluoride varnish", price: "$45" },
      { service: "Custom night guard", price: "$549" },
    ],
  },
  {
    title: "Emergency / Triage",
    rows: [
      { service: "Triage exam + targeted X-ray", price: "$120" },
      { service: "Temporary filling", price: "From $145" },
      { service: "Crown re-cement", price: "From $130" },
      { service: "Abscess drainage", price: "From $190" },
      { service: "Simple extraction", price: "From $220" },
      { service: "Root canal (pain relief start)", price: "From $385" },
    ],
  },
  {
    title: "Restorative",
    rows: [
      { service: "Tooth-colored filling (1 surface)", price: "From $199" },
      { service: "Root canal — front tooth", price: "From $899" },
      { service: "Root canal — molar", price: "From $1,395" },
      { service: "Porcelain crown", price: "From $1,495" },
      { service: "CEREC same-day crown", price: "From $1,595" },
      { service: "Tooth extraction", price: "From $249" },
    ],
  },
  {
    title: "Cosmetic",
    rows: [
      { service: "In-office whitening", price: "$399" },
      { service: "Take-home whitening kit", price: "$249" },
      { service: "Composite bonding (per tooth)", price: "From $349" },
      { service: "Porcelain veneer (per tooth)", price: "From $1,400" },
    ],
  },
  {
    title: "Implants & Ortho",
    rows: [
      { service: "Single tooth implant (all-inclusive)", price: "From $3,200" },
      { service: "All-on-4 full arch", price: "From $24,500" },
      { service: "Invisalign Lite", price: "From $2,800" },
      { service: "Invisalign Comprehensive", price: "From $3,800" },
    ],
  },
];

const FAQ_ITEMS = [
  { q: "Are these final prices?", a: "These are starting fees for a typical case. After your exam we provide a written, itemized treatment plan with exact costs — no surprises." },
  { q: "Do you take insurance?", a: "We're in-network with Delta Dental PPO, Cigna and Aetna. Most other PPOs are accepted out-of-network with full benefits. We verify your benefits for free." },
  { q: "What if I don't have insurance?", a: "Our Shine Ark Care Plan covers two cleanings, two exams, all routine X-rays, plus 20% off any treatment — $349/year. Designed for uninsured adults." },
  { q: "Do you offer payment plans?", a: "Yes — 0% APR financing for up to 24 months through CareCredit and Cherry. Plus an in-house payment plan for larger treatments." },
];

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Transparent Dental Pricing in RT Nagar, Bangalore" },
      { name: "description", content: "Transparent dental pricing in RT Nagar, Bengaluru. Cleanings from ₹179, crowns from ₹1,495, implants from ₹3,200. Insurance verified free, 0% financing." },
      { name: "keywords", content: "dental prices Bengaluru, dental cost Bangalore, cleaning cost RT Nagar, crown cost, implant cost Bangalore, transparent dental pricing" },
      { property: "og:title", content: "Transparent Dental Pricing — RT Nagar, Bengaluru" },
      { property: "og:description", content: "Real prices, no surprises. Every starting fee, in one place." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg">
        <div className="relative max-w-5xl mx-auto px-5 py-20 lg:py-28 text-center">
          <span className="badge-pill mx-auto"><Sparkles className="w-3 h-3" /> Honest pricing</span>
          <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight" style={{ lineHeight: "1.05" }}>
            Real prices, <span className="italic font-normal text-gradient">no surprises.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Every starting fee for every common treatment, published openly. Your exact cost is confirmed in writing after your exam — before anything happens.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-5 space-y-12">
          {TABLES.map((t) => (
            <div key={t.title}>
              <h2 className="font-display text-2xl font-semibold mb-4">{t.title}</h2>
              <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
                <table className="w-full text-sm">
                  <tbody>
                    {t.rows.map((r) => (
                      <tr key={r.service} className="border-b border-border/40 last:border-0">
                        <td className="px-5 py-4 text-foreground">{r.service}</td>
                        <td className="px-5 py-4 text-right font-display font-semibold text-foreground whitespace-nowrap">{r.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-secondary/30 border-y border-border/60">
        <div className="max-w-5xl mx-auto px-5">
          <div className="rounded-3xl p-10 lg:p-14 grid lg:grid-cols-5 gap-8 items-center" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}>
            <div className="lg:col-span-3 text-primary-foreground">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest bg-white/15 backdrop-blur px-2.5 py-1 rounded-full mb-4">Shine Ark Care Plan</span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight" style={{ lineHeight: "1.1" }}>No insurance? Pay one flat fee.</h2>
              <p className="mt-4 text-primary-foreground/85 max-w-md">Two cleanings, two exams, all X-rays, and 20% off any treatment — for $349/year.</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-card text-primary hover:bg-card/90 transition">Join the plan <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <ul className="lg:col-span-2 space-y-3 text-sm text-primary-foreground">
              {["2 cleanings/year", "2 exams + X-rays", "20% off any treatment", "No deductibles or waiting"].map((p) => (
                <li key={p} className="flex items-center gap-2.5 bg-white/10 backdrop-blur rounded-xl px-4 py-3"><CheckCircle2 className="w-4 h-4 flex-shrink-0" />{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHeader eyebrow="FAQ" title="Pricing & payment" accent="questions." align="center" />
          <div className="mt-10"><FAQ items={FAQ_ITEMS} /></div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}