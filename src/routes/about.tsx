import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Heart, Leaf, Users, Stamp, BadgeCheck, Star, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { TrustBar } from "@/components/TrustBar";
import teamImg from "@/assets/dr-allan-jebaseeli.webp";
import studioImg from "@/assets/clinic-lounge.webp";
import smileImg from "@/assets/clinic-reception.webp";
import heroImg from "@/assets/clinic-treatment.webp";
import { DOCTORS, LEADERSHIP, absoluteUrl } from "@/lib/site-config";
import samuelImg from "@/assets/samuel-cofounder.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Shine Ark Dental | RT Nagar, Bengaluru" },
      { name: "description", content: "Meet the Shine Ark Dental team in RT Nagar, Bengaluru and discover our gentle, modern approach to family, cosmetic, and restorative dentistry." },
      { name: "keywords", content: "about Shine Ark Dental, dentist team Bengaluru, family dental clinic RT Nagar, modern dental care Bengaluru" },
      { property: "og:title", content: "About Shine Ark Dental | RT Nagar, Bengaluru" },
      { property: "og:description", content: "Meet the Shine Ark Dental team in RT Nagar, Bengaluru and discover our gentle, modern approach to family, cosmetic, and restorative dentistry." },
      { property: "og:url", content: absoluteUrl("/about") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/about") },
    ],
  }),
  component: AboutPage,
});

/** Real photos keyed by doctor slug; a doctor without one falls back to initials. */
const DOCTOR_PHOTOS: Record<string, string | undefined> = {
  "dr-allan-jebaseeli": teamImg,
  samuel: samuelImg,
};

const TEAM = [
  // Sourced from DOCTORS in site-config so the team is defined in exactly one place.
  ...DOCTORS.map((d) => ({
    slug: d.slug,
    verified: true,
    name: d.name,
    role: d.role,
    bio: d.bio,
    initials: d.initials,
    credentials: d.credentials,
    photo: DOCTOR_PHOTOS[d.slug],
  })),
  ...LEADERSHIP.map((m) => ({
    slug: m.slug,
    verified: false,
    name: m.name,
    role: m.role,
    bio: m.bio,
    initials: m.initials,
    credentials: m.credentials,
    photo: DOCTOR_PHOTOS[m.slug],
  })),
  // TODO_TEAM: replace with the practice's actual hygienist and coordinator.
];

const VALUES = [
  { icon: Heart, title: "Gentle by default", desc: "We use the lightest tools, the softest words, and the kindest pace we can." },
  { icon: Leaf, title: "Calm environment", desc: "Soft music, weighted blankets, dimmable lights. Anxiety has no home here." },
  { icon: Award, title: "Modern standards", desc: "Digital scans, 3D imaging, and continuing education are the baseline, not bonuses." },
  { icon: Users, title: "Whole family welcome", desc: "From toddlers to grandparents — we treat every age with the same care." },
];

const AWARDS = [
  // TODO_AWARDS: list only credentials the practice actually holds, with evidence.
  { label: "Dental Council of India", year: "Registered practice" },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg animate-gradient-shift">
        <div className="absolute inset-0 dot-grid-bg opacity-[0.3] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="relative max-w-6xl mx-auto px-5 py-20 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="badge-pill"><Sparkles className="w-3 h-3" /> Our story · since 2004</span>
            <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.05" }}>
              Dentistry built around <span className="italic font-normal text-gradient">how you feel.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Shine Ark began with a simple idea: most people don't love going to the dentist — and that's a design problem, not a personality flaw.
              We rebuilt the entire experience from the ground up, from the soft lighting to the way we explain treatment plans.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            <img src={teamImg} alt="Dr. Allan Jebaseeli MDS, chief dentist and founder of Shine Ark Dental" loading="lazy" className="col-span-2 row-span-2 rounded-3xl object-cover object-top w-full h-full ring-frame border border-border/60" />
            <img src={studioImg} alt="Patient lounge at Shine Ark Dental" loading="lazy" className="rounded-2xl object-cover aspect-square ring-frame border border-border/60" />
            <img src={smileImg} alt="Reception at Shine Ark Dental" loading="lazy" className="rounded-2xl object-cover aspect-square ring-frame border border-border/60" />
            <img src={heroImg} alt="Dr. Allan Jebaseeli treating a patient" loading="lazy" className="col-span-3 rounded-2xl object-cover object-[center_30%] h-32 ring-frame border border-border/60" />
          </div>
        </div>
      </section>

      {/* Awards strip */}
      <section className="border-y border-border/60 bg-background">
        <div className="max-w-6xl mx-auto px-5 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {AWARDS.map((a) => (
            <div key={a.label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary/10 flex-shrink-0">
                <Stamp className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-semibold text-foreground text-sm">{a.label}</p>
                <p className="text-xs text-muted-foreground">{a.year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.1" }}>
              A quieter approach to a noisy field.
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {/* TODO_STATS: replace with verified patient count, years open and Google rating. */}
              <Stat num="MDS" label="Qualified chief dentist" />
              <Stat num="6" label="Days a week" />
              <Stat num="9:30 PM" label="Open until" />
              <Stat num="12+" label="Treatments offered" />
            </div>
          </div>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              We opened our first chair in 2004 with one chair and a lot of belief. Two decades and twelve thousand patients later,
              we're still the same kind of practice — small enough to remember your name, modern enough to handle anything that comes up.
            </p>
            <p>
              Our team brings together specialists in cosmetic, restorative, and family dentistry, working under one roof so your
              care is coordinated, calm, and never rushed. Every operatory uses iTero digital scanners and CBCT 3D imaging — no goopy impressions, no guesswork.
            </p>
            <p>
              We're registered with the Dental Council of India, handle patient data under the Digital Personal Data Protection Act, and follow current infection-control protocol on every instrument we use.
              But what we really care about is the small stuff — the warm towel, the right music, the moment we sit down and actually listen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-28 bg-secondary/40 border-y border-border/60">
        <div className="max-w-6xl mx-auto px-5">
          <div className="mb-14">
            <SectionHeader eyebrow="What we believe" title="The Shine Ark" accent="difference." align="center" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-3xl bg-card border border-border/60 p-7 ring-frame beam-card hover:-translate-y-1 transition">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "var(--gradient-primary)" }}>
                  <v.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <div className="mb-14">
            <SectionHeader eyebrow="Meet the team" title="The people" accent="you'll see." align="center" description="The co-founders behind Shine Ark Dental — one runs the chair, the other runs everything around it." />
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {TEAM.map((t) => (
              <div key={t.name} id={t.slug} className="rounded-3xl bg-card border border-border/60 p-5 ring-frame group scroll-mt-28">
                <div className="aspect-[4/5] w-full rounded-2xl flex items-end p-5 mb-5 relative overflow-hidden" style={{ background: "var(--gradient-primary)" }}>
                  <div className="absolute inset-0 dot-grid-bg opacity-30" />
                  {t.verified && (<span className="absolute top-4 right-4 z-10 rounded-full bg-black/30 px-2 py-0.5 text-[10px] uppercase tracking-widest text-primary-foreground inline-flex items-center gap-1"><BadgeCheck className="w-3 h-3" /> Verified</span>)}
                  {t.photo ? (
                    <img src={t.photo} alt={`${t.name}, ${t.role}`} width={900} height={1234} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
                  ) : (
                    <span className="font-display text-6xl font-bold text-primary-foreground tracking-tight relative">{t.initials}</span>
                  )}
                </div>
                <h3 className="font-display font-semibold text-foreground">{t.name}</h3>
                <p className="text-xs uppercase tracking-widest text-primary mt-1">{t.role}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.bio}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {t.credentials.map((c) => (
                    <span key={c} className="text-[10px] font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <TrustBar />
            <div className="mt-8" />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all active:scale-[0.97]"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
            >
              Come say hello
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div className="rounded-2xl bg-card border border-border/60 p-5 ring-frame">
      <p className="font-display text-3xl font-bold text-foreground tracking-tight flex items-baseline gap-1">
        {num}
        <Star className="w-3 h-3 text-primary opacity-0" />
      </p>
      <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{label}</p>
    </div>
  );
}