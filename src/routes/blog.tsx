import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Dental Blog | Shine Ark Dental RT Nagar, Bengaluru" },
      { name: "description", content: "Read practical dental advice from Shine Ark Dental in RT Nagar, Bengaluru on Invisalign, implants, whitening, gum health, and smile care." },
      { name: "keywords", content: "dental blog Bengaluru, oral health advice RT Nagar, Invisalign guide, implant education Bangalore" },
      { property: "og:title", content: "Dental Blog | Shine Ark Dental RT Nagar, Bengaluru" },
      { property: "og:description", content: "Read practical dental advice from Shine Ark Dental in RT Nagar, Bengaluru on Invisalign, implants, whitening, gum health, and smile care." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Shine Ark Dental Blog",
          url: "/blog",
          blogPost: BLOG_POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            description: p.excerpt,
            datePublished: p.publishedISO,
            dateModified: p.updatedISO ?? p.publishedISO,
            author: { "@type": "Person", name: p.author },
            url: `/blog/${p.slug}`,
          })),
        }),
      },
    ],
  }),
  component: BlogIndex,
});

const CATEGORIES = ["All", "Treatments", "Prevention", "Cost & Insurance", "Emergencies"] as const;

function BlogIndex() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden mesh-bg animate-gradient-shift">
        <div className="absolute inset-0 dot-grid-bg opacity-[0.3] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="relative max-w-5xl mx-auto px-5 py-20 lg:py-24 text-center">
          <span className="badge-pill"><BookOpen className="w-3 h-3" /> Dental health journal</span>
          <h1 className="font-display mt-5 text-5xl lg:text-6xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.05" }}>
            Honest answers, <span className="italic font-normal text-gradient">written by dentists.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            No fluff, no upselling — just the practical guidance we'd give a friend asking about their teeth.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-5">
          <Link
            to="/blog/$slug"
            params={{ slug: featured.slug }}
            className="group block rounded-3xl border border-border/60 bg-card overflow-hidden ring-frame"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative aspect-[4/3] lg:aspect-auto flex items-center justify-center text-7xl lg:text-9xl" style={{ background: "var(--gradient-primary)" }}>
                <span className="drop-shadow-lg">{featured.heroEmoji}</span>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                  <span className="badge-pill">Featured</span>
                  <span>{featured.category}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{featured.readMinutes} min read</span>
                </div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground tracking-tight" style={{ lineHeight: "1.1" }}>
                  {featured.title}
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Read article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories filter (visual only — static) */}
      <section className="pb-6">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <span key={c} className="badge-pill bg-secondary/50">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-5">
          <SectionHeader eyebrow="All articles" title="Latest" accent="from our journal." />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group rounded-3xl border border-border/60 bg-card overflow-hidden ring-frame flex flex-col"
              >
                <div className="aspect-[16/10] flex items-center justify-center text-6xl" style={{ background: "var(--gradient-primary)" }}>
                  <span className="drop-shadow-lg">{p.heroEmoji}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span>{p.category}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{p.readMinutes} min</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground leading-snug">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}