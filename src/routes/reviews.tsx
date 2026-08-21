import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Quote, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { SOCIAL, absoluteUrl } from "@/lib/site-config";

/**
 * Patient reviews.
 *
 * The eight testimonials that used to live here were invented placeholder copy
 * carrying real-looking names, dates and "Google"/"Yelp" attributions — two of
 * them crediting dentists who do not work at this practice. Publishing invented
 * testimonials as genuine is a consumer-protection problem, so they were removed
 * rather than rewritten with Indian names.
 *
 * To populate this page, paste in reviews the practice has actually received
 * (Google Business Profile is the usual source) and set SOCIAL.googleReviews.
 * Keep `source` accurate to where each review was really posted.
 */
type Review = {
  name: string;
  rating: number;
  date: string;
  source: "Google" | "JustDial" | "Practo";
  service: string;
  text: string;
};

const REVIEWS: Review[] = [];

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Patient Reviews | Shine Ark Dental RT Nagar, Bengaluru" },
      { name: "description", content: "Read real patient reviews for Shine Ark Dental in RT Nagar, Bengaluru and see why families trust our gentle dental care." },
      { name: "keywords", content: "dentist reviews Bengaluru, patient feedback RT Nagar, best dental clinic Bangalore, Shine Ark Dental reviews" },
      { property: "og:title", content: "Patient Reviews | Shine Ark Dental RT Nagar, Bengaluru" },
      { property: "og:description", content: "Read real patient reviews for Shine Ark Dental in RT Nagar, Bengaluru and see why families trust our gentle dental care." },
      { property: "og:url", content: absoluteUrl("/reviews") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/reviews") }],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg">
        <div className="relative max-w-5xl mx-auto px-5 py-20 lg:py-28 text-center">
          <span className="badge-pill mx-auto"><Star className="w-3 h-3" /> Verified patient reviews</span>
          <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight" style={{ lineHeight: "1.05" }}>
            What our patients <span className="italic font-normal text-gradient">actually say.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Reviews our patients left on Google after their visits. No filtering, no incentives — and nothing written by us.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {SOCIAL.googleReviews && (
              <a href={SOCIAL.googleReviews} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold border border-border bg-card hover:bg-secondary/40">
                Read all Google reviews <ArrowRight className="w-4 h-4" />
              </a>
            )}
            {SOCIAL.justdial && (
              <a href={SOCIAL.justdial} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold border border-border bg-card hover:bg-secondary/40">
                Read on JustDial <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5">
          {REVIEWS.length === 0 && (
            <div className="rounded-3xl border border-border/60 bg-card p-10 text-center max-w-2xl mx-auto">
              <Quote className="w-7 h-7 text-primary mx-auto mb-4" />
              <p className="font-display text-xl font-semibold">Our reviews live on Google.</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
                We would rather send you to the unedited source than hand-pick quotes for our own website.
                Read what patients in RT Nagar have written, then judge for yourself.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={SOCIAL.googleReviews || "https://www.google.com/search?q=Shine+Ark+Dental+RT+Nagar+Bengaluru+reviews"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Read our Google reviews <ArrowRight className="w-4 h-4" />
                </a>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold border border-border bg-background hover:bg-secondary/50">
                  Book a visit
                </Link>
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REVIEWS.map((r) => (
              <article key={r.name + r.date} className="rounded-3xl bg-card border border-border/60 p-7 ring-frame">
                <Quote className="w-6 h-6 text-primary mb-4" />
                <p className="text-foreground leading-relaxed">{r.text}</p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="font-display font-semibold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.service} · {r.date}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />)}</div>
                    <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">{r.source}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/30 border-y border-border/60">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <SectionHeader eyebrow="Be next" title="Ready to join the" accent="happy smiles?" align="center" />
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-95 transition active:scale-[0.97]" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}>
            Book your visit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}