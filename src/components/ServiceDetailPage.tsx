import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone, Calendar, Star } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ, type FAQItem } from "@/components/FAQ";
import { TrustBar } from "@/components/TrustBar";
import { LocalClinicSection } from "@/components/LocalClinicSection";
import { GoogleReviewsSection } from "@/components/GoogleReviews";
import { NAP, TEL_HREF } from "@/lib/site-config";
import clinicTreatmentImg from "@/assets/clinic-treatment.webp";

const DEFAULT_IMAGE = {
  src: clinicTreatmentImg,
  alt: "Dr. Allan Jebaseeli MDS treating a patient at Shine Ark Dental, RT Nagar",
  width: 1200,
  height: 960,
};

export type ServiceDetail = {
  eyebrow: string;
  /** First part of the H1. */
  title: string;
  /** Short name for the breadcrumb and CTA when `title` is long; defaults to `title`. */
  shortName?: string;
  accent: string;
  intro: string;
  priceFrom?: string;
  duration?: string;
  visits?: string;
  benefits: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  includes: string[];
  faqs: FAQItem[];
  /** Lower-case service name for local copy, e.g. "root canal treatment". */
  localName?: string;
  /** Photo shown under the intro; defaults to the clinic treatment photo. */
  image?: { src: string; alt: string; width: number; height: number };
  /** Treatment options / tiers shown as cards, e.g. implant types. */
  options?: {
    eyebrow: string;
    title: string;
    accent: string;
    description?: string;
    items: { name: string; price?: string; description: string; to?: string }[];
  };
  /** Side-by-side comparison table, e.g. implant vs bridge vs denture. */
  comparison?: {
    eyebrow: string;
    title: string;
    accent: string;
    columns: string[];
    rows: { label: string; values: string[] }[];
    note?: string;
  };
  /** "Is it right for me?" checklist. */
  suitability?: { title: string; items: string[] }[];
  /** Related treatment pages, linked under the FAQ. */
  related?: { label: string; to: string }[];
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
            <span className="text-foreground">{data.shortName ?? data.title}</span>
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

      <section className="pt-4">
        <div className="max-w-5xl mx-auto px-5">
          {(() => {
            const img = data.image ?? DEFAULT_IMAGE;
            return (
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                className="w-full h-64 sm:h-80 lg:h-[420px] object-cover rounded-3xl border border-border/60"
                style={{ boxShadow: "var(--shadow-elevated)" }}
              />
            );
          })()}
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

      {data.options && (
        <section className="pb-20 lg:pb-24">
          <div className="max-w-5xl mx-auto px-5">
            <SectionHeader eyebrow={data.options.eyebrow} title={data.options.title} accent={data.options.accent} description={data.options.description} />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.options.items.map((o) => {
                const body = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-foreground">{o.name}</h3>
                      {o.to && <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-1.5" />}
                    </div>
                    {o.price && <p className="mt-1 text-sm font-semibold text-primary">{o.price}</p>}
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{o.description}</p>
                  </>
                );
                const cls = "block h-full rounded-2xl bg-card border border-border/60 p-6";
                return o.to ? (
                  <Link key={o.name} to={o.to} className={`${cls} hover:border-primary/50 transition`}>{body}</Link>
                ) : (
                  <div key={o.name} className={cls}>{body}</div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {data.comparison && (
        <section className="pb-20 lg:pb-24">
          <div className="max-w-5xl mx-auto px-5">
            <SectionHeader eyebrow={data.comparison.eyebrow} title={data.comparison.title} accent={data.comparison.accent} />
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border/60 bg-card">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="bg-secondary/40">
                    <th scope="col" className="text-left p-4 font-semibold text-muted-foreground w-1/4"><span className="sr-only">Feature</span></th>
                    {data.comparison.columns.map((c, i) => (
                      <th key={c} scope="col" className={`text-left p-4 font-display font-semibold ${i === 0 ? "text-primary" : "text-foreground"}`}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.comparison.rows.map((r) => (
                    <tr key={r.label} className="border-t border-border/60 align-top">
                      <th scope="row" className="text-left p-4 font-semibold text-foreground">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={`p-4 leading-relaxed ${i === 0 ? "text-foreground" : "text-muted-foreground"}`}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.comparison.note && <p className="mt-4 text-xs text-muted-foreground">{data.comparison.note}</p>}
          </div>
        </section>
      )}

      {data.suitability && (
        <section className="pb-20 lg:pb-24">
          <div className="max-w-5xl mx-auto px-5">
            <SectionHeader eyebrow="Is it right for me?" title="Who it" accent="suits best." />
            <div className="mt-10 grid md:grid-cols-2 gap-5">
              {data.suitability.map((g) => (
                <div key={g.title} className="rounded-2xl bg-card border border-border/60 p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">{g.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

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
              Not sure if {(data.shortName ?? data.title).toLowerCase()} is right for you?
            </h3>
            <p className="mt-4 text-primary-foreground/85">
              Book a consultation at our RT Nagar clinic. We'll examine, take X-rays if needed, and explain your options and costs — no pressure to book treatment.
            </p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-card text-primary hover:bg-card/90 transition">
              Book a consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-secondary/30 border-y border-border/60">
        <div className="max-w-5xl mx-auto px-5">
          <SectionHeader eyebrow="Patient reviews" title="What patients" accent="say on Google." />
          <GoogleReviewsSection limit={3} className="mt-10" />
        </div>
      </section>

      <LocalClinicSection service={data.localName ?? (data.shortName ?? data.title).toLowerCase()} />

      <section className="py-20 lg:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-5">
          <SectionHeader eyebrow="FAQ" title="Common questions" accent="answered." align="center" />
          <div className="mt-10">
            <FAQ items={data.faqs} />
          </div>
          {data.related && data.related.length > 0 && (
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground text-center">Related treatments</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {data.related.map((r) => (
                  <Link key={r.to} to={r.to} className="rounded-full border border-border/60 bg-card px-4 py-2 text-sm text-foreground hover:border-primary/50 transition">
                    {r.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div className="mt-10">
            <TrustBar />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}