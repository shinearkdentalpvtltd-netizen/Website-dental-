import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const KEY = "ck_analytics_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const v = localStorage.getItem(KEY);
    if (!v) setVisible(true);
  }, []);

  if (!visible) return null;

  const decide = (choice: "granted" | "denied") => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      /* ignore */
    }
    setVisible(false);
    if (choice === "granted") {
      // Reload to allow Analytics component to attach without losing context.
      window.location.reload();
    }
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[60] rounded-2xl border border-border/70 bg-background/95 backdrop-blur-xl p-5 text-sm text-foreground"
      style={{ boxShadow: "var(--shadow-elevated)" }}
    >
      <p className="font-medium mb-1">We use cookies for analytics.</p>
      <p className="text-muted-foreground text-xs leading-relaxed">
        We use a small set of cookies to understand how the site is used. No medical
        information is tracked. See our{" "}
        <Link to="/privacy" className="underline hover:text-foreground">privacy policy</Link>.
      </p>
      <div className="mt-4 flex gap-2 justify-end">
        <button
          onClick={() => decide("denied")}
          className="px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:bg-secondary"
        >
          Decline
        </button>
        <button
          onClick={() => decide("granted")}
          className="px-4 py-2 rounded-lg text-xs font-semibold text-primary-foreground"
          style={{ background: "var(--gradient-primary)" }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}