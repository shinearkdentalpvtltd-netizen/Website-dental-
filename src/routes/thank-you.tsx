import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { trackEvent } from "@/lib/analytics";
import { NAP, TEL_HREF, absoluteUrl } from "@/lib/site-config";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thanks — we got your request | Shine Ark Dental" },
      { name: "description", content: "Your booking request was received. We'll call to confirm a time within the day." },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "Thanks — we got your request" },
      { property: "og:url", content: absoluteUrl("/thank-you") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/thank-you") }],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  useEffect(() => {
    trackEvent("booking_request_confirmation_viewed");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main" className="max-w-2xl mx-auto px-5 py-24 text-center">
        <div
          className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6"
          style={{ background: "var(--gradient-primary)" }}
        >
          <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
          Thank you — we've got your request.
        </h1>
        <p className="mt-5 text-muted-foreground">
          Our team will reach out within the day to confirm your appointment.
          For anything urgent, please call us directly at{" "}
          <a href={TEL_HREF} className="text-foreground font-semibold underline">
            {NAP.phoneDisplay}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Link to="/" className="rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
            Back to home
          </Link>
          <Link to="/services" className="rounded-xl px-5 py-3 text-sm font-semibold border border-border hover:bg-secondary">
            Explore services
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}