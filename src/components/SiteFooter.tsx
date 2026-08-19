import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Instagram, ArrowUpRight, ShieldCheck, Award, BadgeCheck } from "lucide-react";
import logo from "@/assets/logo.png";
import { NAP, TEL_HREF, MAILTO_HREF, HOURS, SOCIAL } from "@/lib/site-config";

const LINKS_PRACTICE = [
  { label: "Services", to: "/services" as const },
  { label: "Pricing", to: "/pricing" as const },
  { label: "Insurance", to: "/insurance" as const },
  { label: "Reviews", to: "/reviews" as const },
  { label: "Blog", to: "/blog" as const },
  { label: "About the studio", to: "/about" as const },
  { label: "Book a visit", to: "/contact" as const },
];

const LINKS_TREATMENTS = [
  { label: "Cleanings & exams", to: "/cleanings" as const },
  { label: "Invisalign", to: "/invisalign" as const },
  { label: "Dental implants", to: "/dental-implants" as const },
  { label: "Porcelain veneers", to: "/veneers" as const },
  { label: "Teeth whitening", to: "/teeth-whitening" as const },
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
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-2 lg:justify-end"
            >
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 lg:max-w-xs rounded-xl bg-white/95 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <button className="rounded-xl bg-foreground text-background px-5 py-3 text-sm font-semibold hover:opacity-90 transition active:scale-[0.97]">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center" aria-label="Shine Ark Dental — home">
              <img src={logo} alt="Shine Ark Dental" className="h-11 w-auto" />
            </Link>
            <p className="mt-5 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Calm, modern dentistry in RT Nagar, Bengaluru. We treat patients of every age with care, precision, and a gentle touch.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge icon={ShieldCheck} label="HIPAA" />
              <Badge icon={Award} label="ADA member" />
              <Badge icon={BadgeCheck} label="Invisalign Diamond+" />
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
                  <span className="text-foreground text-right">{h.hours}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Shine Ark Dental · A private dental practice in Bengaluru.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
            <Link to="/hipaa" className="hover:text-foreground">HIPAA</Link>
            {SOCIAL.instagram ? (
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground inline-flex items-center gap-1.5"><Instagram className="w-3.5 h-3.5" /> Instagram</a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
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