import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { NAP, MAILTO_HREF, absoluteUrl } from "@/lib/site-config";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Shine Ark Dental" },
      { name: "description", content: "How Shine Ark Dental collects, uses, and protects your personal information." },
      { property: "og:title", content: "Privacy Policy — Shine Ark Dental" },
      { property: "og:description", content: "Our commitment to your privacy." },
      { property: "og:url", content: absoluteUrl("/privacy") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/privacy") }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <article className="max-w-3xl mx-auto px-5 py-20 lg:py-28 prose-content">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Legal</p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mt-3">Last updated: May 2026</p>

        <div className="mt-10 space-y-8 text-foreground/85 leading-relaxed">
          <Section title="Who we are">
            Shine Ark Dental ("we", "us") is a dental practice based in RT Nagar, Bengaluru, India. This policy explains how we handle the information you give us through this website and during your visits.
          </Section>

          <Section title="Information we collect">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Contact details</strong> you submit via our booking form (name, email, phone, requested service, preferred time, optional message).</li>
              <li><strong>Health information</strong> you share at the clinic, governed by the Digital Personal Data Protection Act, 2023 and our <a href="/data-protection" className="text-primary hover:underline">Data Protection Notice</a>.</li>
              <li><strong>Basic site analytics</strong> (page views, device type) used to improve the site.</li>
            </ul>
          </Section>

          <Section title="How we use it">
            We use your information only to schedule and provide dental care, respond to questions, send appointment confirmations and reminders, and meet our legal obligations. We never sell your data.
          </Section>

          <Section title="How we protect it">
            Booking submissions are transmitted over HTTPS and stored in a secure, access-controlled database. Clinical records are kept in an access-controlled practice management system.
          </Section>

          <Section title="Your choices">
            You can request a copy of your records, ask us to correct them, or ask us to delete information that is not required by law to be retained. Email <a href={MAILTO_HREF} className="text-primary hover:underline">{NAP.email}</a>.
          </Section>

          <Section title="Contact">
            Shine Ark Dental · RT Nagar, Bengaluru, Karnataka · +91 9943376504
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
      <div className="text-sm text-foreground/80 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}
