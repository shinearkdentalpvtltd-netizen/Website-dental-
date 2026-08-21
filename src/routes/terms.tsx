import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteUrl } from "@/lib/site-config";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — Shine Ark Dental" },
      { name: "description", content: "The terms governing your use of the Shine Ark Dental website, appointment bookings and enquiry forms — RT Nagar, Bengaluru." },
      { property: "og:title", content: "Terms of Use — Shine Ark Dental" },
      { property: "og:url", content: absoluteUrl("/terms") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/terms") }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <article className="max-w-3xl mx-auto px-5 py-20 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Legal</p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">Terms of Use</h1>
        <p className="text-sm text-muted-foreground mt-3">Last updated: May 2026</p>

        <div className="mt-10 space-y-8">
          <Section title="No medical advice">
            The content on this website is for general information only. It is not a substitute for a professional dental exam, diagnosis, or treatment plan. Always consult a licensed dentist for advice about your specific condition.
          </Section>
          <Section title="Booking requests">
            Submitting a booking request does not create a confirmed appointment. Our team will contact you to confirm a time. We may decline or reschedule requests at our discretion.
          </Section>
          <Section title="Acceptable use">
            You agree not to misuse the site — no scraping, automated submissions, security probing, or attempts to access information that is not yours.
          </Section>
          <Section title="Intellectual property">
            All content, branding, and imagery on this site belong to Shine Ark Dental and may not be reproduced without permission.
          </Section>
          <Section title="Liability">
            The site is provided "as is" without warranties of any kind. To the fullest extent permitted by law, Shine Ark Dental is not liable for any damages arising from your use of the site.
          </Section>
          <Section title="Governing law">
            These terms are governed by the laws of India, and the courts at Bengaluru, Karnataka have exclusive jurisdiction.
          </Section>
        </div>
      </article>
      <SiteFooter />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-foreground mb-3">{title}</h2>
      <div className="text-sm text-foreground/80 leading-relaxed">{children}</div>
    </section>
  );
}
