import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { NAP, SITE, MAILTO_HREF, absoluteUrl } from "@/lib/site-config";

/**
 * Replaces the previous /hipaa route. HIPAA is United States legislation and
 * has no application to a clinic in Karnataka; patient data here is governed by
 * the Digital Personal Data Protection Act, 2023.
 *
 * TODO_LEGAL: have a qualified Indian practitioner review this before launch,
 * and name a real Data Protection Officer with reachable contact details.
 */
export const Route = createFileRoute("/data-protection")({
  head: () => ({
    meta: [
      { title: "Data Protection & Patient Privacy — Shine Ark Dental" },
      { name: "description", content: "How Shine Ark Dental in RT Nagar, Bengaluru collects, uses and protects your personal and health data under India's Digital Personal Data Protection Act, 2023." },
      { property: "og:title", content: "Data Protection Notice — Shine Ark Dental" },
      { property: "og:url", content: absoluteUrl("/data-protection") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/data-protection") }],
  }),
  component: DataProtectionPage,
});

function DataProtectionPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <article className="max-w-3xl mx-auto px-5 py-20 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Legal</p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
          Data Protection &amp; Patient Privacy
        </h1>
        <p className="text-sm text-muted-foreground mt-3">
          Under the Digital Personal Data Protection Act, 2023 · Effective August 2026
        </p>

        <div className="mt-10 space-y-8">
          <p className="text-sm text-foreground/80 leading-relaxed">
            <strong>
              This notice explains what personal data {SITE.name} collects about you, why we
              collect it, how long we keep it, and the rights you have over it. Please read it
              carefully.
            </strong>
          </p>

          <Section title="Who is responsible for your data">
            {SITE.name}, {NAP.street}, {NAP.city}, {NAP.region} {NAP.postalCode}, acts as the
            Data Fiduciary for the personal data described here. You are the Data Principal.
          </Section>

          <Section title="What we collect">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Identity and contact data</strong> — your name, phone number, email address and, where relevant, date of birth.</li>
              <li><strong>Health data</strong> — dental and medical history, clinical notes, radiographs, photographs and treatment plans.</li>
              <li><strong>Payment data</strong> — amounts billed and paid, and any insurance or corporate OPD policy details you share with us.</li>
              <li><strong>Website data</strong> — analytics about how this site is used, collected only after you accept the cookie notice.</li>
            </ul>
          </Section>

          <Section title="Why we use it">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>To treat you</strong> — diagnosis, planning, and coordinating with laboratories or specialists where your care requires it.</li>
              <li><strong>To contact you</strong> — confirming appointments, sending reminders, and replying to enquiries you send us.</li>
              <li><strong>To bill you</strong> — raising invoices and, where you ask us to, checking what your policy covers.</li>
              <li><strong>To meet legal duties</strong> — record-keeping obligations that apply to clinical establishments in Karnataka.</li>
            </ul>
          </Section>

          <Section title="Consent">
            We process your data on the consent you give when you register as a patient or submit
            a form on this website. You may withdraw consent at any time by writing to us. Withdrawing
            consent does not affect processing already carried out, and we may still need to retain
            clinical records where the law requires it.
          </Section>

          <Section title="Who we share it with">
            We do not sell your data. We share it only with dental laboratories and specialists
            involved in your treatment, our payment and communication providers acting on our
            instructions, and any authority we are legally obliged to disclose it to. We do not
            transfer your data outside India except where a service provider we use requires it,
            and only under the safeguards the Act requires.
          </Section>

          <Section title="How long we keep it">
            Clinical records are retained for the period required for clinical establishments in
            India, and longer where a matter remains open. Enquiry and booking records submitted
            through this website are kept for as long as needed to respond and to maintain our
            business records, then deleted.
          </Section>

          <Section title="Your rights">
            <ul className="list-disc pl-5 space-y-2">
              <li>Ask for a summary of the personal data we hold about you and how it is processed.</li>
              <li>Ask us to correct, complete or update anything inaccurate.</li>
              <li>Ask us to erase data we no longer have a lawful reason to keep.</li>
              <li>Nominate another person to exercise these rights on your behalf.</li>
              <li>Raise a grievance with us, and escalate to the Data Protection Board of India if we do not resolve it.</li>
            </ul>
          </Section>

          <Section title="How we protect it">
            Records are stored on access-controlled systems, transmitted over encrypted
            connections, and reachable only by staff who need them to do their work.
          </Section>

          <Section title="Grievance redressal">
            Write to our Data Protection Officer at{" "}
            <a href={MAILTO_HREF} className="text-primary hover:underline">{NAP.email}</a> or call{" "}
            <span className="text-foreground font-medium">{NAP.phoneDisplay}</span>. We will
            acknowledge your request and respond within the timelines set by the Act. If you are
            not satisfied with our response, you may complain to the Data Protection Board of
            India. We will not treat you differently for raising a complaint.
          </Section>

          <Section title="Contact">
            Data Protection Officer · {SITE.name} · {NAP.street}, {NAP.city},{" "}
            {NAP.region} {NAP.postalCode} ·{" "}
            <a href={MAILTO_HREF} className="text-primary hover:underline">{NAP.email}</a>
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
