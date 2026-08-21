import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { INSURANCE_CARRIERS, NAP, absoluteUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { submitInsuranceVerification } from "@/server/submit-insurance";

export const Route = createFileRoute("/insurance")({
  head: () => ({
    meta: [
      { title: "Insurance & payment options — Shine Ark Dental, RT Nagar" },
      { name: "description", content: "Check what your health policy or corporate OPD plan covers at Shine Ark Dental, RT Nagar Bengaluru — free, within 1 working day. No-cost EMI also available." },
      { property: "og:title", content: "Free insurance verification — Shine Ark Dental" },
      { property: "og:description", content: "Submit your insurance info and we'll verify coverage before your visit — free, no commitment." },
      { property: "og:url", content: absoluteUrl("/insurance") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/insurance") }],
  }),
  component: InsurancePage,
});

const RELATIONSHIP = ["Self", "Spouse", "Parent", "Child", "Other"];

function InsurancePage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<{
    full_name: string; date_of_birth: string; email: string; phone: string;
    carrier: string; member_id: string; group_number: string;
    subscriber_name: string; subscriber_dob: string;
    relationship_to_subscriber: string; notes: string;
  }>({
    full_name: "",
    date_of_birth: "",
    email: "",
    phone: "",
    carrier: INSURANCE_CARRIERS[0],
    member_id: "",
    group_number: "",
    subscriber_name: "",
    subscriber_dob: "",
    relationship_to_subscriber: "Self",
    notes: "",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim() || !form.phone.trim() || !form.member_id.trim()) {
      toast.error("Please fill in name, email, phone, and member ID.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error("That email address doesn't look right.");
      return;
    }

    setSubmitting(true);
    try {
      await submitInsuranceVerification({
        data: {
          fullName: form.full_name.trim(),
          dateOfBirth: form.date_of_birth || undefined,
          email: form.email.trim(),
          phone: form.phone.trim(),
          carrier: form.carrier,
          memberId: form.member_id.trim(),
          groupNumber: form.group_number.trim() || undefined,
          subscriberName: form.subscriber_name.trim() || undefined,
          subscriberDob: form.subscriber_dob || undefined,
          relationshipToSubscriber: form.relationship_to_subscriber,
          notes: form.notes.trim() || undefined,
        },
      });

      trackEvent("insurance_verification_submitted", { carrier: form.carrier });
      toast.success("Got it — we'll email you what your policy covers within 1 working day.");
      navigate({ to: "/thank-you" });
    } catch {
      toast.error(`Something went wrong. Please call us at ${NAP.phoneDisplay}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="max-w-3xl mx-auto px-5 py-20 lg:py-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-background/70 border border-border/60 px-3 py-1.5 text-xs font-semibold text-primary mb-5">
            <ShieldCheck className="w-3.5 h-3.5" /> Free · No commitment · 1 working day
          </div>
          <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight" style={{ lineHeight: 1.05 }}>
            Verify your dental <span className="italic font-normal text-primary">benefits.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Most dental care in India is paid out of pocket. Send us your policy details and we'll tell you exactly what — if anything — is covered, before you book. No-cost EMI is available either way.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <form
            onSubmit={submit}
            className="rounded-3xl bg-card border border-border/60 p-8 lg:p-10 space-y-5"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full name" required>
                <input type="text" className="ins-input" value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              </Field>
              <Field label="Date of birth">
                <input type="date" className="ins-input" value={form.date_of_birth}
                  onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })} />
              </Field>
              <Field label="Email" required>
                <input type="email" className="ins-input" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </Field>
              <Field label="Phone" required>
                <input type="tel" className="ins-input" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </Field>
            </div>

            <Field label="Insurer or plan" required>
              <select className="ins-input" value={form.carrier}
                onChange={(e) => setForm({ ...form, carrier: e.target.value })}>
                {INSURANCE_CARRIERS.map((c) => <option key={c} value={c}>{c}</option>)}
                <option value="Other">Other</option>
              </select>
            </Field>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Policy / member ID" required>
                <input type="text" className="ins-input" value={form.member_id}
                  onChange={(e) => setForm({ ...form, member_id: e.target.value })} />
              </Field>
              <Field label="Corporate / group number">
                <input type="text" className="ins-input" value={form.group_number}
                  onChange={(e) => setForm({ ...form, group_number: e.target.value })} />
              </Field>
            </div>

            <Field label="Relationship to subscriber">
              <div className="flex flex-wrap gap-2">
                {RELATIONSHIP.map((r) => (
                  <button type="button" key={r}
                    onClick={() => setForm({ ...form, relationship_to_subscriber: r })}
                    className={`text-sm px-4 py-2 rounded-full border transition ${
                      form.relationship_to_subscriber === r
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40"
                    }`}>
                    {r}
                  </button>
                ))}
              </div>
            </Field>

            {form.relationship_to_subscriber !== "Self" && (
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Subscriber's full name">
                  <input type="text" className="ins-input" value={form.subscriber_name}
                    onChange={(e) => setForm({ ...form, subscriber_name: e.target.value })} />
                </Field>
                <Field label="Subscriber's date of birth">
                  <input type="date" className="ins-input" value={form.subscriber_dob}
                    onChange={(e) => setForm({ ...form, subscriber_dob: e.target.value })} />
                </Field>
              </div>
            )}

            <Field label="Notes (optional)">
              <textarea className="ins-input min-h-[90px] resize-y" value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Anything we should know about your coverage or upcoming treatment?" />
            </Field>

            <button type="submit" disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90 active:scale-[0.99]"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}>
              {submitting ? "Sending…" : "Verify my benefits"}
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Your information is transmitted securely and used only to check what your policy covers. We handle it under India's Digital Personal Data Protection Act, 2023.
            </p>
          </form>
        </div>
      </section>

      <SiteFooter />

      <style>{`
        .ins-input {
          width: 100%;
          background: var(--background);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: var(--foreground);
          transition: all 0.15s;
        }
        .ins-input::placeholder { color: var(--muted-foreground); opacity: 0.7; }
        .ins-input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 15%, transparent); }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground mb-2">
        {label}{required && <span className="text-primary"> *</span>}
      </span>
      {children}
    </label>
  );
}