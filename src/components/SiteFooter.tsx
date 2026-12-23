import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Instagram, ArrowUpRight, ShieldCheck, Award, BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/logo-kannada.png";
import { NAP, TEL_HREF, MAILTO_HREF, HOURS, HOURS_NOTE, SOCIAL, formatSessions } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { subscribeToNewsletter } from "@/server/subscribe-newsletter";

const LINKS_PRACTICE = [
  { label: "Services", to: "/services" as const },
  { label: "Pricing", to: "/pricing" as const },
  { label: "Insurance", to: "/insurance" as const },
  { label: "Reviews", to: "/reviews" as const },
  { label: "Blog", to: "/blog" as const },
  { label: "About the clinic", to: "/about" as const },
  { label: "Book a visit", to: "/contact" as const },
];

const LINKS_TREATMENTS = [
  { label: "Root canal treatment", to: "/root-canal" as const },
  { label: "Braces", to: "/braces" as const },
  { label: "Kids dentist", to: "/kids-dentist" as const },
  { label: "Tooth extraction", to: "/tooth-extraction" as const },
  { label: "Crowns & bridges", to: "/dental-crowns" as const },
  { label: "Cleanings & exams", to: "/cleanings" as const },
  { label: "Clear aligners", to: "/clear-aligners" as const },
  { label: "Invisalign", to: "/invisalign-bangalore" as const },
  { label: "Dental implants", to: "/dental-implants-bangalore" as const },
  { label: "All-on-4 implants", to: "/all-on-4-implants" as const },
  { label: "Porcelain veneers", to: "/veneers" as const },
  { label: "Teeth whitening", to: "/teeth-whitening" as const },
  { label: "Tooth-coloured fillings", to: "/dental-fillings" as const },
  { label: "Gum treatment", to: "/gum-treatment" as const },
  { label: "Dentures", to: "/dentures" as const },
  { label: "Full mouth rehabilitation", to: "/full-mouth-rehabilitation" as const },
  { label: "Smile makeover", to: "/smile-makeover" as const },
  { label: "Emergency dentist", to: "/emergency-dentist" as const },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-secondary/30 pb-20 md:pb-0">
      <div className="absolute inset-0 dot-grid-bg opacity-[0.4] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 pt-20 pb-10">
        {/* CTA strip */}
        <div className="rounded-3xl p-8 lg:p-12 mb-16 relative overflow-hidden" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}>
          <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 70% 20%, white, transparent 60%)" }} />
          <div className="relative grid lg:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground tracking-tight" style={{ lineHeight: "1.1" }}>
                Get gentle reminders & smile tips, monthly.
              </h3>
              <p className="text-primary-foreground/80 mt-3 text-sm max-w-md">
                One short email. Real advice from our dentists. No spam — ever.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center" aria-label="Shine Ark Dental — home">
              <img src={logo} alt="Shine Ark Dental — ಶೈನ್ ಆರ್ಕ್ ಡೆಂಟಲ್" width={400} height={190} loading="lazy" className="h-20 w-auto" />
            </Link>
            <p className="mt-5 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Calm, modern dentistry in RT Nagar, Bengaluru. We treat patients of every age with care, precision, and a gentle touch.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge icon={ShieldCheck} label="DPDP compliant" />
              <Badge icon={Award} label="DCI registered" />
              <Badge icon={BadgeCheck} label="Clear aligners" />
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-semibold text-foreground text-sm mb-4">Practice</h4>
            <ul className="space-y-3 text-sm">
              {LINKS_PRACTICE.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 group">
                    {l.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-foreground text-sm mb-4">Treatments</h4>
            <ul className="space-y-3 text-sm">
              {LINKS_TREATMENTS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 group">
                    {l.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-foreground text-sm mb-4">Visit us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span>{NAP.street}<br />{NAP.city}, {NAP.region} {NAP.postalCode}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary" />
                <a href={TEL_HREF} className="hover:text-foreground">{NAP.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary" />
                <a href={MAILTO_HREF} className="hover:text-foreground">{NAP.email}</a>
              </li>
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground max-w-xs">
              {HOURS.map((h) => (
                <span key={h.day} className="contents">
                  <span>{h.day}</span>
                  <span className="text-foreground text-right">
                    {formatSessions(h).map((t) => <span key={t} className="block">{t}</span>)}
                  </span>
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground max-w-xs">{HOURS_NOTE}</p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Shine Ark Dental · A private dental practice in Bengaluru.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
            <Link to="/data-protection" className="hover:text-foreground">Data protection</Link>
            {SOCIAL.instagram ? (
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground inline-flex items-center gap-1.5"><Instagram className="w-3.5 h-3.5" /> Instagram</a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await subscribeToNewsletter({ data: { email: value, source: "site_footer" } });
      trackEvent("newsletter_subscribed", { is_new: result.isNew });
      toast.success(
        result.isNew
          ? "You're on the list — first tips land next month."
          : "You're already subscribed — nothing more to do.",
      );
      setEmail("");
      setDone(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Please try again.";
      toast.error(`Couldn't sign you up. ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2 lg:justify-end">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (done) setDone(false);
        }}
        disabled={submitting}
        placeholder="you@example.com"
        className="flex-1 lg:max-w-xs rounded-xl bg-white/95 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white/40 disabled:opacity-70"
      />
      <button
        type="submit"
        disabled={submitting}
        className="rounded-xl bg-foreground text-background px-5 py-3 text-sm font-semibold hover:opacity-90 transition active:scale-[0.97] disabled:opacity-70"
      >
        {submitting ? "Signing up…" : done ? "Subscribed ✓" : "Subscribe"}
      </button>
    </form>
  );
}

function Badge({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground bg-card border border-border/60 px-2.5 py-1.5 rounded-full">
      <Icon className="w-3 h-3 text-primary" />
      {label}
    </span>
  );
}