import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { SkipLink } from "@/components/SkipLink";
import { Analytics } from "@/components/Analytics";
import { CookieBanner } from "@/components/CookieBanner";
import { MouseGlow } from "@/components/MouseGlow";
import { FloatingBookCTA } from "@/components/FloatingBookCTA";
import { NotFound } from "@/components/NotFound";
import { RouteError } from "@/components/RouteError";
import { SITE, NAP, openingHoursSpecification, absoluteUrl } from "@/lib/site-config";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Dentist in RT Nagar, Bangalore | Shine Ark Dental | Dr. Allan Jebaseeli MDS" },
      { name: "description", content: "Modern dentist in RT Nagar, Bengaluru led by Dr. Allan Jebaseeli MDS — cleanings, root canals, implants, aligners and same-day emergency care." },
      { name: "author", content: "Shine Ark Dental" },
      { name: "keywords", content: "dentist RT Nagar, dental clinic RT Nagar Bengaluru, Dr Allan Jebaseeli MDS, root canal Bengaluru, dental implants RT Nagar, emergency dentist Bengaluru" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "theme-color", content: "#FDAA3E" },
      { name: "geo.region", content: "IN-KA" },
      { name: "geo.placename", content: "Bengaluru" },
      { property: "og:title", content: "Dentist in RT Nagar, Bangalore | Shine Ark Dental | Dr. Allan Jebaseeli MDS" },
      { property: "og:description", content: "Modern dentist in RT Nagar, Bengaluru led by Dr. Allan Jebaseeli MDS — cleanings, root canals, implants, aligners and same-day emergency care." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Shine Ark Dental" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: absoluteUrl(SITE.ogImage) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${SITE.name} — ${SITE.tagline}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: absoluteUrl(SITE.ogImage) },
      { name: "twitter:title", content: "Dentist in RT Nagar, Bangalore | Shine Ark Dental | Dr. Allan Jebaseeli MDS" },
      { name: "twitter:description", content: "Modern dentistry in RT Nagar, Bangalore by Dr. Allan Jebaseeli MDS — implants, root canals, aligners, smile designing & emergency care." },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        children: `
          (function() {
            var theme = localStorage.getItem('continuum_theme') || 'light';
            if (theme === 'system') {
              theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }
            if (theme === 'dark') document.documentElement.classList.add('dark');
          })();
        `,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Dentist", "LocalBusiness"],
              "@id": "#shine-ark-dental",
              name: SITE.name,
              alternateName: "Shine Ark Dental Bengaluru",
              description: SITE.description,
              image: SITE.logoPath,
              logo: SITE.logoPath,
              telephone: NAP.phone,
              email: NAP.email,
              url: SITE.url || "/",
              priceRange: "₹₹",
              currenciesAccepted: "INR",
              paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Net Banking, EMI",
              founder: {
                "@type": "Person",
                "@id": "#dr-allan",
                name: "Dr. Allan Jebaseeli MDS",
                jobTitle: "Chief Dentist",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: NAP.street,
                addressLocality: NAP.city,
                addressRegion: NAP.region,
                postalCode: NAP.postalCode,
                addressCountry: NAP.country,
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: NAP.geo.lat,
                longitude: NAP.geo.lng,
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                telephone: NAP.phone,
                email: NAP.email,
                areaServed: "IN",
              },
              openingHoursSpecification: openingHoursSpecification(),
              areaServed: [
                { "@type": "City", name: "Bengaluru" },
                { "@type": "AdministrativeArea", name: "Karnataka" },
              ],
              medicalSpecialty: ["CosmeticDentistry","Orthodontic","Pediatric","Endodontic"],
              // aggregateRating intentionally omitted. A rating a business
              // publishes about itself is self-serving markup: it is ineligible
              // for Google's star snippet, and the 4.9/320 previously declared
              // here was not backed by any collected review data. Reinstate only
              // from genuine reviews the practice actually holds.
              knowsAbout: [
                "Invisalign", "Dental Implants", "Porcelain Veneers",
                "Teeth Whitening", "Emergency Dentistry", "Root Canal Treatment",
                "Pediatric Dentistry", "Sedation Dentistry",
              ],
            },
            {
              "@type": "Person",
              "@id": "#dr-allan-profile",
              name: "Dr. Allan Jebaseeli MDS",
              jobTitle: "Dentist",
              worksFor: { "@id": "#shine-ark-dental" },
              description: "Senior dental clinician focused on preventive, restorative, cosmetic and implant dentistry.",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          url: "/",
          potentialAction: {
            "@type": "SearchAction",
            target: "/blog?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RouteError,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="pb-[env(safe-area-inset-bottom)]" suppressHydrationWarning>
        <SkipLink />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: false } },
      }),
  );
  return (
    <QueryClientProvider client={queryClient}>
      <MouseGlow />
      <div className="animate-page-enter">
        <main id="main">
          <Outlet />
        </main>
      </div>
      <FloatingBookCTA />
      <StickyMobileCTA />
      <Toaster position="top-center" />
      <Analytics />
      <CookieBanner />
    </QueryClientProvider>
  );
}
