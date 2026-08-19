import { Link } from "@tanstack/react-router";
import { Phone, Calendar, MessageCircle } from "lucide-react";
import { TEL_HREF, WHATSAPP_HREF } from "@/lib/site-config";

export function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 pointer-events-none">
      <div
        className="pointer-events-auto grid grid-cols-3 gap-2 rounded-2xl p-1.5 bg-background/85 backdrop-blur-xl border border-border/70"
        style={{ boxShadow: "var(--shadow-elevated)" }}
      >
        <a
          href={TEL_HREF}
          className="inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-foreground bg-secondary/70 active:scale-[0.98] transition"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white bg-emerald-500 active:scale-[0.98] transition"
        >
          <MessageCircle className="w-4 h-4" />
          Chat
        </a>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-primary-foreground active:scale-[0.98] transition"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Calendar className="w-4 h-4" />
          Book
        </Link>
      </div>
    </div>
  );
}
