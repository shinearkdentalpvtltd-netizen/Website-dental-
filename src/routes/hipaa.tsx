import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/hipaa")({
  head: () => ({
    meta: [
      { title: "HIPAA Notice of Privacy Practices — Shine Ark Dental" },
      { name: "description", content: "How Shine Ark Dental uses and discloses your protected health information under HIPAA." },
      { property: "og:title", content: "HIPAA Notice — Shine Ark Dental" },
      { property: "og:url", content: "/hipaa" },
    ],
    links: [{ rel: "canonical", href: "/hipaa" }],
  }),
  component: HipaaPage,
});

function HipaaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <article className="max-w-3xl mx-auto px-5 py-20 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Legal</p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">HIPAA Notice of Privacy Practices</h1>
        <p className="text-sm text-muted-foreground mt-3">Effective: May 2026</p>

        <div className="mt-10 space-y-8">
          <p className="text-sm text-foreground/80 leading-relaxed">
            <strong>This notice describes how medical information about you may be used and disclosed and how you can get access to this information. Please review it carefully.</strong>
          </p>

          <Section title="Our duties">
            We are required by law to maintain the privacy of your protected health information ("PHI"), provide you with this notice of our legal duties and privacy practices, and follow the terms of the notice currently in effect.
          </Section>
          <Section title="How we may use your PHI">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Treatment</strong> — coordinating dental care with specialists, labs, and other providers.</li>
              <li><strong>Payment</strong> — billing your insurance and collecting payment for services rendered.</li>
              <li><strong>Health-care operations</strong> — quality assurance, training, scheduling, and practice administration.</li>
            </ul>
          </Section>
          <Section title="Your rights">
            <ul className="list-disc pl-5 space-y-2">
              <li>Inspect and copy your records.</li>
              <li>Request amendments to your records.</li>
              <li>Request restrictions on certain uses or disclosures.</li>
              <li>Request confidential communication by alternate means.</li>
              <li>Receive an accounting of disclosures.</li>
              <li>Receive a paper copy of this notice on request.</li>
            </ul>
          </Section>
          <Section title="Complaints">
            If you believe your privacy rights have been violated, you may file a complaint with our Privacy Officer at (415) 555-0123 or with the U.S. Department of Health and Human Services. We will not retaliate against you for filing a complaint.
          </Section>
          <Section title="Contact">
            Privacy Officer · Shine Ark Dental · RT Nagar, Bengaluru, Karnataka · <a href="mailto:hello@northbay.dental" className="text-primary hover:underline">hello@northbay.dental</a>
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
