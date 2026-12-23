import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { SITE } from "@/lib/site-config";

// Absolute <loc> values are required by the sitemap protocol; SITE.url
// comes from SITE_URL / VITE_SITE_URL at build time.
const BASE_URL = SITE.url;

/** Bump when page content changes materially; crawlers use it to schedule recrawls. */
const SITE_LASTMOD = "2026-12-23";

const PAGES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/root-canal", changefreq: "monthly", priority: "0.9" },
  { path: "/braces", changefreq: "monthly", priority: "0.9" },
  { path: "/kids-dentist", changefreq: "monthly", priority: "0.9" },
  { path: "/tooth-extraction", changefreq: "monthly", priority: "0.9" },
  { path: "/dental-crowns", changefreq: "monthly", priority: "0.9" },
  { path: "/invisalign-bangalore", changefreq: "monthly", priority: "0.9" },
  { path: "/dental-implants-bangalore", changefreq: "monthly", priority: "0.9" },
  { path: "/all-on-4-implants", changefreq: "monthly", priority: "0.9" },
  { path: "/clear-aligners", changefreq: "monthly", priority: "0.9" },
  { path: "/veneers", changefreq: "monthly", priority: "0.9" },
  { path: "/teeth-whitening", changefreq: "monthly", priority: "0.9" },
  { path: "/cleanings", changefreq: "monthly", priority: "0.9" },
  { path: "/emergency-dentist", changefreq: "monthly", priority: "0.9" },
  { path: "/gum-treatment", changefreq: "monthly", priority: "0.9" },
  { path: "/dental-fillings", changefreq: "monthly", priority: "0.9" },
  { path: "/dentures", changefreq: "monthly", priority: "0.9" },
  { path: "/full-mouth-rehabilitation", changefreq: "monthly", priority: "0.9" },
  { path: "/smile-makeover", changefreq: "monthly", priority: "0.9" },
  { path: "/pricing", changefreq: "monthly", priority: "0.8" },
  { path: "/reviews", changefreq: "weekly", priority: "0.7" },
  { path: "/insurance", changefreq: "monthly", priority: "0.7" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/dentist-hebbal", changefreq: "monthly", priority: "0.7" },
  { path: "/dentist-dinnur", changefreq: "monthly", priority: "0.7" },
  { path: "/dentist-ganganagar", changefreq: "monthly", priority: "0.7" },
  { path: "/dentist-sanjaynagar", changefreq: "monthly", priority: "0.7" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  { path: "/data-protection", changefreq: "yearly", priority: "0.3" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const all = [
          ...PAGES,
          ...BLOG_POSTS.map((p) => ({
            path: `/blog/${p.slug}`,
            changefreq: "monthly",
            priority: "0.6",
            lastmod: (p.updatedISO ?? p.publishedISO).slice(0, 10),
          })),
        ];
        const urls = all.map(
          (e: { path: string; changefreq: string; priority: string; lastmod?: string }) =>
            `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <lastmod>${e.lastmod ?? SITE_LASTMOD}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
        );
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});