import { Sparkle, Smile, HeartPulse, Stethoscope } from "lucide-react";

/**
 * Gentle floating dental icons + sparkles, layered behind hero content.
 * Pointer-events: none, decorative only.
 */
export function FloatingHeroIcons() {
  const items = [
    { Icon: Smile, top: "12%", left: "8%", size: 22, delay: "0s", duration: "7s" },
    { Icon: Sparkle, top: "22%", left: "78%", size: 16, delay: "1.4s", duration: "5.5s" },
    { Icon: HeartPulse, top: "62%", left: "6%", size: 20, delay: "2.6s", duration: "8s" },
    { Icon: Stethoscope, top: "78%", left: "84%", size: 22, delay: "0.8s", duration: "6.5s" },
    { Icon: Sparkle, top: "44%", left: "46%", size: 14, delay: "3.2s", duration: "5s" },
    { Icon: Sparkle, top: "8%", left: "52%", size: 12, delay: "2s", duration: "6s" },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map(({ Icon, top, left, size, delay, duration }, i) => (
        <span
          key={i}
          className="absolute text-primary/30"
          style={{
            top,
            left,
            animation: `float-soft ${duration} ease-in-out infinite`,
            animationDelay: delay,
          }}
        >
          <Icon style={{ width: size, height: size }} />
        </span>
      ))}
    </div>
  );
}