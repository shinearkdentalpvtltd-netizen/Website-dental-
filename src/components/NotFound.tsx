import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="max-w-2xl mx-auto px-5 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">404</p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
          We couldn't find that page.
        </h1>
        <p className="mt-4 text-muted-foreground">
          The link may be old or mistyped. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link to="/" className="rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            Back to home
          </Link>
          <Link to="/services" className="rounded-xl px-5 py-3 text-sm font-semibold border border-border hover:bg-secondary">
            See services
          </Link>
          <Link to="/contact" className="rounded-xl px-5 py-3 text-sm font-semibold border border-border hover:bg-secondary">
            Book a visit
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}