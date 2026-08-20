import { useCallback, useEffect, useRef, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

type Review = {
  name: string;
  role: string;
  quote: string;
  treatment: string;
  video?: boolean;
  poster?: string;
};

const REVIEWS: Review[] = [
  {
    name: "Amelia R.",
    role: "Patient since 2022",
    treatment: "Cleanings & whitening",
    quote:
      "I've never felt more relaxed in a dental chair. The whole studio feels like a spa — and the team explains everything clearly before they do it.",
  },
  {
    name: "David K.",
    role: "Patient since 2023",
    treatment: "Invisalign · 9 months",
    quote:
      "Clear pricing, no surprises, and my smile looks incredible. Genuinely the best dental experience I've had in San Francisco.",
    video: true,
  },
  {
    name: "Priya S.",
    role: "Family patient",
    treatment: "Pediatric · 2 kids",
    quote:
      "They're so gentle with my kids. My six-year-old actually asks when she gets to go back. That says everything you need to know.",
  },
  {
    name: "Marcus T.",
    role: "Emergency patient",
    treatment: "Saturday triage",
    quote:
      "Came in for an emergency on a Saturday. They saw me within an hour and the cost was exactly what they quoted. So rare.",
    video: true,
  },
  {
    name: "Jordan K.",
    role: "Cosmetic patient",
    treatment: "Whitening + 2 veneers",
    quote:
      "My smile finally matches how I feel. The studio is gorgeous and they never rush you out the door. Worth every dollar.",
  },
];

const AUTOPLAY_MS = 6000;

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);
  const total = REVIEWS.length;

  // Autoplay
  useEffect(() => {
    if (paused || playingVideo) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, playingVideo, total]);

  const go = useCallback((n: number) => {
    setPlayingVideo(false);
    setIndex(((n % total) + total) % total);
  }, [total]);

  // Keyboard
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement !== el && !el.contains(document.activeElement)) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  const active = REVIEWS[index];

  return (
    <section
      className="py-24 lg:py-32 bg-secondary/30 border-y border-border/60"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="mb-14">
          <SectionHeader
            eyebrow="Patient stories"
            title="People keep"
            accent="coming back."
            align="center"
          />
        </div>

        <div
          ref={wrapRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient testimonials"
          className="relative outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-3xl"
        >
          {/* Slide */}
          <div className="relative overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {REVIEWS.map((r, i) => (
                <div
                  key={r.name}
                  className="w-full flex-shrink-0 px-1 sm:px-2"
                  aria-hidden={i !== index}
                >
                  <figure
                    className="relative grid lg:grid-cols-5 gap-0 rounded-3xl bg-card border border-border/60 overflow-hidden"
                    style={{ boxShadow: "var(--shadow-elegant)" }}
                  >
                    {/* Video / portrait side */}
                    <div
                      className="lg:col-span-2 relative min-h-[220px] lg:min-h-[420px] overflow-hidden"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ background: "radial-gradient(circle at 30% 30%, white, transparent 60%)" }} />
                      <div className="relative h-full flex flex-col items-center justify-center text-primary-foreground p-8 text-center">
                        <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center font-display text-4xl lg:text-5xl font-bold mb-5">
                          {r.name.charAt(0)}
                        </div>
                        {r.video ? (
                          <button
                            type="button"
                            onClick={() => setPlayingVideo((p) => !p)}
                            className="group inline-flex items-center gap-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur border border-white/30 pl-2 pr-4 py-2 text-xs font-semibold transition-all"
                            aria-label={playingVideo ? "Pause video" : "Play video testimonial"}
                          >
                            <span className="relative w-7 h-7 rounded-full bg-white text-primary flex items-center justify-center">
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                              {!playingVideo && i === index && (
                                <span className="absolute inset-0 rounded-full ring-2 ring-white animate-ping" />
                              )}
                            </span>
                            {playingVideo ? "Playing…" : "Watch video"}
                          </button>
                        ) : (
                          <p className="text-[11px] uppercase tracking-widest text-primary-foreground/80">
                            {r.treatment}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Quote side */}
                    <div className="lg:col-span-3 relative p-8 lg:p-12 flex flex-col justify-center">
                      <Quote className="absolute top-6 right-6 w-14 h-14 text-primary/10 rotate-180" />
                      <div className="flex gap-0.5 mb-5">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <blockquote className="font-display text-xl lg:text-2xl text-foreground leading-snug">
                        "{r.quote}"
                      </blockquote>
                      <figcaption className="mt-7 pt-6 border-t border-border/60 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold text-foreground">{r.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{r.role}</p>
                        </div>
                        <span className="hidden sm:inline-flex text-[10px] font-semibold uppercase tracking-widest bg-secondary text-foreground px-2.5 py-1 rounded-full">
                          {r.treatment}
                        </span>
                      </figcaption>
                    </div>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full bg-card border border-border/60 hover:border-primary/40 hover:-translate-x-0.5 transition-all flex items-center justify-center text-foreground"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to testimonial ${i + 1} of ${total}`}
                  onClick={() => go(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? "w-8 bg-primary"
                      : "w-2 bg-border hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full bg-card border border-border/60 hover:border-primary/40 hover:translate-x-0.5 transition-all flex items-center justify-center text-foreground"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}