import { useEffect, useState } from "react";
import { ArrowUpRight, Star, PenLine } from "lucide-react";
import { SOCIAL } from "@/lib/site-config";
import type { GoogleReview, GoogleReviewsData } from "@/lib/google-reviews-types";

type State = { status: "loading" } | { status: "ready"; data: Extract<GoogleReviewsData, { configured: true }> } | { status: "fallback" };

const FALLBACK_URL = SOCIAL.googleReviews || "https://www.google.com/search?q=Shine+Ark+Dental+RT+Nagar+Bengaluru+reviews";

export function GoogleLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

function Stars({ rating, size = "w-4 h-4" }: { rating: number; size?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${size} ${i <= Math.round(rating) ? "fill-[#FBBC05] text-[#FBBC05]" : "text-muted-foreground/40"}`} />
      ))}
    </span>
  );
}

function ReviewCard({ r }: { r: GoogleReview }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 260;
  const author = r.authorUrl ? (
    <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground text-sm truncate hover:underline">{r.author}</a>
  ) : (
    <span className="font-semibold text-foreground text-sm truncate">{r.author}</span>
  );
  return (
    <article className="rounded-2xl bg-card border border-border/60 p-6 flex flex-col" style={{ boxShadow: "var(--shadow-soft)" }}>
      <div className="flex items-center gap-3 mb-3">
        {r.authorPhoto ? (
          <img src={r.authorPhoto} alt="" width={40} height={40} loading="lazy" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            {r.author.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="flex-1 min-w-0 flex flex-col">
          {author}
          <span className="text-[11px] text-muted-foreground">{r.relativeTime}</span>
        </div>
        <GoogleLogo />
      </div>
      <Stars rating={r.rating} size="w-3.5 h-3.5" />
      <p className={`mt-3 text-sm text-foreground/80 leading-relaxed whitespace-pre-line ${!open && long ? "line-clamp-6" : ""}`}>{r.text}</p>
      {long && (
        <button type="button" onClick={() => setOpen((o) => !o)} className="mt-2 self-start text-xs font-semibold text-primary hover:underline">
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </article>
  );
}

/**
 * Live Google reviews (rating, review count and up to five recent reviews)
 * fetched from /api/google-reviews. Falls back to a link to the Google
 * Business Profile when the API key isn't set or Google is unreachable.
 */
export function GoogleReviewsSection({ limit = 5, className = "" }: { limit?: number; className?: string }) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/google-reviews")
      .then((r) => r.json() as Promise<GoogleReviewsData & { error?: boolean }>)
      .then((d) => {
        if (cancelled) return;
        if (d.configured && !d.error && d.reviews.length > 0) setState({ status: "ready", data: d });
        else setState({ status: "fallback" });
      })
      .catch(() => !cancelled && setState({ status: "fallback" }));
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === "loading") {
    return (
      <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-4 ${className}`} aria-busy="true" aria-label="Loading Google reviews">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 rounded-2xl bg-secondary/40 animate-pulse" />
        ))}
      </div>
    );
  }

  if (state.status === "fallback") {
    return (
      <div className={`rounded-3xl border border-border/60 bg-card p-8 text-center max-w-2xl mx-auto ${className}`}>
        <GoogleLogo className="w-8 h-8 mx-auto mb-3" />
        <p className="font-display text-xl font-semibold">Read our reviews on Google</p>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
          See what patients in RT Nagar have written, unedited, on our Google Business Profile.
        </p>
        <a href={FALLBACK_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
          Open Google reviews <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    );
  }

  const { data } = state;
  const allUrl = data.mapsUrl || FALLBACK_URL;
  const writeUrl = data.placeId ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(data.placeId)}` : FALLBACK_URL;
  return (
    <div className={className}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-2xl bg-card border border-border/60 p-5 mb-6">
        <div className="flex items-center gap-4">
          <GoogleLogo className="w-9 h-9" />
          <div>
            {data.rating !== undefined && (
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl font-bold text-foreground">{data.rating.toFixed(1)}</span>
                <Stars rating={data.rating} />
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              {data.total ? `Based on ${data.total.toLocaleString("en-IN")} Google reviews` : "Google reviews"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={allUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold border border-border bg-background hover:bg-secondary/50">
            Read all <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href={writeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            <PenLine className="w-4 h-4" /> Write a review
          </a>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.reviews.slice(0, limit).map((r) => (
          <ReviewCard key={r.author + r.publishTime} r={r} />
        ))}
      </div>
      <p className="mt-4 text-[11px] text-muted-foreground text-center">Reviews shown live from Google. Google selects which reviews are returned.</p>
    </div>
  );
}
