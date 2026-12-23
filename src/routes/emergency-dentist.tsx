import { useState, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Clock, AlertCircle, AlertTriangle, CheckCircle2, ArrowRight, Snowflake, Pill, Droplets, Ban, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ } from "@/components/FAQ";
import { NAP, TEL_HREF, absoluteUrl } from "@/lib/site-config";
import { BUSINESS_ID, POSTAL_ADDRESS } from "@/lib/business-jsonld";

/** Emergency calls go to the clinic's main number. */
const TRIAGE_PHONE_DISPLAY = NAP.phoneDisplay;
const TRIAGE_TEL_HREF = TEL_HREF;

const SYMPTOMS = [
  {
    title: "Severe, Throbbing Toothache",
    severity: "high" as const,
    description: "Often a root nerve infection or abscess. Needs same-day relief to prevent spread.",
    action: "Call immediately — we can start pain relief today.",
    guide: true,
  },
  {
    title: "Knocked-Out Adult Tooth",
    severity: "high" as const,
    description: "Time-critical: re-implantation success drops sharply after 60 minutes.",
    action: "Call immediately — keep the tooth in milk or saliva.",
    guide: false,
  },
  {
    title: "Localized Swelling or Abscess",
    severity: "high" as const,
    description: "Swelling with pain can signal a spreading bacterial infection.",
    action: "Call immediately — may need drainage and antibiotics.",
    guide: false,
  },
  {
    title: "Severely Cracked or Broken Tooth",
    severity: "moderate" as const,
    description: "Exposed dentin or nerve can cause sharp pain and sensitivity.",
    action: "Same-day visit recommended — we'll protect the nerve.",
    guide: false,
  },
  {
    title: "Lost Crown or Filling",
    severity: "moderate" as const,
    description: "The tooth underneath is vulnerable to breakage and decay.",
    action: "Same-day visit recommended — we can re-cement or temporize.",
    guide: false,
  },
];

const DIAGNOSIS_STEPS = [
  { icon: Droplets, text: "Rinse with warm salt water to flush any food debris." },
  { icon: Pill, text: "Take an over-the-counter anti-inflammatory like Ibuprofen." },
  { icon: Ban, text: "Never place aspirin directly against the gums — it will burn the tissue." },
  { icon: Snowflake, text: "Apply a cold ice pack to the cheek for 15 minutes to reduce throbbing." },
];

const PRICING = [
  { label: "Triage Exam + Targeted X-Ray", price: "₹400", flat: true },
  { label: "Extraction (simple)", price: "from ₹1,200" },
  { label: "Temporary Filling", price: "from ₹800" },
  { label: "Crown Re-cementation", price: "from ₹1,000" },
  { label: "Root Canal (start / pain relief)", price: "from ₹2,500" },
  { label: "Abscess Drainage", price: "from ₹1,500" },
];

const FAQ_ITEMS = [
  { q: "What counts as a dental emergency?", a: "Severe pain, swelling, knocked-out tooth, broken tooth with sharp edges, lost crown or filling, dental trauma after an accident, or uncontrolled bleeding after extraction. When in doubt — call us." },
  { q: "Do you take walk-ins?", a: "Yes. Call first if possible so we can prepare and minimize your wait, but we never turn away a true emergency during open hours." },
  { q: "What if I'm not a current patient?", a: "Emergency care is open to everyone — no prior relationship required. Bring ID, insurance card if you have one, and any medications you're taking." },
  { q: "How much does an emergency visit cost?", a: "The triage exam and targeted X-ray is a flat ₹400. Any treatment — extraction, root canal start, temporary filling — is quoted to you at the visit before we proceed. UPI, cards and cash accepted." },
  { q: "Knocked-out tooth — what do I do?", a: "Pick it up by the crown (never the root). Rinse gently with milk or saline. If you can, place it back in the socket; otherwise store in milk and call us immediately. Re-implantation success drops sharply after 60 minutes." },
];

const STEPS = [
  { icon: AlertCircle, title: "Stay calm, call us first", description: `Call ${NAP.phoneDisplay}. We'll triage in under a minute and tell you exactly what to do next.` },
  { icon: Clock, title: "Same-day appointment", description: "During open hours we fit emergencies in the same day. Outside hours, call or WhatsApp and we'll arrange the earliest possible slot, including during the afternoon break and on Sunday." },
  { icon: CheckCircle2, title: "Pain relief first", description: "Our priority is getting you out of pain at this visit. Definitive treatment can be scheduled afterwards." },
];

export const Route = createFileRoute("/emergency-dentist")({
  head: () => ({
    meta: [
      { title: "Emergency Dentist in RT Nagar, Bangalore | Same-Day Dental Care – Shine Ark Dental" },
      { name: "description", content: "Same-day emergency dental care in RT Nagar, Bengaluru for tooth pain, broken teeth, swelling, abscesses, lost crowns, and urgent dental problems." },
      { name: "keywords", content: "emergency dentist RT Nagar, emergency dentist Bengaluru, same-day dentist Bangalore, tooth pain treatment Bengaluru, broken tooth RT Nagar" },
      { property: "og:title", content: "Emergency Dentist in RT Nagar, Bangalore | Same-Day Dental Care – Shine Ark Dental" },
      { property: "og:description", content: "Same-day emergency dental care in RT Nagar, Bengaluru for tooth pain, broken teeth, swelling, abscesses, lost crowns, and urgent dental problems." },
      { property: "og:url", content: absoluteUrl("/emergency-dentist") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Emergency Dentist in RT Nagar, Bengaluru | Shine Ark Dental" },
      { name: "twitter:description", content: "Same-day emergency dental care in RT Nagar, Bengaluru for urgent dental problems." },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/emergency-dentist") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["EmergencyService", "Dentist"],
          name: "Shine Ark Dental — Emergency Dentist in RT Nagar",
          url: absoluteUrl("/emergency-dentist"),
          parentOrganization: { "@id": BUSINESS_ID },
          address: POSTAL_ADDRESS,
          areaServed: { "@type": "Place", name: "RT Nagar, Bengaluru" },
          availableService: {
            "@type": "MedicalProcedure",
            name: "Emergency Dental Care",
          },
          telephone: NAP.phone,
        }),
      },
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
  component: EmergencyPage,
});

function EmergencyPage() {
  const [activeSymptom, setActiveSymptom] = useState<string | null>(null);
  const diagnosisRef = useRef<HTMLElement>(null);

  const handleSymptomClick = (title: string, opensGuide: boolean) => {
    const isSame = activeSymptom === title;
    setActiveSymptom(isSame ? null : title);
    if (opensGuide && !isSame && diagnosisRef.current) {
      diagnosisRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg">
        <div className="relative max-w-5xl mx-auto px-5 py-20 lg:py-28 text-center">
          <span className="badge-pill mx-auto"><AlertCircle className="w-3 h-3" /> Same-day emergency care</span>
          <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight" style={{ lineHeight: "1.05" }}>
            Emergency dentist in RT Nagar, <span className="italic font-normal text-gradient">same-day relief.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Dealing with a broken tooth, a lost crown, or agonizing throbbing nerve pain? We hold triage slots open daily in our RT Nagar, Bengaluru clinic specifically to resolve pain immediately.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={TRIAGE_TEL_HREF}
              className="inline-flex items-center gap-2 rounded-xl px-8 py-5 text-base font-semibold text-primary-foreground hover:opacity-95 transition active:scale-[0.97]"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}
            >
              <Phone className="w-5 h-5" /> Call now: {TRIAGE_PHONE_DISPLAY}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-8 py-5 text-base font-semibold border border-border bg-card hover:bg-secondary/40 transition"
            >
              Or request a callback <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Clock className="w-3.5 h-3.5" /> Triage from 9:30 AM Mon–Sat, 6 PM Sunday
          </p>
        </div>
      </section>

      {/* STEP 1 — Symptom severity grid */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5">
          <SectionHeader
            eyebrow="Step 1 — Identify"
            title="Match your symptom,"
            accent="get your severity."
            align="center"
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SYMPTOMS.map((s) => {
              const high = s.severity === "high";
              const isActive = activeSymptom === s.title;
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => handleSymptomClick(s.title, s.guide)}
                  aria-expanded={isActive}
                  className={`text-left rounded-2xl bg-card border p-6 ring-frame transition ${
                    isActive
                      ? "border-primary/60 shadow-[var(--shadow-ring)] -translate-y-0.5"
                      : "border-border/60 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        high
                          ? "bg-destructive/10 text-destructive"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {high ? "🚨 High severity" : "⚠️ Moderate"}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground transition-transform ${isActive ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold mt-4">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {isActive ? s.description : `Triage action: ${s.action}`}
                  </p>
                  {isActive && (
                    <p className="mt-4 text-sm font-medium text-primary flex items-center gap-1.5">
                      {s.guide ? "Open diagnosis guide below" : "Call triage to confirm next steps"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* STEP 2 — Biological diagnosis */}
      <section ref={diagnosisRef} className="py-20 bg-secondary/30 border-y border-border/60 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3">Step 2 — Biological diagnosis</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight" style={{ lineHeight: "1.1" }}>
              Severe, throbbing toothache <span className="italic font-normal text-gradient">guide.</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Usually signals a root nerve infection or dental abscess. Requires immediate localized clinical relief — but these at-home steps will reduce pain while you travel to us.
            </p>
            <ol className="mt-7 space-y-3">
              {DIAGNOSIS_STEPS.map((step, i) => (
                <li key={i} className="flex gap-4 rounded-2xl bg-card border border-border/60 p-4">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                    {i + 1}
                  </div>
                  <div className="flex items-start gap-3">
                    <step.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="rounded-3xl bg-card border border-border/60 p-7 ring-frame lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">Estimated diagnostic fee</p>
            <p className="font-display text-3xl font-bold mt-2">₹400</p>
            <p className="text-sm text-muted-foreground mt-1">Emergency Exam + Targeted X-Ray</p>
            <Link
              to="/contact"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-95 transition"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
            >
              Request urgent slot <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={TRIAGE_TEL_HREF}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-border bg-background hover:bg-secondary/40 transition"
            >
              <Phone className="w-4 h-4" /> Call: {TRIAGE_PHONE_DISPLAY}
            </a>
          </aside>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5">
          <SectionHeader eyebrow="How it works" title="From call" accent="to relief." align="center" />
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {STEPS.map((s) => (
              <div key={s.title} className="rounded-3xl bg-card border border-border/60 p-7 ring-frame">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "var(--gradient-primary)" }}>
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-secondary/30 border-y border-border/60">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHeader eyebrow="Transparent pricing" title="Emergency" accent="treatment fees." align="center" />
          <div className="mt-10 rounded-3xl bg-card border border-border/60 ring-frame overflow-hidden">
            {PRICING.map((p, i) => (
              <div
                key={p.label}
                className={`flex items-center justify-between px-6 py-4 ${
                  i !== 0 ? "border-t border-border/60" : ""
                } ${p.flat ? "bg-primary/5" : ""}`}
              >
                <span className="text-sm font-medium">{p.label}</span>
                <span className={`font-display font-semibold ${p.flat ? "text-primary" : "text-foreground"}`}>{p.price}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground text-center">
            Final treatment quoted at the visit before we proceed. UPI, cards and cash accepted.
          </p>
        </div>
      </section>

      <section className="py-20 bg-secondary/30 border-y border-border/60">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHeader eyebrow="What we treat" title="Common dental" accent="emergencies." align="center" />
          <ul className="mt-10 grid sm:grid-cols-2 gap-3">
            {["Severe toothache", "Knocked-out tooth", "Broken or chipped tooth", "Lost crown or filling", "Abscess or swelling", "Soft-tissue injury", "Post-op bleeding", "Cracked denture", "Stuck food causing pain", "Bracket / wire emergencies"].map((i) => (
              <li key={i} className="flex items-center gap-2.5 rounded-xl bg-card border border-border/60 px-4 py-3">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ER bypass warning */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-5">
          <div className="rounded-3xl border-2 border-destructive/30 bg-destructive/5 p-8 lg:p-10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-destructive/15 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-destructive">When to bypass us</p>
                <h3 className="font-display text-2xl lg:text-3xl font-bold mt-2" style={{ lineHeight: "1.15" }}>
                  Head straight to the ER instead.
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  If your dental emergency is joined by marked facial swelling extending into your jaw or neck, a fever above <strong className="text-foreground">38.5°C</strong>, or any difficulty breathing, swallowing, or closing your airway — seek immediate treatment at your nearest hospital emergency department.
                </p>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  These symptoms signal systemic bacterial spread that requires immediate emergency IV antibiotics — care a dental office cannot deliver.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHeader eyebrow="FAQ" title="Emergency" accent="care answers." align="center" />
          <div className="mt-10"><FAQ items={FAQ_ITEMS} /></div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
