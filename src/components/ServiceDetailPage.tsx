import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone, Calendar, Star } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ, type FAQItem } from "@/components/FAQ";
import { TrustBar } from "@/components/TrustBar";
import { NAP, TEL_HREF } from "@/lib/site-config";

export type ServiceDetail = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  priceFrom?: string;
  duration?: string;
  visits?: string;
  benefits: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  includes: string[];
  faqs: FAQItem[];
};

export function ServiceDetailPage({ data }: { data: ServiceDetail }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg animate-gradient-shift">
        <div className="absolute inset-0 dot-grid-bg opacity-[0.3] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="relative max-w-5xl mx-auto px-5 py-20 lg:py-28">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-foreground">Home</Link> <span className="px-1">/</span>
            <Link to="/services" className="hover:text-foreground">Services</Link> <span className="px-1">/</span>
            <span className="text-foreground">{data.title}</span>
          </nav>
          <span className="badge-pill"><Star className="w-3 h-3" /> {data.eyebrow}</span>
          <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.05" }}>
            {data.title} <span className="italic font-normal text-gradient">{data.accent}</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">{data.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-95 transition active:scale-[0.97]"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
            >
              <Calendar className="w-4 h-4" /> Book a consultation
            </Link>
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold border border-border bg-card hover:bg-secondary/40 transition"
            >
              <Phone className="w-4 h-4" /> {NAP.phoneDisplay}
            </a>
          </div>
          {(data.priceFrom || data.duration || data.visits) && (
            <dl className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
              {data.priceFrom && (
                <div className="rounded-2xl bg-card border border-border/60 p-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Starting at</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-foreground">{data.priceFrom}</dd>
                </div>
              )}
              {data.duration && (
                <div className="rounded-2xl bg-card border border-border/60 p-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Per visit</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-foreground">{data.duration}</dd>
                </div>
              )}
              {data.visits && (
                <div className="rounded-2xl bg-card border border-border/60 p-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Visits</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-foreground">{data.visits}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-5">
          <SectionHeader eyebrow="Why patients choose us" title="What makes it" accent="different here." />
          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {data.benefits.map((b) => (
              <div key={b.title} className="rounded-3xl bg-card border border-border/60 p-7 ring-frame beam-card">
                <h3 className="font-display text-xl font-semibold text-foreground">{b.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-secondary/30 border-y border-border/60">
        <div className="max-w-5xl mx-auto px-5">
          <SectionHeader eyebrow="What to expect" title="The process," accent="step by step." />
          <ol className="mt-12 space-y-5">
            {data.process.map((p) => (
              <li key={p.step} className="rounded-2xl bg-card border border-border/60 p-6 flex gap-5 items-start">
                <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center font-display font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                  {p.step}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1.5 text-muted-foreground leading-relaxed">{p.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeader eyebrow="Included" title="What's in" accent="your treatment." />
            <ul className="mt-8 space-y-3">
              {data.includes.map((i) => (
                <li key={i} className="flex items-start gap-3 text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl p-8 lg:p-10" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}>
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground" style={{ lineHeight: "1.15" }}>
              Not sure if {data.title.toLowerCase()} is right for you?
            </h3>
            <p className="mt-4 text-primary-foreground/85">
              Book a free 20-minute consultation. We'll examine, take photos, and explain your options — no pressure to book treatment.
            </p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-card text-primary hover:bg-card/90 transition">
              Book free consult <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHeader eyebrow="FAQ" title="Common questions" accent="answered." align="center" />
          <div className="mt-10">
            <FAQ items={data.faqs} />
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

/** JSON-LD MedicalProcedure + FAQPage schema for a service page. */
export function serviceJsonLd(opts: { name: string; description: string; url: string; faqs: FAQItem[]; priceFrom?: string }) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: opts.name,
      description: opts.description,
      url: opts.url,
      provider: {
        "@type": "Dentist",
        "@id": "#shine-ark-dental",
        name: "Shine Ark Dental",
        url: "/",
        address: {
          "@type": "PostalAddress",
          streetAddress: "RT Nagar, Bengaluru",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
      },
      areaServed: { "@type": "City", name: "RT Nagar, Bengaluru" },
      ...(opts.priceFrom
        ? { offers: { "@type": "Offer", price: opts.priceFrom, priceCurrency: "USD", availability: "https://schema.org/InStock" } }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: opts.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
        { "@type": "ListItem", position: 3, name: opts.name, item: opts.url },
      ],
    },
  ];
}