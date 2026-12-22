import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import logoMark from "@/assets/logo-mark.png";
import { NAP, TEL_HREF } from "@/lib/site-config";

const NAV = [
  { to: "/" as const, label: "Home" },
  { to: "/services" as const, label: "Services" },
  { to: "/blog" as const, label: "Blog" },
  { to: "/about" as const, label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50 px-4 pt-4">
      <header
        className={`w-full max-w-6xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled ? "bg-background/80 backdrop-blur-xl border border-border/60" : "bg-transparent border border-transparent"
        }`}
        style={scrolled ? { boxShadow: "var(--shadow-soft)" } : undefined}
      >
        <div className="px-2.5 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-3">
          <Link to="/" className="flex items-center group pl-2" aria-label="Shine Ark Dental — home">
            <img
              src={logoMark}
              alt=""
              width={30}
              height={40}
              className="h-9 w-auto transition-transform group-hover:scale-[1.05]"
            />
            <span className="ml-2 leading-none">
              <span className="block font-display text-[17px] font-bold tracking-tight text-[#1560a8]">Shine Ark</span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.32em] text-[#0b2457] mt-0.5">Dental</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5 p-1 rounded-full bg-secondary/50 border border-border/50">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-4 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground rounded-full transition-colors"
                activeProps={{ className: "text-foreground bg-background shadow-sm" }}
                activeOptions={{ exact: true }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={TEL_HREF}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-3 py-2 rounded-full"
            >
              <Phone className="w-3.5 h-3.5" />
              {NAP.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full pl-4 pr-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-95 transition-all active:scale-[0.97] group"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
            >
              Book a visit
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-secondary text-foreground"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl rounded-b-2xl">
            <nav className="px-4 py-4 flex flex-col gap-1">
              {[...NAV, { to: "/contact" as const, label: "Book a visit" }].map((item, i) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-foreground rounded-xl hover:bg-secondary/60 animate-fade-up-blur"
                  style={{ animationDelay: `${i * 40}ms` }}
                  activeProps={{ className: "bg-secondary/80" }}
                  activeOptions={{ exact: true }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}