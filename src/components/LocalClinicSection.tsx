import { MapPin, Phone, Clock, Navigation, MessageCircle, Star, Instagram } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionHeader } from "@/components/SectionHeader";
import {
  NAP,
  HOURS,
  formatSessions,
  HOURS_NOTE,
  SERVICE_AREAS,
  LANDMARKS,
  DIRECTIONS_HREF,
  TEL_HREF,
  WHATSAPP_HREF,
  SOCIAL,
} from "@/lib/site-config";

/**
 * Local-relevance block: name, address, phone, hours, map and the
 * neighbourhoods served, as crawlable text. It gives Google a clear signal for
 * "dentist in RT Nagar" / "dental clinic near me" searches and matches the
 * Dentist JSON-LD in the root layout.
 *
 * `service` adapts the heading on treatment pages, e.g. "root canal treatment".
 */
/** Areas with their own landing page. */
const AREA_PAGES: Partial<Record<string, "/dentist-hebbal" | "/dentist-dinnur" | "/dentist-ganganagar" | "/dentist-sanjaynagar">> = {
  Hebbal: "/dentist-hebbal",
  Dinnur: "/dentist-dinnur",
  Ganganagar: "/dentist-ganganagar",
  Sanjaynagar: "/dentist-sanjaynagar",
};

export function LocalClinicSection({ service }: { service?: string }) {
  const heading = service
    ? `Looking for ${service} in RT Nagar?`
    : "Your neighbourhood dental clinic in RT Nagar";
  const areas = SERVICE_AREAS.filter((a) => a !== "RT Nagar");
  return (
    <section className="py-20 lg:py-24 bg-secondary/30 border-y border-border/60">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          eyebrow="Find us"
          title={heading}
          description={
            service
              ? `Shine Ark Dental is on Dinnur Main Road, RT Nagar, Bangalore ${NAP.postalCode}. Patients come to us for ${service} from ${areas
                  .slice(0, 7)
                  .join(", ")} and across North Bengaluru.`
              : `Shine Ark Dental is on Dinnur Main Road, RT Nagar, Bengaluru ${NAP.postalCode} — easy to reach from ${areas
                  .slice(0, 7)
                  .join(", ")} and nearby areas of North Bengaluru.`
          }
        />

        <div className="mt-12 grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="rounded-3xl bg-card border border-border/60 p-7 lg:p-8 space-y-6">
            <div className="flex gap-4">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-semibold text-foreground">Shine Ark Dental, RT Nagar</h3>
                <address className="not-italic mt-1 text-sm text-muted-foreground leading-relaxed">
                  {NAP.street}, {NAP.city}, {NAP.region} {NAP.postalCode}
                </address>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  {LANDMARKS.map((l) => (
                    <li key={l}>• {l}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-display font-semibold text-foreground">Clinic hours</h3>
                <dl className="mt-2 grid grid-cols-2 gap-y-1 text-sm">
                  {HOURS.map((h) => (
                    <div key={h.day} className="contents">
                      <dt className="text-muted-foreground">{h.day}</dt>
                      <dd className="text-foreground">
                        {formatSessions(h).map((t) => <span key={t} className="block">{t}</span>)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-xs text-muted-foreground">{HOURS_NOTE}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground"
                style={{ background: "var(--gradient-primary)" }}
              >
                <Phone className="w-4 h-4" /> Call {NAP.phoneDisplay}
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-border bg-background hover:bg-secondary/40"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href={DIRECTIONS_HREF}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-border bg-background hover:bg-secondary/40"
              >
                <Navigation className="w-4 h-4" /> Get directions
              </a>
              {SOCIAL.googleReviews && (
                <a
                  href={SOCIAL.googleReviews}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-border bg-background hover:bg-secondary/40"
                >
                  <Star className="w-4 h-4" /> Google reviews
                </a>
              )}
              {SOCIAL.instagram && (
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-border bg-background hover:bg-secondary/40"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              )}
            </div>

            <div>
              <h3 className="font-display font-semibold text-foreground text-sm uppercase tracking-widest">
                Patients visit us from
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SERVICE_AREAS.map((a) => {
                  const page = AREA_PAGES[a];
                  return (
                    <li key={a} className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
                      {page ? (
                        <Link to={page} className="text-primary hover:underline">
                          Dentist near {a}
                        </Link>
                      ) : (
                        a
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-border/60 min-h-[360px] bg-card">
            <iframe
              title="Map showing Shine Ark Dental on Dinnur Main Road, RT Nagar, Bengaluru"
              src={NAP.googleMapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[360px] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
