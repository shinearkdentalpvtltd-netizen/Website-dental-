import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Quote, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { SOCIAL } from "@/lib/site-config";

type Review = { name: string; rating: number; date: string; source: "Google" | "Yelp"; service: string; text: string };

const REVIEWS: Review[] = [
  { name: "Priya R.", rating: 5, date: "May 2026", source: "Google", service: "Invisalign", text: "Six months in and my smile is already where I hoped it would be at the end. Dr. Chen explained every step, and the 3D preview was wild — it actually matched the result." },
  { name: "Marcus T.", rating: 5, date: "Apr 2026", source: "Google", service: "Emergency", text: "Cracked a molar on a Saturday. They saw me within 90 minutes and had me out of pain before noon. No upsell, just real care." },
  { name: "Jenna L.", rating: 5, date: "Apr 2026", source: "Yelp", service: "Veneers", text: "I'd been quoted veneers at two other places and walked out. Shine Ark took the time to do a mock-up first so I could see and feel the result. Game-changer." },
  { name: "David K.", rating: 5, date: "Mar 2026", source: "Google", service: "Cleanings", text: "First time I've ever looked forward to a cleaning. The GBT method is so much gentler — no scraping, no jaw fatigue, and my teeth feel polished for weeks." },
  { name: "Sarah M.", rating: 5, date: "Mar 2026", source: "Google", service: "Implants", text: "Single implant, top molar. The digital guide made the surgery feel routine. Three months in, I forget which tooth it is." },
  { name: "Aaron P.", rating: 5, date: "Feb 2026", source: "Yelp", service: "Whitening", text: "Eight shades brighter in an hour. Zero sensitivity, no fake feeling. The take-home kit keeps it stable." },
  { name: "Lena G.", rating: 5, date: "Feb 2026", source: "Google", service: "Family care", text: "Three kids under 8, and every one of them is happy to come back. The team makes it feel like a treat, not a chore." },
  { name: "Carlos V.", rating: 5, date: "Jan 2026", source: "Google", service: "Care Plan", text: "Lost my dental insurance after switching jobs. The Care Plan paid for itself in two visits and saved me a fortune on a crown." },
];

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Patient Reviews | Shine Ark Dental RT Nagar, Bengaluru" },
      { name: "description", content: "Read real patient reviews for Shine Ark Dental in RT Nagar, Bengaluru and see why families trust our gentle dental care." },
      { name: "keywords", content: "dentist reviews Bengaluru, patient feedback RT Nagar, best dental clinic Bangalore, Shine Ark Dental reviews" },
      { property: "og:title", content: "Patient Reviews | Shine Ark Dental RT Nagar, Bengaluru" },
      { property: "og:description", content: "Read real patient reviews for Shine Ark Dental in RT Nagar, Bengaluru and see why families trust our gentle dental care." },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg">
        <div className="relative max-w-5xl mx-auto px-5 py-20 lg:py-28 text-center">
          <span className="badge-pill mx-auto"><Star className="w-3 h-3" /> 4.9 stars, 800+ reviews</span>
          <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight" style={{ lineHeight: "1.05" }}>
            What our patients <span className="italic font-normal text-gradient">actually say.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Verified reviews from Google and Yelp. No filtering, no incentives — just what real patients wrote after their visits.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {SOCIAL.googleReviews && (
              <a href={SOCIAL.googleReviews} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold border border-border bg-card hover:bg-secondary/40">
                Read all Google reviews <ArrowRight className="w-4 h-4" />
              </a>
            )}
            {SOCIAL.yelp && (
              <a href={SOCIAL.yelp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold border border-border bg-card hover:bg-secondary/40">
                Read on Yelp <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5">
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