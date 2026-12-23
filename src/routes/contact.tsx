import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, MapPin, Phone, Mail, Clock, CalendarDays, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { NAP, TEL_HREF, MAILTO_HREF, HOURS, HOURS_NOTE, formatSessions, absoluteUrl, DIRECTIONS_HREF } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { submitBookingRequest } from "@/server/submit-booking";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Dentist in RT Nagar, Bangalore | Book an Appointment – Shine Ark Dental" },
      { name: "description", content: "Book a dentist in RT Nagar, Bengaluru for same-week appointments, family care, emergency treatment, and transparent dental pricing." },
      { name: "keywords", content: "dentist in RT Nagar, dental Appointment Bengaluru, family dentist RT Nagar, emergency dentist near me, same-day dentist Bengaluru, dental insurance verification" },
      { property: "og:title", content: "Dentist in RT Nagar, Bangalore | Book an Appointment – Shine Ark Dental" },
      { property: "og:description", content: "Book a dentist in RT Nagar, Bengaluru for same-week appointments, family care, emergency treatment, and transparent dental pricing." },
      { property: "og:url", content: absoluteUrl("/contact") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/contact") },
    ],
  }),
  component: ContactPage,
});

const SERVICES = [
  "General Dentistry",
  "Dental Cleaning & Checkup",
  "Root Canal Treatment",
  "Tooth Fillings",
  "Dental Crowns & Bridges",
  "Dentures",
  "Dental Implants",
  "Invisalign / Teeth Alignment",
  "Teeth Whitening",
  "Porcelain Veneers",
  "Smile Makeover",
  "Kids Dentistry",
  "Gum Disease Treatment",
  "Emergency Dental Care",
  "Other",
];

// Mirrors HOURS: two sessions with a 2:00–5:00 PM break (Sunday evenings only).
const TIME_SLOTS = [
  "9:30 AM", "10:30 AM", "11:30 AM", "12:30 PM", "1:15 PM",
  "Break time, 2:00–5:00 PM (special appointment)",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "8:45 PM",
];

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
function maxDateISO() {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function ContactPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const minDate = useMemo(todayISO, []);
  const maxDate = useMemo(maxDateISO, []);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: SERVICES[0],
    date: "", time: TIME_SLOTS[0], message: "",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name, email, and phone.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error("That email address doesn't look right.");
      return;
    }

    setSubmitting(true);

    try {
      await submitBookingRequest({
        data: {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          service: form.service,
          preferredDate: form.date || undefined,
          preferredTime: form.time,
          message: form.message.trim() || undefined,
        },
      });

      trackEvent("booking_request_submitted", {
        service: form.service,
        preferred_time: form.time,
        preferred_date: form.date,
      });

      toast.success("Request received — we'll confirm within the day.");
      navigate({ to: "/thank-you" });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast.error(`We couldn't submit that. Please call us at ${NAP.phoneDisplay}. (${message})`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="max-w-6xl mx-auto px-5 py-20 lg:py-28 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Book a visit</p>
          <h1 className="font-display text-5xl lg:text-6xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.05" }}>
            Book a dentist in <span className="italic font-normal text-primary">RT Nagar.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Tell us a bit about what you need and we'll confirm a time within the day.
          </p>
          {NAP.googleCalendarBookingUrl && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={NAP.googleCalendarBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.98]"
                style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
              >
                <CalendarDays className="w-4 h-4" /> Book instantly on Google Calendar
              </a>
              <Link
                to="/insurance"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border border-border bg-background hover:bg-secondary/60"
              >
                <ShieldCheck className="w-4 h-4 text-primary" /> Verify insurance
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-card border border-border/60 p-8 lg:p-10" style={{ boxShadow: "var(--shadow-soft)" }}>
              <form onSubmit={submit} className="space-y-5" aria-live="polite">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Your name" required>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="input"
                        placeholder="Ananya Rao"
                      />
                    </Field>
                    <Field label="Phone" required>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="input"
                        placeholder="+91 98450 00000"
                      />
                    </Field>
                  </div>
                  <Field label="Email" required>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input"
                      placeholder="you@example.com"
                    />
                  </Field>

                  <Field label="What can we help with?">
                    <div className="grid sm:grid-cols-2 gap-2">
                      {SERVICES.map((s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setForm({ ...form, service: s })}
                          className={`text-left text-sm px-4 py-3 rounded-xl border transition-all ${
                            form.service === s
                              ? "border-primary bg-primary/5 text-foreground font-medium"
                              : "border-border bg-background text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Preferred date" required>
                      <input
                        type="date"
                        value={form.date}
                        min={minDate}
                        max={maxDate}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="input"
                      />
                    </Field>
                    <Field label="Preferred time">
                      <select
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="input"
                      >
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <p className="text-xs text-muted-foreground -mt-2">
                    Times shown are requests — we'll confirm the exact slot within the day.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {TIME_SLOTS.slice(0, 4).map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setForm({ ...form, time: t })}
                          className={`text-sm px-4 py-2 rounded-full border transition-all ${
                            form.time === t
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                  </div>

                  <Field label="Anything else? (optional)">
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input min-h-[100px] resize-y"
                      placeholder="Tell us about any concerns or questions."
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all active:scale-[0.99]"
                    style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
                  >
                    {submitting ? "Sending…" : "Request appointment"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to be contacted by Shine Ark Dental about your appointment.
                  </p>
              </form>
            </div>
          </div>

          {/* Info */}
          <aside className="lg:col-span-2 space-y-4">
            <InfoCard icon={MapPin} title="Visit Shine Ark Dental ">
              {NAP.street}<br />{NAP.city}, {NAP.region} {NAP.postalCode}
            </InfoCard>
            <InfoCard icon={Phone} title="Call us">
              <a href={TEL_HREF} className="text-foreground font-semibold hover:underline">{NAP.phoneDisplay}</a>
            </InfoCard>
            <InfoCard icon={Mail} title="Email">
              <a href={MAILTO_HREF} className="text-foreground font-semibold hover:underline break-all">{NAP.email}</a>
            </InfoCard>
            <InfoCard icon={Clock} title="Hours">
              <ul className="space-y-1.5 text-sm">
                {HOURS.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="text-foreground text-right">
                      {formatSessions(h).map((t) => <span key={t} className="block">{t}</span>)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">{HOURS_NOTE}</p>
            </InfoCard>
            <div className="rounded-2xl overflow-hidden border border-border/60" style={{ boxShadow: "var(--shadow-soft)" }}>
              <iframe
                title="Shine Ark Dental location"
                src={NAP.googleMapsEmbed}
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, display: "block" }}
              />
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-20 lg:pb-24" aria-labelledby="find-us-heading">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">How to find us</p>
            <h2 id="find-us-heading" className="font-display mt-3 text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
              Look up — we're on the 3rd floor.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              On Dinnur Main Road in RT Nagar, opposite Nandini Mother Dairy. Muthoot Finance and Galaxy Bicycles are at
              street level; look for the Shine Ark Dental signboards on the 3rd floor.
            </p>
            <a
              href={DIRECTIONS_HREF}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              Get directions
            </a>
          </div>
          <div className="lg:col-span-3 rounded-3xl overflow-hidden border border-border/60" style={{ boxShadow: "var(--shadow-elevated)" }}>
            <video
              src="/videos/how-to-find-us.mp4"
              poster="/videos/how-to-find-us-poster.webp"
              controls
              muted
              playsInline
              preload="none"
              width={854}
              height={480}
              className="w-full h-auto block bg-black"
              aria-label="Video walking from Dinnur Main Road to the Shine Ark Dental building"
            />
          </div>
        </div>
      </section>

      <SiteFooter />

      <style>{`
        .input {
          width: 100%;
          background: var(--background);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: var(--foreground);
          transition: all 0.15s;
        }
        .input::placeholder { color: var(--muted-foreground); opacity: 0.7; }
        .input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 15%, transparent); }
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

function InfoCard({ icon: Icon, title, children }: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card border border-border/60 p-6" style={{ boxShadow: "var(--shadow-soft)" }}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--gradient-hero)" }}>
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-foreground text-sm mb-1.5">{title}</h3>
          <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}