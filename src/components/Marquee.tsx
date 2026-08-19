import type { ReactNode } from "react";

export function Marquee({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee-fade overflow-hidden ${className}`}>
      <div className="flex gap-12 w-max animate-marquee">
        {doubled.map((it, i) => (
          <div key={i} className="flex items-center shrink-0 text-muted-foreground">{it}</div>
        ))}
      </div>
    </div>
  );
}