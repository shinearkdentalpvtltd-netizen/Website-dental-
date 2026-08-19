import { useEffect, useState } from "react";

export function MouseGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    // Disable on touch / coarse pointer devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      setEnabled(false);
      return;
    }
    let raf = 0;
    let nextX = 0;
    let nextY = 0;
    const onMove = (e: MouseEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          setPos({ x: nextX, y: nextY });
          raf = 0;
        });
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, color-mix(in oklab, var(--primary) 14%, transparent), transparent 60%)`,
        mixBlendMode: "screen",
        transition: "background-position 0.1s linear",
      }}
    />
  );
}