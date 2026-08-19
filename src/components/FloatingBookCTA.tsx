import { Link } from "@tanstack/react-router";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { TEL_HREF, WHATSAPP_HREF } from "@/lib/site-config";

export function FloatingBookCTA() {
  const [pulse, setPulse] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show after user scrolls past hero
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Pulse every 9 seconds (not continuous flashing)
    const id = window.setInterval(() => {
      setPulse(true);
      window.setTimeout(() => setPulse(false), 1400);
    }, 9000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`hidden md:flex fixed bottom-7 right-7 z-40 items-center gap-3 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <a
        href={TEL_HREF}
        aria-label="Call us"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-background text-foreground shadow-lg transition active:scale-[0.98]"
      >
        <Phone className="h-5 w-5" />
      </a>

      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition active:scale-[0.98]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      <Link
        to="/contact"
        aria-label="Book an appointment"
        className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-500 active:scale-[0.97]"
        style={{
          background: "var(--gradient-primary)",
          boxShadow: pulse
            ? "0 0 0 10px color-mix(in oklab, var(--primary) 18%, transparent), var(--shadow-elevated)"
            : "var(--shadow-elevated)",
          transition: "box-shadow 1.2s ease, opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <Calendar className="w-4 h-4" />
        Book appointment
      </Link>
    </div>
  );
}