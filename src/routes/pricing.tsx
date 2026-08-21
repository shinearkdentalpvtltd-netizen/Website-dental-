import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ } from "@/components/FAQ";
import { rupees, absoluteUrl } from "@/lib/site-config";

/**
 * Indicative fees for the Bengaluru market, in rupees.
 *
 * Amounts are numbers so `rupees()` decides formatting in one place and the
 * Indian digit grouping (2,75,000) stays consistent everywhere.
 *
 * TODO_FEES: confirm every figure against the practice's actual fee schedule
 * before launch. These are realistic local market rates, not quoted prices.
 */
type Row = { service: string; amount: number; from?: boolean; note?: string };

const TABLES: { title: string; rows: Row[] }[] = [
  {
    title: "Preventive",
    rows: [
      { service: "New patient exam + X-rays", amount: 500 },
      { service: "Scaling & polishing (healthy gums)", amount: 1500 },
      { service: "Child cleaning (under 13)", amount: 1000 },
      { service: "Deep cleaning / root planing (per quadrant)", amount: 2500 },
      { service: "Fluoride varnish", amount: 800 },
      { service: "Custom night guard", amount: 6000 },
    ],
  },
  {
    title: "Emergency / Triage",
    rows: [
      { service: "Triage exam + targeted X-ray", amount: 400 },
      { service: "Temporary filling", amount: 800, from: true },
      { service: "Crown re-cementation", amount: 1000, from: true },
      { service: "Abscess drainage", amount: 1500, from: true },
      { service: "Simple extraction", amount: 1200, from: true },
      { service: "Root canal (pain relief start)", amount: 2500, from: true },
    ],
  },
  {
    title: "Restorative",
    rows: [
      { service: "Tooth-coloured filling (1 surface)", amount: 1200, from: true },
      { service: "Root canal — front tooth", amount: 4500, from: true },
      { service: "Root canal — molar", amount: 7000, from: true },
      { service: "Porcelain-fused-to-metal crown", amount: 6000, from: true },
      { service: "Zirconia crown", amount: 12000, from: true },
      { service: "Surgical / wisdom tooth extraction", amount: 4000, from: true },
    ],
  },
  {
    title: "Cosmetic",
    rows: [
      { service: "In-clinic whitening", amount: 12000 },
      { service: "Take-home whitening kit", amount: 7000 },
      { service: "Composite bonding (per tooth)", amount: 3000, from: true },
      { service: "Porcelain veneer (per tooth)", amount: 14000, from: true },
    ],
  },
  {
    title: "Implants & Aligners",
    rows: [
      { service: "Single tooth implant (all-inclusive)", amount: 30000, from: true },
      { service: "Full-arch fixed teeth (per arch)", amount: 275000, from: true },
      { service: "Metal braces", amount: 30000, from: true },
      { service: "Clear aligners — Lite", amount: 90000, from: true },
      { service: "Clear aligners — Comprehensive", amount: 180000, from: true },
    ],
  },
];

/** "From ₹30,000" / "₹1,500" */
function priceLabel(row: Row): string {
  return row.from ? `From ${rupees(row.amount)}` : rupees(row.amount);
}

const FAQ_ITEMS = [
  { q: "Are these final prices?", a: "These are starting fees for a straightforward case. After your exam we give you a written, itemised treatment plan with exact costs — no surprises later." },
  { q: "Does health insurance cover dental treatment?", a: "In India routine dentistry is usually paid out of pocket. Cover normally comes through a corporate or group OPD plan, an OPD rider on your health policy, or cashless approval for surgical procedures. Share your policy details and we will check what applies to you, free." },
  { q: "Do you offer EMI or payment plans?", a: "Yes. No-cost EMI over 3, 6 or 9 months is available on most debit and credit cards for treatments above ₹10,000, and we can split larger implant or full-mouth plans across stages of treatment." },
  { q: "How do I pay?", a: "UPI, cash, debit and credit cards, and net banking. A GST invoice is issued for every payment." },
  { q: "Is there a plan for patients without any cover?", a: "Yes — the Shine Ark Care Plan covers two scalings, two exams and routine X-rays for the year, plus 20% off any further treatment, for ₹4,000 a year." },
];

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Transparent Dental Pricing in RT Nagar, Bangalore" },
      { name: "description", content: "Transparent dental pricing in RT Nagar, Bengaluru. Scaling from ₹1,500, crowns from ₹6,000, implants from ₹30,000. No-cost EMI available and free policy checks." },
      { name: "keywords", content: "dental prices Bengaluru, dental cost Bangalore, cleaning cost RT Nagar, crown cost, implant cost Bangalore, transparent dental pricing" },
      { property: "og:title", content: "Transparent Dental Pricing — RT Nagar, Bengaluru" },
      { property: "og:description", content: "Real prices, no surprises. Every starting fee, in one place." },
      { property: "og:url", content: absoluteUrl("/pricing") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/pricing") }],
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
                        <td className="px-5 py-4 text-right font-display font-semibold text-foreground whitespace-nowrap">{priceLabel(r)}</td>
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
              <p className="mt-4 text-primary-foreground/85 max-w-md">Two cleanings, two exams, all X-rays, and 20% off any treatment — for ₹4,000 a year.</p>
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