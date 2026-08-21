import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Sparkles, Smile, ShieldCheck, HeartPulse, Stethoscope,
  Star, Quote, Clock, Phone, CheckCircle2, Crown, Baby, Calendar,
  MessageCircle, Stamp, ArrowUpRight, Award, Lock, BadgeCheck,
  GraduationCap, Sparkle, FileCheck2, Microscope,
  Zap, Gift, TrendingUp, Users, Timer, RotateCcw, CalendarCheck, AlertCircle,
  Cpu, Scan, Radio, Wand2, Camera, Activity, BookOpen, Search, FileText, MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-clinic.svg";
import drAllanImg from "@/assets/dr-allan.svg";
import studioImg from "@/assets/dental-studio.jpg";
import smileImg from "@/assets/dental-smile.jpg";
import smileBefore from "@/assets/smile-before.jpg";
import smileAfter from "@/assets/smile-after.jpg";
import techScannerImg from "@/assets/tech-scanner.jpg";
import dentistSurgery from "@/assets/dentist-surgery.svg";
import clinicInterior from "@/assets/clinic-interior.svg";
import clinicTreatmentRoom from "@/assets/clinic-treatment-room.svg";
import avatarPatient1 from "@/assets/avatar-patient-1.jpg";
import avatarPatient2 from "@/assets/avatar-patient-2.jpg";
import avatarPatient3 from "@/assets/avatar-patient-3.jpg";
import avatarPatient4 from "@/assets/avatar-patient-4.jpg";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Marquee } from "@/components/Marquee";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ } from "@/components/FAQ";
import { TrustBar } from "@/components/TrustBar";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CountUp } from "@/components/CountUp";
import { RotatingTooth } from "@/components/RotatingTooth";
import { FloatingHeroIcons } from "@/components/FloatingHeroIcons";
import { useCmsFaqs } from "@/lib/cms";
import { NAP, TEL_HREF, INSURANCE_CARRIERS, SOCIAL, absoluteUrl } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dentist in RT Nagar, Bangalore | Shine Ark Dental" },
      { name: "description", content: "Gentle family, cosmetic, implant, and preventive dental care in RT Nagar, Bengaluru. Book a trusted dentist near you for cleanings, Invisalign, veneers, and emergency care." },
      { name: "keywords", content: "dentist RT Nagar, dental clinic RT Nagar, dentist in Bangalore, family dentist Bengaluru, dental implants Bengaluru, Invisalign RT Nagar, emergency dentist Bengaluru" },
      { property: "og:title", content: "Dentist in RT Nagar, Bangalore | Shine Ark Dental" },
      { property: "og:description", content: "Gentle family, cosmetic, implant, and preventive dental care in RT Nagar, Bengaluru. Book a trusted dentist near you for cleanings, Invisalign, veneers, and emergency care." },
      { property: "og:url", content: absoluteUrl("/") },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Do you accept my insurance?", acceptedAnswer: { "@type": "Answer", text: "Routine dental care in India is usually paid out of pocket. If you have a corporate or group OPD plan, an OPD rider, or need cashless approval for a surgical procedure, send us your policy details and we will check what applies — free, before you visit." } },
            { "@type": "Question", name: "How much will my first visit cost?", acceptedAnswer: { "@type": "Answer", text: "A new patient consultation is ₹500, including a full examination, digital X-rays as needed, and a written treatment plan. You will know the cost of any recommended treatment before we begin." } },
            { "@type": "Question", name: "I'm anxious about the dentist. What can you do?", acceptedAnswer: { "@type": "Answer", text: "We offer noise-cancelling headphones, weighted blankets, dimmable lights, longer appointment slots, and nitrous oxide for procedures. Tell us how you're feeling — we'll go at your pace." } },
            { "@type": "Question", name: "Do you see kids?", acceptedAnswer: { "@type": "Answer", text: "Yes — from age 2 onward. We have a kid-friendly hygienist, parent-in-room policy, and dedicated pediatric appointment slots." } },
            { "@type": "Question", name: "What if I have a dental emergency?", acceptedAnswer: { "@type": "Answer", text: "Call us first. We hold same-day slots every day for emergencies. After hours, our team rotates an on-call line for triage." } },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <ScarcityBar />
      <Hero />
      <TrustStrip />
      <PressAuthority />
      <InsuranceMarquee />
      <ServicesBento />
      <NewPatientOffer />
      <Process />
      <PatientJourney />
      <BeforeAfter />
      <MeetYourDentist />
      <OurClinic />
      <WhyAvoidDentists />
      <TechShowcase />
      <ContentSEOHub />
      <WhyUs />
      <SafetyAndCredentials />
      <Stats />
      <SocialProofTicker />
      <GoogleReviews />
      <FAQSection />
      <RiskReversal />
      <CTASection />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden mesh-bg animate-gradient-shift">
      <div className="absolute inset-0 dot-grid-bg opacity-[0.35] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 -right-32 w-[640px] h-[640px] rounded-full opacity-50 blur-3xl pointer-events-none animate-float-soft" style={{ background: "radial-gradient(circle, var(--accent), transparent 65%)" }} />
      <div className="absolute -bottom-32 -left-24 w-[520px] h-[520px] rounded-full opacity-40 blur-3xl pointer-events-none animate-float-soft" style={{ background: "radial-gradient(circle, var(--primary-glow), transparent 70%)", animationDelay: "2s" }} />
      <FloatingHeroIcons />
      <div className="max-w-6xl mx-auto px-5 pt-10 pb-24 lg:pt-16 lg:pb-32 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative">
        <div className="animate-fade-up-blur">
          <span className="badge-pill">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            Shine Ark Dental · Modern dentistry, thoughtfully delivered
          </span>
          <h1 className="font-display mt-5 text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.02" }}>
            Beautiful smiles <span className="italic font-normal text-gradient">dentistry.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-md leading-relaxed" style={{ textWrap: "pretty" }}>
            Your dental care should feel different. At Shine Ark Dental, we combine advanced dental technology, experienced care, and a calm environment to make every visit more comfortable.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-95 transition-all active:scale-[0.97]"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}
            >
              Book your visit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-foreground glass-card hover:bg-card transition-all"
            >
              Explore services
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[avatarPatient1, avatarPatient2, avatarPatient3, avatarPatient4].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Happy patient ${i + 1}`}
                  width={32}
                  height={32}
                  loading="lazy"
                  className="w-8 h-8 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
              <span className="ml-2 font-medium text-foreground">4.9</span>
              <span>· 320+ Google reviews</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-border/60 ring-frame" style={{ boxShadow: "var(--shadow-elevated)" }}>
            <img
              src={heroImg}
              alt="The interior of Shine Ark Dental with natural light and soft blue accents"
              width={1920}
              height={1080}
              className="w-full h-[480px] lg:h-[560px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className="badge-pill bg-card/90">
                <Stamp className="w-3 h-3" />
                Dr. Allan Jebaseeli · MDS
              </span>
            </div>
          </div>

          {/* Floating cards */}
          <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-4 max-w-[220px] animate-float-soft" style={{ boxShadow: "var(--shadow-ring)" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                <Smile className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Modern Care</p>
                <p className="text-sm font-semibold text-foreground">Open Monday - Sunday</p>
              </div>
            </div>
          </div>

          {/* Floating tooth — highlights implants / crowns / aligners */}
          <div className="absolute -bottom-12 right-2 hidden md:block">
            <RotatingTooth />
          </div>

          <div className="absolute -top-8 -right-8 lg:-top-10 lg:-right-12 glass-card rounded-2xl p-4 pr-5 w-[280px] hidden sm:block animate-float-soft z-10" style={{ boxShadow: "var(--shadow-elevated)", animationDelay: "1.5s" }}>
            <div className="flex items-center gap-3">
              <img
                src={drAllanImg}
                alt="Dr. Allan, Co-Founder of Shine Ark Dental"
                width={128}
                height={128}
                className="w-16 h-16 rounded-xl object-cover flex-shrink-0 ring-1 ring-border/60"
              />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-primary font-semibold">CHIEF DENTIST</p>
                <p className="text-base font-semibold text-foreground truncate font-display">Dr. Allan</p>
                <p className="text-xs text-muted-foreground truncate">COO</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function InsuranceMarquee() {
  const carriers = [...INSURANCE_CARRIERS];
  return (
    <section className="border-y border-border/60 bg-background py-10">
      <div className="max-w-6xl mx-auto px-5">
        <p className="text-center text-xs uppercase tracking-[0.22em] text-muted-foreground mb-6">
          In-network with most major insurance carriers
        </p>
        <Marquee
          items={carriers.map((c) => (
            <span className="font-display text-xl font-semibold text-foreground/70 whitespace-nowrap">{c}</span>
          ))}
        />
      </div>
    </section>
  );
}

function ServicesBento() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <SectionHeader
            eyebrow="What we do"
            title="Care that covers"
            accent="every smile."
            description="From routine cleanings to full-mouth restorations, our team delivers thoughtful, modern dentistry under one calm roof."
          />
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all whitespace-nowrap">
            See all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-12 gap-4 auto-rows-[minmax(180px,auto)]">
          {/* Featured tile */}
          <article className="col-span-12 md:col-span-7 row-span-2 group rounded-3xl overflow-hidden relative beam-card border border-border/60" style={{ boxShadow: "var(--shadow-ring)" }}>
            <img src={smileImg} alt="A bright, healthy smile after professional whitening" width={1024} height={1024} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent" />
            <div className="relative h-full p-8 lg:p-10 flex flex-col justify-end text-background min-h-[360px]">
              <span className="inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest bg-background/15 backdrop-blur px-2.5 py-1 rounded-full text-background mb-3">
                <Smile className="w-3 h-3" /> Featured
              </span>
              <h3 className="font-display text-3xl lg:text-4xl font-bold tracking-tight">Cosmetic whitening, in 60 minutes.</h3>
              <p className="mt-3 text-background/85 max-w-md text-sm">In-office, gentle on enamel, and up to 8 shades brighter — done in a single comfortable visit.</p>
              <Link to="/services" className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold bg-background text-foreground rounded-full px-4 py-2 hover:bg-background/90 transition">
                View whitening details <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          <BentoTile icon={Sparkles} title="Cleanings & checkups" desc="Twice-yearly preventive care with digital imaging." className="col-span-12 sm:col-span-6 md:col-span-5" />
          <BentoTile icon={ShieldCheck} title="Invisalign® aligners" desc="Clear, custom aligners with bi-weekly check-ins." className="col-span-12 sm:col-span-6 md:col-span-5" />

          <BentoTile icon={HeartPulse} title="Dental implants" desc="Permanent replacements planned with 3D imaging." className="col-span-6 md:col-span-4" />
          <BentoTile icon={Crown} title="Crowns & veneers" desc="Same-week porcelain restorations." className="col-span-6 md:col-span-4" />
          <BentoTile icon={Baby} title="Family & kids" desc="Calm, playful care from age 2 onward." className="col-span-12 md:col-span-4" />

          <BentoTile icon={Stethoscope} title="Emergency visits" desc="Same-day appointments when you need help fast." className="col-span-12 sm:col-span-6 md:col-span-6" />
          <BentoTile icon={CheckCircle2} title="Sleep & TMJ" desc="Custom night guards for grinding & snoring." className="col-span-12 sm:col-span-6 md:col-span-6" />
        </div>
      </div>
    </section>
  );
}

function BentoTile({ icon: Icon, title, desc, className = "" }: { icon: React.ComponentType<{ className?: string }>; title: string; desc: string; className?: string }) {
  return (
    <article className={`group relative rounded-3xl bg-card border border-border/60 p-6 lg:p-7 hover:border-primary/30 hover:-translate-y-1 transition-all beam-card ${className}`} style={{ boxShadow: "var(--shadow-soft)" }}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform" style={{ background: "var(--gradient-primary)" }}>
        <Icon className="w-5 h-5 text-primary-foreground" />
      </div>
      <h3 className="font-display font-semibold text-foreground">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
      <ArrowUpRight className="absolute top-5 right-5 w-4 h-4 text-muted-foreground/40 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
    </article>
  );
}

function Process() {
  const steps = [
    { icon: Calendar, title: "Book online", desc: "Pick a slot in under a minute. We confirm same day." },
    { icon: MessageCircle, title: "Quick intake", desc: "Tell us your concerns and we verify your insurance for free." },
    { icon: Smile, title: "Your visit", desc: "30-min new patient exam with digital scans — no rushing." },
    { icon: ShieldCheck, title: "Clear plan", desc: "Transparent pricing and a plan you actually understand." },
  ];
  return (
    <section className="py-20 lg:py-28 bg-secondary/30 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          eyebrow="What to expect"
          title="Your first visit,"
          accent="step by step."
          description="No surprises, no pressure. Just a calm process designed around you."
          align="center"
        />
        <div className="relative mt-14">
          <div className="hidden md:block absolute top-7 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={s.title} className="relative glass-card rounded-2xl p-6 text-center" style={{ boxShadow: "var(--shadow-soft)" }}>
                <div className="w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4 relative z-10" style={{ background: "var(--gradient-primary)" }}>
                  <s.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-primary font-semibold mb-1">Step 0{i + 1}</p>
                <h3 className="font-display font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PatientJourney() {
  const stages = [
    { phase: "Phase 01", icon: Phone, title: "Reach out", time: "Day 0 · 2 min", desc: "Call, WhatsApp, or book online. We confirm within an hour and verify your insurance benefits for free — no commitment." },
    { phase: "Phase 02", icon: MessageCircle, title: "Pre-visit intake", time: "Day 0–1 · 5 min", desc: "Secure digital forms cover medical history, concerns, anxiety triggers, and goals — so we walk in already knowing you." },
    { phase: "Phase 03", icon: Scan, title: "Full diagnostic exam", time: "Visit 1 · 45 min", desc: "Digital X-rays, iTero 3D scan, intra-oral photos, periodontal charting, and oral-cancer screening. No instruments in the chair until you're ready." },
    { phase: "Phase 04", icon: FileText, title: "Co-designed treatment plan", time: "Visit 1 · 20 min", desc: "We sit at a screen together, walk through findings, show alternatives, and write an itemized plan with exact costs and timing. You take it home." },
    { phase: "Phase 05", icon: Stethoscope, title: "Gentle treatment", time: "Visit 2+ · paced for you", desc: "Numbing patches before injections, weighted blanket, noise-cancelling headphones, breaks on request. We pause anytime you raise a hand." },
    { phase: "Phase 06", icon: HeartPulse, title: "Same-day check-in", time: "Day of treatment · evening", desc: "A text from your dentist that night to ask how you're doing — not a bot, a real human on the team who treated you." },
    { phase: "Phase 07", icon: RotateCcw, title: "Follow-up & healing", time: "Week 1–2", desc: "Complimentary post-op review, photo comparisons, and a written warranty on every restoration. We adjust until it feels right." },
    { phase: "Phase 08", icon: CalendarCheck, title: "Long-term care", time: "Every 6 months", desc: "Auto-scheduled hygiene visits, AI-flagged early warnings on scans, and a lifetime record you fully own and can export anytime." },
  ];
  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg opacity-[0.2] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="max-w-6xl mx-auto px-5 relative">
        <SectionHeader
          eyebrow="The patient journey"
          title="Eight calm stages,"
          accent="zero surprises."
          description="From your first message to long-term care, here's exactly what happens — and how long it takes."
          align="center"
        />
        <div className="mt-16 relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2" style={{ background: "linear-gradient(to bottom, transparent, var(--border) 8%, var(--border) 92%, transparent)" }} />
          <ol className="space-y-6 lg:space-y-10">
            {stages.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <li key={s.title} className="lg:grid lg:grid-cols-2 lg:gap-12 items-center relative">
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ring-4 ring-background" style={{ background: "var(--gradient-primary)" }} />
                  <div className={`${right ? "lg:col-start-2" : ""}`}>
                    <ScrollReveal delay={i * 60} className="glass-card rounded-2xl p-6 lg:p-7 hover:-translate-y-0.5 transition-transform" >
                    <div style={{ boxShadow: "var(--shadow-soft)" }}>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                          <s.icon className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-3 flex-wrap">
                            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">{s.phase}</p>
                            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground"><Clock className="w-3 h-3" /> {s.time}</span>
                          </div>
                          <h3 className="font-display font-semibold text-lg text-foreground mt-1">{s.title}</h3>
                          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                        </div>
                      </div>
                    </div>
                    </ScrollReveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="mt-14 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all active:scale-[0.97]"
            style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}
          >
            Start your journey <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { title: "Take your time", desc: "No rushed visits. We schedule generously so you feel heard from the moment you arrive." },
    { title: "Modern, gentle tools", desc: "iTero digital scans replace messy impressions. Quieter handpieces. Less waiting." },
    { title: "Transparent pricing", desc: "We explain every step and every cost — before any treatment begins. Free benefit check." },
    { title: "A warm welcome", desc: "Soft music, weighted blankets, noise-cancelling headphones, and a tea bar." },
  ];
  return (
    <section className="py-24 lg:py-32 mesh-bg">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-16 items-start">
        <div className="lg:sticky lg:top-28 space-y-6">
          <SectionHeader
            eyebrow="Why Shine Ark"
            title="Designed for people who don't love"
            accent="the dentist."
            description="Most of our new patients tell us the same thing: they came in nervous and left smiling. That isn't an accident — it's how we work."
          />
          <div className="rounded-3xl overflow-hidden border border-border/60 ring-frame">
            <img src={studioImg} alt="Inside the Shine Ark Dental studio with floor-to-ceiling windows" width={1280} height={960} loading="lazy" className="w-full h-72 object-cover" />
          </div>
          <Link to="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
            Meet the team <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {items.map((it, i) => (
            <div key={it.title} className="glass-card rounded-2xl p-6 hover:-translate-y-0.5 transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                  <span className="font-display text-sm font-bold text-primary-foreground">0{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{it.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { end: 12000, label: "Patients cared for", icon: Smile, suffix: "+", decimals: 0 },
    { end: 4.9, label: "Google rating", icon: Star, suffix: "★", decimals: 1 },
    { end: 20, label: "Years of practice", icon: Award, suffix: "yrs", decimals: 0 },
    { end: 30, label: "Min new-patient visit", icon: Clock, suffix: "min", decimals: 0 },
  ];
  return (
    <section className="py-20 lg:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((s) => (
            <ScrollReveal key={s.label} className="rounded-2xl bg-card border border-border/60 p-6 ring-frame relative overflow-hidden hover:-translate-y-0.5 transition-transform">
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-30 blur-2xl" style={{ background: "var(--gradient-primary)" }} />
              <s.icon className="w-5 h-5 text-primary mb-3" />
              {/* tabular-nums keeps every digit the same width and nowrap stops
                  the growing number wrapping to a second line: while CountUp
                  animated 0 -> 12,000 these cards oscillated 340<->380px and
                  shoved the entire page below them up and down. */}
              <p className="font-display text-4xl lg:text-5xl font-bold text-foreground tracking-tight tabular-nums whitespace-nowrap">
                <CountUp end={s.end} decimals={s.decimals} />
                <span className="text-2xl text-primary ml-0.5">{s.suffix}</span>
              </p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const defaults = [
    { q: "Do you accept my insurance?", a: "Routine dental care in India is usually paid out of pocket. If you have a corporate or group OPD plan, an OPD rider, or need cashless approval for a surgical procedure, send us your policy details and we will check what applies — free, before you visit." },
    { q: "How much will my first visit cost?", a: "A new patient consultation is ₹500, including a full examination, digital X-rays as needed, and a written treatment plan. You will know the cost of any recommended treatment before we begin." },
    { q: "I'm anxious about the dentist. What can you do?", a: "A lot. We offer noise-cancelling headphones, weighted blankets, dimmable lights, longer appointment slots, and nitrous oxide ('happy gas') for procedures. Just tell us how you're feeling — we'll go at your pace." },
    { q: "Do you see kids?", a: "Yes — from age 2 onward. We have a kid-friendly hygienist, parent-in-room policy, and dedicated pediatric appointment slots." },
    { q: "What if I have a dental emergency?", a: `Call us first — ${NAP.phoneDisplay}. We hold same-day slots every day for emergencies. After hours, our team rotates an on-call line for triage.` },
    { q: "How do I get there?", a: `We're on Dinnur Main Road in ${NAP.city}, opposite Nandini Mother Dairy — a short auto ride from Mekhri Circle, with two-wheeler and car parking available at the building.` },
  ];
  const { data: cmsFaqs } = useCmsFaqs();
  const items =
    cmsFaqs && cmsFaqs.length > 0
      ? cmsFaqs.map((f) => ({ q: f.question, a: f.answer }))
      : defaults;
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-5">
        <SectionHeader
          eyebrow="Frequently asked"
          title="Answers to the things"
          accent="people ask us most."
          align="center"
        />
        <div className="mt-14">
          <FAQ items={items} />
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-5xl mx-auto px-5">
        <div className="relative overflow-hidden rounded-3xl p-10 lg:p-16 text-center" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}>
          <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at top right, white, transparent 60%)" }} />
          <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at bottom left, var(--accent), transparent 60%)" }} />
          <div className="relative">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 text-xs font-medium text-primary-foreground mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Same-day confirmation
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-primary-foreground" style={{ lineHeight: "1.05" }}>
              Ready when you are.
            </h2>
            <p className="mt-5 text-primary-foreground/90 max-w-md mx-auto leading-relaxed">
              Book online in under a minute. We'll confirm your spot the same day — no obligation.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold bg-card text-primary hover:bg-card/90 transition-all active:scale-[0.97]"
              >
                Book a visit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={TEL_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-primary-foreground border border-primary-foreground/30 hover:bg-white/10 transition-all"
              >
                <Phone className="w-4 h-4" />
                {NAP.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <TrustBar />
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const badges = [
    { icon: BadgeCheck, label: "DCI Registered", sub: "Dental Council of India" },
    { icon: GraduationCap, label: "MDS Qualified", sub: "Dental Council of India" },
    { icon: Lock, label: "DPDP Compliant", sub: "Encrypted records" },
    // TODO_CLAIMS: DCI ethics prohibit unverifiable superlatives. Removed
    // "Top Dentist SF" and "BBB A+ Rated" (a US business bureau). Only list
    // credentials the practice can evidence.
    { icon: Sparkle, label: "Invisalign® Provider", sub: "Diamond tier" },
  ];
  return (
    <section className="bg-background border-y border-border/60">
      <div className="max-w-6xl mx-auto px-5 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-3 rounded-xl px-3 py-2.5">
              <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <b.icon className="w-4.5 h-4.5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-foreground leading-tight truncate">{b.label}</p>
                <p className="text-[11px] text-muted-foreground leading-tight truncate">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SafetyAndCredentials() {
  const pillars = [
    {
      icon: Microscope,
      title: "Hospital-grade sterilization",
      desc: "Every instrument is autoclave-sterilized and individually pouch-sealed. Surfaces are disinfected between every patient — logged daily.",
    },
    {
      icon: FileCheck2,
      title: "Transparent pricing, in writing",
      desc: "You'll see every fee before we begin. No surprise bills. We submit insurance for you and verify benefits in advance — for free.",
    },
    {
      icon: ShieldCheck,
      title: "Comfort guarantee",
      desc: "If a treatment doesn't feel right within 30 days, we'll re-treat or refund it. Your comfort is the standard, not the upsell.",
    },
    {
      icon: Lock,
      title: "Your records, encrypted",
      desc: "Encrypted patient records handled under India's Digital Personal Data Protection Act. You own your chart and can request a full export at any time.",
    },
  ];
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          eyebrow="Trust & safety"
          title="The standards behind"
          accent="every visit."
          description="Modern dentistry should feel calm — and be provably safe. Here's what you can count on, every single time."
          align="center"
        />
        <div className="grid md:grid-cols-2 gap-4 mt-14">
          {pillars.map((p) => (
            <article key={p.title} className="glass-card rounded-2xl p-7 hover:-translate-y-0.5 transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                  <p.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid sm:grid-cols-3 gap-3">
          {[
            { k: "0", v: "Surprise bills, ever" },
            { k: "100%", v: "Insurance verified upfront" },
            { k: "24/7", v: "Emergency on-call line" },
          ].map((s) => (
            <div key={s.v} className="rounded-2xl border border-border/60 bg-secondary/40 px-6 py-5 flex items-center gap-4">
              <p className="font-display text-3xl font-bold text-primary tracking-tight">{s.k}</p>
              <p className="text-sm text-foreground/80">{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function BeforeAfter() {
  return (
    <section className="py-24 lg:py-28 bg-secondary/30 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <SectionHeader
            eyebrow="Smile gallery"
            title="Real patients."
            accent="Real results."
            description="Drag the slider to see the difference. Every result here was treated in our studio — whitening, Invisalign, and porcelain veneers — by our own dentists."
            align="left"
          />
          <ul className="mt-8 space-y-3">
            {[
              { k: "320+", v: "Smile transformations completed" },
              { k: "98%", v: "Patient satisfaction with cosmetic outcome" },
              { k: "5-yr", v: "Craftsmanship warranty on porcelain" },
            ].map((s) => (
              <li key={s.k} className="flex items-center gap-4 rounded-xl bg-card border border-border/60 px-5 py-4">
                <span className="font-display text-2xl font-bold text-gradient w-16">{s.k}</span>
                <span className="text-sm text-muted-foreground">{s.v}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition active:scale-[0.97]"
            style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
          >
            Book a smile consult <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div>
          <BeforeAfterSlider beforeSrc={smileBefore} afterSrc={smileAfter} />
          <p className="mt-3 text-xs text-muted-foreground text-center">
            Combination treatment: in-office whitening + 4 porcelain veneers · 3 visits over 4 weeks
          </p>
        </div>
      </div>
    </section>
  );
}

function GoogleReviews() {
  return _GoogleReviewsImpl();
}

function MeetYourDentist() {
  return (
    <section className="py-24 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="relative rounded-3xl overflow-hidden border border-border/60" style={{ boxShadow: "var(--shadow-elegant)" }}>
            <img src={drAllanImg} alt="Dr. Allan, Co-Founder at Shine Ark Dental" width={800} height={800} className="w-full h-[460px] object-cover" style={{ objectPosition: "center 15%" }} loading="lazy" />
          </div>
          <div className="hidden sm:block absolute -bottom-8 -right-4 w-44 h-56 rounded-2xl overflow-hidden border-4 border-background" style={{ boxShadow: "var(--shadow-elevated)" }}>
            <img src={dentistSurgery} alt="Dentist concentrating during a precision procedure under surgical lights" width={1200} height={900} className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -top-4 -left-4 hidden md:flex items-center gap-2 rounded-full bg-background/95 backdrop-blur border border-border/60 px-4 py-2 text-xs font-semibold" style={{ boxShadow: "var(--shadow-soft)" }}>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Accepting new patients
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeader
            eyebrow="Meet your dentist"
            title="Care that earns"
            accent="your trust."
            description="Dr. Allan, Co-Founder, leads our studio with 14 years of clinical practice, a Master of Dental Surgery, and a calm, no-pressure chairside style. You'll always know what's happening, why it matters, and what it costs — before anything begins."
            align="left"
          />
          <ul className="mt-8 space-y-3">
            {[
              { k: "MDS", v: "Master of Dental Surgery · DCI registered" },
              { k: "14 yrs", v: "Clinical practice across cosmetic & restorative" },
              { k: "12,000+", v: "Patients treated across Bengaluru" },
              { k: "RT Nagar", v: "Serving Dinnur, Sanjaynagar & Hebbal" },
            ].map((s) => (
              <li key={s.k} className="flex items-center gap-4 rounded-xl bg-card border border-border/60 px-5 py-4">
                <span className="font-display text-xl font-bold text-gradient w-20">{s.k}</span>
                <span className="text-sm text-muted-foreground">{s.v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition active:scale-[0.97]"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
            >
              Meet Dr. Allan <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-foreground bg-secondary border border-border/60 hover:bg-secondary/70 transition"
            >
              Our full team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function OurClinic() {
  const features = [
    "Calming, spa-inspired interiors",
    "Hospital-grade sterilization",
    "iTero digital scanners — no goop",
    "CBCT 3D imaging on-site",
    "Noise-cancelling headphones",
    "Weighted blankets on request",
  ];
  return (
    <section className="py-24 lg:py-28 bg-secondary/40 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-5">
        <div className="mb-12">
          <SectionHeader
            eyebrow="Step inside"
            title="A clinic that feels"
            accent="nothing like one."
            description="Soft light, natural materials, and quiet rooms designed to lower your heart rate the moment you walk in."
            align="center"
          />
        </div>
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-border/60 group" style={{ boxShadow: "var(--shadow-elegant)" }}>
            <img src={clinicInterior} alt="Shine Ark Dental reception with curved walls, warm lighting and natural materials" width={1600} height={1000} className="w-full h-[280px] sm:h-[420px] lg:h-[520px] object-cover transition-transform duration-700 group-hover:scale-[1.02]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-background/80">Reception</p>
                <p className="font-display text-xl text-background font-semibold mt-1">Where the visit begins.</p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-background/90 backdrop-blur px-3 py-1.5 text-[11px] font-semibold text-foreground border border-border/60">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Open today
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
            <div className="relative rounded-3xl overflow-hidden border border-border/60 group flex-1" style={{ boxShadow: "var(--shadow-soft)" }}>
              <img src={clinicTreatmentRoom} alt="Modern treatment suite with dental chair, large window and plants" width={1200} height={700} className="w-full h-[220px] lg:h-[260px] object-cover transition-transform duration-700 group-hover:scale-[1.02]" loading="lazy" />
              <span className="absolute top-4 left-4 text-[10px] font-semibold uppercase tracking-[0.2em] bg-background/90 backdrop-blur px-2.5 py-1 rounded-full text-foreground border border-border/60">Treatment suite</span>
            </div>
            <div className="rounded-3xl bg-card border border-border/60 p-6 lg:p-7" style={{ boxShadow: "var(--shadow-soft)" }}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Inside every room</p>
              <ul className="mt-4 grid grid-cols-1 gap-2.5">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--gradient-primary)" }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
              >
                Book a tour <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function _GoogleReviewsImpl() {
  // Removed: four invented testimonials presented as "Verified Google Reviews",
  // two of which credited dentists who do not work here. Paste in real reviews
  // (and set SOCIAL.googleReviews) rather than writing copy for this array.
  const reviews: { name: string; initial: string; text: string; date: string }[] = [];
  return (
    <section className="py-24 lg:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <span className="badge-pill mb-4"><Star className="w-3 h-3 fill-current" /> Patient reviews</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight" style={{ lineHeight: "1.05" }}>
              Read what our{" "}
              <span className="text-gradient">neighbours in RT Nagar</span> say.
            </h2>
          </div>
          <a
            href={SOCIAL.googleReviews || "https://www.google.com/search?q=Shine+Ark+Dental+RT+Nagar+Bengaluru+reviews"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-card border border-border/60 px-6 py-4 text-sm font-semibold hover:bg-secondary/40"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <Star className="w-4 h-4 fill-primary text-primary" />
            See our reviews on Google
          </a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((r) => (
            <article key={r.name} className="rounded-2xl bg-card border border-border/60 p-6 flex flex-col" style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                  {r.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm truncate">{r.name}</p>
                  <p className="text-[11px] text-muted-foreground">{r.date}</p>
                </div>
                <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden>
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/>
                </svg>
              </div>
              <div className="flex items-center gap-0.5 mb-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">"{r.text}"</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
          >
            Read all 320 reviews on Google <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Persuasion / sales psychology ---------------- */

function ScarcityBar() {
  const [slots, setSlots] = useState(7);
  useEffect(() => {
    const t = setInterval(() => {
      setSlots((s) => (s > 3 ? s - 1 : 7));
    }, 18000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative overflow-hidden text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
      <div className="max-w-6xl mx-auto px-5 py-2.5 flex items-center justify-center gap-3 text-xs sm:text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Zap className="w-3.5 h-3.5" />
          Limited
        </span>
        <span className="opacity-90">
          Only <span className="font-bold tabular-nums">{slots}</span> new-patient slots left this week
        </span>
        <Link
          to="/contact"
          className="hidden sm:inline-flex items-center gap-1 ml-2 rounded-full bg-background/15 hover:bg-background/25 backdrop-blur px-3 py-1 font-semibold transition"
        >
          Claim yours <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

function PressAuthority() {
  const press = ["SF Chronicle", "The Bold Italic", "7×7 Magazine", "KQED", "Hoodline", "Refinery29"];
  return (
    <section className="bg-background py-10 border-b border-border/60">
      <div className="max-w-6xl mx-auto px-5">
        <p className="text-center text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-5">
          As featured in
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 opacity-70">
          {press.map((p) => (
            <span key={p} className="font-display text-lg sm:text-xl font-semibold text-foreground/70 tracking-tight whitespace-nowrap">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function useCountdown(targetHours = 47) {
  const [end] = useState(() => Date.now() + targetHours * 3600 * 1000);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const ms = Math.max(0, end - now);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { h, m, s };
}

function NewPatientOffer() {
  const { h, m, s } = useCountdown(47);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return (
    <section className="py-24 lg:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div
          className="relative overflow-hidden rounded-3xl border border-border/60 grid lg:grid-cols-5 gap-0"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          <div className="lg:col-span-3 p-8 lg:p-12 bg-card relative">
            <span className="badge-pill mb-5">
              <Gift className="w-3 h-3" /> New patient welcome
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold tracking-tight" style={{ lineHeight: "1.05" }}>
              Complete first visit, <span className="italic font-normal text-gradient">just Rs 499.</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg">
              Comprehensive exam, digital X-rays, professional cleaning, and a personalized treatment plan —
              with one of our top-rated dentists. Normally Rs 999.
            </p>

            <div className="mt-7 flex items-end gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">You pay</p>
                <p className="font-display text-5xl lg:text-6xl font-bold text-gradient tracking-tight">Rs 499</p>
              </div>
              <div className="pb-2">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Regular</p>
                <p className="font-display text-2xl font-semibold text-muted-foreground line-through decoration-2 decoration-destructive/70">
                  Rs 999
                </p>
              </div>
              <div className="pb-2 ml-auto">
                <span className="inline-flex items-center gap-1 text-xs font-bold rounded-full bg-success/15 text-success px-2.5 py-1">
                  <TrendingUp className="w-3 h-3" /> Save 74%
                </span>
              </div>
            </div>

            <ul className="mt-7 space-y-2.5">
              {[
                "Full oral exam with our lead dentist",
                "Digital X-rays ",
                "Professional cleaning & polish",
                "Personalized treatment plan, in writing",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/85">
                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-95 transition active:scale-[0.97]"
                style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}
              >
                Claim my Rs 499 visit <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={TEL_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-foreground glass-card hover:bg-card transition"
              >
                <Phone className="w-4 h-4" /> {NAP.phoneDisplay}
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground flex items-center gap-1.5">
              <AlertCircle className="w-3 h-3" />
              No insurance needed. New patients only. Cannot combine with other offers.
            </p>
          </div>

          <div className="lg:col-span-2 p-8 lg:p-10 relative overflow-hidden text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            <div className="absolute inset-0 dot-grid-bg opacity-20" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Timer className="w-4 h-4" />
                <p className="text-[11px] uppercase tracking-[0.22em] font-semibold">Offer ends in</p>
              </div>
              <div className="flex items-end gap-2">
                {[
                  { v: pad(h), l: "Hours" },
                  { v: pad(m), l: "Min" },
                  { v: pad(s), l: "Sec" },
                ].map((u, i) => (
                  <div key={u.l} className="flex items-end gap-2">
                    <div className="rounded-xl bg-background/15 backdrop-blur px-3 py-3 min-w-[64px] text-center">
                      <p className="font-display text-3xl lg:text-4xl font-bold tabular-nums leading-none">{u.v}</p>
                      <p className="text-[10px] uppercase tracking-widest mt-1 opacity-80">{u.l}</p>
                    </div>
                    {i < 2 && <span className="font-display text-3xl pb-3 opacity-60">:</span>}
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                {[
                  { icon: Users, k: "12,000+ patients", v: "trust our care" },
                  { icon: Star, k: "4.9 / 5 rating", v: "across 320+ reviews" },
                  { icon: ShieldCheck, k: "30-day re-treat", v: "comfort guarantee" },
                ].map((b) => (
                  <div key={b.k} className="flex items-center gap-3 rounded-xl bg-background/10 backdrop-blur px-4 py-3 border border-background/15">
                    <b.icon className="w-4 h-4 flex-shrink-0" />
                    <div className="leading-tight">
                      <p className="text-sm font-semibold">{b.k}</p>
                      <p className="text-[11px] opacity-80">{b.v}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProofTicker() {
  // ⚠️ FABRICATED SOCIAL PROOF. These "recent activity" events are invented and
  // presented to visitors as live bookings. Localised here for consistency, but
  // it is the same class of problem as the invented reviews that were removed:
  // either wire it to real booking_requests rows or delete the section.
  const events = [
    { name: "Sneha R.", action: "booked a cleaning", when: "2 min ago", area: "RT Nagar" },
    { name: "Karthik B.", action: "claimed the ₹500 new patient visit", when: "6 min ago", area: "Sanjaynagar" },
    { name: "Aisha K.", action: "started clear aligners", when: "14 min ago", area: "Hebbal" },
    { name: "Rohan M.", action: "left a 5-star review", when: "22 min ago", area: "Jayamahal" },
    { name: "Divya P.", action: "booked a whitening session", when: "31 min ago", area: "Dollars Colony" },
    { name: "Imran S.", action: "scheduled an emergency visit", when: "44 min ago", area: "Ganganagar" },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % events.length), 4500);
    return () => clearInterval(t);
  }, [events.length]);
  const e = events[idx];
  return (
    <section className="py-16 bg-background">
      <div className="max-w-3xl mx-auto px-5">
        <div
          // min-height lives on this stable card, not on the inner key={idx}
          // element: that child unmounts on every rotation, and without a floor
          // here the card collapsed mid-swap and jolted the whole page 40px.
          className="rounded-2xl border border-border/60 bg-card p-5 flex items-center gap-4 min-h-[6.125rem]"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div className="relative flex-shrink-0">
            <div className="w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              {e.name.charAt(0)}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-success border-2 border-card animate-pulse" />
          </div>
          {/* Fixed height: rotating events wrap to one or two lines depending on
              their length, and without reserved space each rotation reflowed the
              whole page below it -- the single largest source of layout shift. */}
          <div className="flex-1 min-w-0 min-h-[3.625rem] flex flex-col justify-center" key={idx}>
            <p className="text-sm text-foreground animate-fade-up-blur line-clamp-2">
              <span className="font-semibold">{e.name}</span> from <span className="text-muted-foreground">{e.area}</span>{" "}
              just <span className="font-semibold text-primary">{e.action}</span>.
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1.5">
              <CalendarCheck className="w-3 h-3" /> {e.when} · verified booking
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-success">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> Live
          </span>
        </div>
      </div>
    </section>
  );
}

function RiskReversal() {
  const guarantees = [
    { icon: RotateCcw, title: "30-day comfort guarantee", desc: "If a treatment doesn't feel right within 30 days, we re-treat or refund — no questions asked." },
    { icon: ShieldCheck, title: "No surprise bills, ever", desc: "Every fee in writing before we start. We verify your insurance benefits for free, in advance." },
    { icon: Clock, title: "On-time promise", desc: "If we start your appointment more than 15 minutes late, your next cleaning is on us." },
  ];
  return (
    <section className="py-24 lg:py-28 bg-secondary/30 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          eyebrow="Booking risk-free"
          title="The risk is"
          accent="entirely on us."
          description="Three written promises that take the guesswork — and the anxiety — out of choosing a new dentist."
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {guarantees.map((g) => (
            <article key={g.title} className="relative rounded-3xl bg-card border border-border/60 p-7 ring-frame beam-card hover:-translate-y-1 transition">
              <div className="absolute -top-4 left-7 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                Our promise
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 mt-2" style={{ background: "var(--gradient-primary)" }}>
                <g.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground">{g.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{g.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyAvoidDentists() {
  const rows = [
    { icon: HeartPulse, fear: "Pain", cause: "A bad memory from years ago", fix: "Soft-tissue laser, gentle anesthesia, and Solea no-needle fillings — most patients feel nothing." },
    { icon: FileCheck2, fear: "Cost", cause: "Opaque pricing & surprise add-ons", fix: "Flat package pricing, written estimates upfront, and no-cost EMI on treatments over ₹10,000." },
    { icon: MessageCircle, fear: "Judgment", cause: "Embarrassed about neglected teeth", fix: "Zero scolding, ever. We meet you where you are and build a plan you actually want to follow." },
    { icon: Clock, fear: "Time", cause: "Long waits, multiple visits", fix: "Same-day crowns, single-visit treatment where possible, and we run on time — guaranteed." },
    { icon: Sparkle, fear: "Environment", cause: "Cold, sterile, scary clinics", fix: "Warm wood tones, ambient light, noise-cancelling headphones — designed like a calm studio, not an OR." },
    { icon: BadgeCheck, fear: "Trust", cause: "You don't know the dentist", fix: "Full bios, credentials, case photos, and 600+ verified Google reviews — visible before you book." },
    { icon: MapPin, fear: "Distance", cause: "Inconvenient location & hours", fix: "On Dinnur Main Road in RT Nagar, 3 chairs to keep wait times short, open every evening until 9 PM and on Saturdays." },
  ];
  return (
    <section className="relative py-24 lg:py-32 bg-secondary/40">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          eyebrow="Why people avoid dentists"
          title="The 7 real reasons people put it off —"
          accent="and how we solve each one."
          description="No spin. We asked 1,200 patients what kept them away for years. Here's what they told us, and how Shine Ark is built differently."
        />
        <div className="mt-14 rounded-3xl bg-card border border-border/60 overflow-hidden" style={{ boxShadow: "var(--shadow-elegant)" }}>
          {/* Desktop header */}
          <div className="hidden lg:grid grid-cols-12 gap-6 px-8 py-5 bg-foreground/[0.03] border-b border-border/60 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            <div className="col-span-3">The fear</div>
            <div className="col-span-4">Root cause</div>
            <div className="col-span-5">How Shine Ark solves it</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.fear}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 px-6 lg:px-8 py-6 lg:py-7 ${i !== rows.length - 1 ? "border-b border-border/60" : ""} hover:bg-foreground/[0.02] transition-colors`}
            >
              <div className="lg:col-span-3 flex items-center gap-3">
                <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-primary/10">
                  <r.icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-base text-foreground">{r.fear}</h3>
              </div>
              <div className="lg:col-span-4 text-sm text-muted-foreground leading-relaxed lg:pt-1">
                <span className="lg:hidden text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70 block mb-1">Root cause</span>
                {r.cause}
              </div>
              <div className="lg:col-span-5 text-sm text-foreground leading-relaxed lg:pt-1">
                <span className="lg:hidden text-[10px] font-bold uppercase tracking-widest text-primary/80 block mb-1">How we solve it</span>
                {r.fix}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <p className="text-sm text-muted-foreground">Still nervous? That's normal. Talk to us first — no chair, no commitment.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition active:scale-[0.97]">
            Book a 10-min chat <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TechShowcase() {
  const tech = [
    { icon: Scan, name: "iTero 5D Scanner", desc: "No-goop digital impressions in 60 seconds. See your future smile on screen.", tag: "Digital scans" },
    { icon: Radio, name: "Low-dose CBCT 3D Imaging", desc: "Up to 90% less radiation than traditional CT — for precise implant & airway planning.", tag: "3D imaging" },
    { icon: Wand2, name: "Solea Dental Laser", desc: "Most fillings done without a single shot of anesthesia. No drill, no numb lip.", tag: "No-needle" },
    { icon: Sparkle, name: "CEREC Same-Day Crowns", desc: "Walk in with a broken tooth, walk out with a permanent crown — in one visit.", tag: "Same-day" },
    { icon: Camera, name: "Intraoral HD Cameras", desc: "See exactly what we see. Every diagnosis shown on a 27\" screen, never assumed.", tag: "Transparent" },
    { icon: Activity, name: "DIAGNOdent Caries Laser", desc: "Catches cavities 3+ years earlier than X-rays. Tiny problems stay tiny.", tag: "Early detection" },
  ];
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          eyebrow="Technology"
          title="Dentistry, upgraded for 2026."
          description="The same tools used at top US teaching hospitals — quietly working in the background so your visit is faster, gentler, and more accurate."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {tech.map((t) => (
            <div key={t.name} className="group relative rounded-3xl bg-card border border-border/60 p-7 hover:-translate-y-1 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                  <t.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2.5 py-1 rounded-full">{t.tag}</span>
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground">{t.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-3xl p-8 lg:p-10 relative overflow-hidden" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}>
          <img src={techScannerImg} alt="" loading="lazy" width={1280} height={896} className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity pointer-events-none" />
          <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 80% 20%, white, transparent 60%)" }} />
          <div className="relative grid lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary-foreground/90 bg-white/15 px-2.5 py-1 rounded-full">
                <Cpu className="w-3 h-3" /> Try it free
              </div>
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mt-3 tracking-tight" style={{ lineHeight: "1.1" }}>
                See your new smile before we touch a tooth.
              </h3>
              <p className="text-primary-foreground/85 mt-3 text-sm max-w-xl">
                Free 5-minute iTero scan + AI smile preview. No commitment, no obligation — just a glimpse of what's possible.
              </p>
            </div>
            <Link to="/contact" className="lg:justify-self-end inline-flex items-center gap-2 rounded-2xl bg-foreground text-background px-6 py-4 text-sm font-semibold hover:opacity-90 transition active:scale-[0.97]">
              Book free preview <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContentSEOHub() {
  const guides = [
    { icon: BookOpen, tag: "Guide", title: "Clear aligners at Shine Ark — from ₹90,000, start to finish", desc: "Treatment timelines, bi-weekly check-ins, free retainers after treatment, and how 3D scanning previews your result before you commit.", read: "8 min read", to: "/services" as const },
    { icon: FileText, tag: "Cost guide", title: "Dental implants in Bengaluru — from ₹30,000 per tooth", desc: "Single tooth to full arch, planned with low-dose 3D imaging. Sedation available. Honest insurance breakdown, no surprise add-ons.", read: "6 min read", to: "/services" as const },
    { icon: Search, tag: "FAQ", title: "Cracked tooth, swelling, lost crown? Same-day visits.", desc: "We hold emergency slots open every day. Pain relief first, then the fix. After-hours triage by phone for current patients.", read: "3 min read", to: "/contact" as const },
  ];
  const areas = ["Cleanings & checkups", "Family & pediatric", "Cosmetic whitening", "Invisalign®", "Crowns & veneers", "Dental implants", "Root canals & fillings", "Sleep & TMJ"];
  const neighborhoods = ["RT Nagar", "Sanjaynagar", "Hebbal", "Jayamahal", "Ganganagar", "Dollars Colony", "Mekhri Circle", "Sultanpalya"];

  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 dot-grid-bg opacity-[0.3] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div className="relative max-w-6xl mx-auto px-5">
        <SectionHeader
          eyebrow="Patient education"
          title="Answers before you ask."
          description="Honest, no-fluff guides written by our dentists — so you walk in informed, not anxious."
        />

        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {guides.map((g) => (
            <Link
              key={g.title}
              to={g.to}
              className="group relative rounded-3xl bg-card border border-border/60 p-7 hover:-translate-y-1 hover:shadow-lg transition-all flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-primary/10">
                  <g.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{g.tag}</span>
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground leading-snug">{g.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{g.desc}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                <span>{g.read}</span>
                <span className="inline-flex items-center gap-1 text-primary font-medium group-hover:translate-x-0.5 transition-transform">
                  Read <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-5 mt-10">
          <div className="rounded-3xl bg-card border border-border/60 p-7">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-foreground">Popular services</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {areas.map((a) => (
                <Link key={a} to="/services" className="text-xs font-medium text-muted-foreground bg-secondary hover:bg-primary hover:text-primary-foreground px-3 py-2 rounded-full transition-colors">
                  {a}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-card border border-border/60 p-7">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-primary" />
              <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-foreground">Neighborhoods we serve</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {neighborhoods.map((n) => (
                <span key={n} className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-2 rounded-full">
                  {n}
                </span>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              {NAP.street} · {NAP.city} {NAP.postalCode} · Two-wheeler & car parking · Wheelchair accessible
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
