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
import { SITE, absoluteUrl } from "@/lib/site-config";
import { siteJsonLd } from "@/lib/business-jsonld";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Dentist in RT Nagar, Bangalore | Shine Ark Dental" },
      { name: "description", content: "Dental clinic in RT Nagar, Bengaluru led by Dr. Allan Jebaseeli MDS — root canal, implants, braces, aligners, kids dentistry and same-day emergency care." },
      { name: "author", content: "Shine Ark Dental" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "theme-color", content: "#FDAA3E" },
      { name: "geo.region", content: "IN-KA" },
      { name: "geo.placename", content: "RT Nagar, Bengaluru" },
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
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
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
        children: JSON.stringify(siteJsonLd()),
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
