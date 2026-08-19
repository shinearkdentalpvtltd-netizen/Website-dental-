import { useRef, useState, useCallback } from "react";

type Props = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
};

export function BeforeAfterSlider({ beforeSrc, afterSrc, beforeLabel = "Before", afterLabel = "After" }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={`${beforeLabel} vs ${afterLabel} comparison slider`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); setPos((p) => Math.max(0, p - 5)); }
        else if (e.key === "ArrowRight") { e.preventDefault(); setPos((p) => Math.min(100, p + 5)); }
        else if (e.key === "Home") { e.preventDefault(); setPos(0); }
        else if (e.key === "End") { e.preventDefault(); setPos(100); }
      }}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-border/60 bg-secondary select-none touch-none"
      style={{ boxShadow: "var(--shadow-soft)" }}
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseDown={(e) => { dragging.current = true; move(e.clientX); }}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onTouchMove={(e) => move(e.touches[0].clientX)}
      onTouchStart={(e) => move(e.touches[0].clientX)}
    >
      <img src={afterSrc} alt={afterLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img
          src={beforeSrc}
          alt={beforeLabel}
          className="absolute inset-0 h-full w-auto max-w-none object-cover"
          style={{ width: `${(100 / pos) * 100}%` }}
          draggable={false}
        />
      </div>
      <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-widest bg-background/85 backdrop-blur px-2 py-1 rounded-full text-foreground">{beforeLabel}</span>
      <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground px-2 py-1 rounded-full" style={{ background: "var(--gradient-primary)" }}>{afterLabel}</span>
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
        style={{ left: `calc(${pos}% - 1px)`, boxShadow: "0 0 0 1px rgba(0,0,0,0.08)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center" style={{ boxShadow: "var(--shadow-soft)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-foreground"><path d="M9 18l-6-6 6-6M15 6l6 6-6 6"/></svg>
        </div>
      </div>
    </div>
  );
}
