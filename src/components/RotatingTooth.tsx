import { Sparkles } from "lucide-react";
import toothImg from "@/assets/tooth-3d.png";

/**
 * Pure-CSS 3D rotating tooth ornament — no Three.js dependency.
 * Highlights implants / crowns / aligners via floating chips.
 */
export function RotatingTooth({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      <div
        className="relative mx-auto"
        style={{
          width: 180,
          height: 220,
          perspective: "900px",
        }}
      >
        <div
          className="absolute inset-0 group transition-transform duration-500 ease-out hover:-translate-y-2 hover:rotate-[-4deg] hover:scale-105 animate-float-soft"
          style={{ transformStyle: "preserve-3d" }}
        >
          <img
            src={toothImg}
            alt=""
            width={512}
            height={640}
            className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_22px_40px_rgba(46,107,138,0.28)] transition-all duration-500 group-hover:drop-shadow-[0_30px_55px_rgba(46,107,138,0.45)]"
          />
        </div>

        {/* Soft floor shadow */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-[-18px] w-32 h-4 rounded-full blur-md opacity-50"
          style={{ background: "radial-gradient(ellipse, var(--primary) 0%, transparent 70%)" }}
        />
      </div>

      {/* Highlight chips */}
      <div className="absolute -left-2 top-6 glass-card rounded-full px-3 py-1.5 text-[11px] font-semibold text-foreground animate-float-soft" style={{ boxShadow: "var(--shadow-soft)" }}>
        Implants
      </div>
      <div className="absolute -right-2 top-1/2 glass-card rounded-full px-3 py-1.5 text-[11px] font-semibold text-foreground animate-float-soft" style={{ boxShadow: "var(--shadow-soft)", animationDelay: "1.2s" }}>
        Crowns
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 glass-card rounded-full px-3 py-1.5 text-[11px] font-semibold text-foreground animate-float-soft inline-flex items-center gap-1" style={{ boxShadow: "var(--shadow-soft)", animationDelay: "2.4s" }}>
        <Sparkles className="w-3 h-3 text-primary" />
        Aligners
      </div>
    </div>
  );
}