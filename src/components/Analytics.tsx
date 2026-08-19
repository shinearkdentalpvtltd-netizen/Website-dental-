import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";

/**
 * Lightweight GA4 loader + SPA pageview tracker.
 * Set VITE_GA_MEASUREMENT_ID (e.g. "G-XXXXXXXXXX") in env to enable.
 *
 * Conversion events fire via the global helper:
 *   import { trackEvent } from "@/components/Analytics";
 *   trackEvent("booking_request_submitted", { service });
 */
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

export function Analytics() {
  const router = useRouter();

  useEffect(() => {
    if (!GA_ID) return;
    if (typeof window === "undefined") return;
    // Respect consent — banner sets this to "granted" or "denied"
    const consent = localStorage.getItem("ck_analytics_consent");
    if (consent === "denied") return;

    if (!document.getElementById("ga4-loader")) {
      const s = document.createElement("script");
      s.id = "ga4-loader";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      window.gtag = function gtag(...args: unknown[]) {
        (window.dataLayer as unknown[]).push(args);
      };
      window.gtag("js", new Date());
      window.gtag("config", GA_ID, { send_page_view: false });
    }

    const sendPageView = () => {
      const path = window.location.pathname + window.location.search;
      window.gtag?.("event", "page_view", { page_path: path, page_location: window.location.href });
    };
    sendPageView();
    const unsub = router.subscribe("onResolved", sendPageView);
    return unsub;
  }, [router]);

  return null;
}