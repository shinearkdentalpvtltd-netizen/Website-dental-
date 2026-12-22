import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { ArrowRight, BookOpen, Clock, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeader } from "@/components/SectionHeader";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { absoluteUrl } from "@/lib/site-config";
import { BUSINESS_ID } from "@/lib/business-jsonld";

/**
 * `category` travels as a slug ("cost-insurance"), never the display label.
 * A label like "Cost & Insurance" is serialised with a bare `&`, which splits
 * the query string — the link then loads with no category at all.
 */
type BlogSearch = { q?: string; category?: string };

const categorySlug = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Slug -> display label, for every category present in the posts. */
const CATEGORY_BY_SLUG = new Map(
  BLOG_POSTS.map((p) => [categorySlug(p.category), p.category as string]),
);

export const Route = createFileRoute("/blog/")({
  validateSearch: (search: Record<string, unknown>): BlogSearch => {
    const raw = search["category"];
    const slug = typeof raw === "string" ? categorySlug(raw) : "";
    return {
      q: typeof search["q"] === "string" && search["q"].trim() ? search["q"] : undefined,
      // Unknown slugs fall back to "all" rather than rendering an empty page.
      category: CATEGORY_BY_SLUG.has(slug) ? slug : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Dental Blog | Shine Ark Dental RT Nagar, Bengaluru" },
      { name: "description", content: "Read practical dental advice from Shine Ark Dental in RT Nagar, Bengaluru on Invisalign, implants, whitening, gum health, and smile care." },
      { name: "keywords", content: "dental blog Bengaluru, oral health advice RT Nagar, Invisalign guide, implant education Bangalore" },
      { property: "og:title", content: "Dental Blog | Shine Ark Dental RT Nagar, Bengaluru" },
      { property: "og:description", content: "Read practical dental advice from Shine Ark Dental in RT Nagar, Bengaluru on Invisalign, implants, whitening, gum health, and smile care." },
      { property: "og:url", content: absoluteUrl("/blog") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/blog") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Shine Ark Dental Blog",
          url: absoluteUrl("/blog"),
          publisher: { "@id": BUSINESS_ID },
          blogPost: BLOG_POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            description: p.excerpt,
            datePublished: p.publishedISO,
            dateModified: p.updatedISO ?? p.publishedISO,
            author: { "@type": "Person", name: p.author },
            url: absoluteUrl(`/blog/${p.slug}`),
          })),
        }),
      },
    ],
  }),
  component: BlogIndex,
});

/** Derived from the posts so the filter bar can never drift from the content. */
const CATEGORIES = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

function matches(post: (typeof BLOG_POSTS)[number], query: string) {
  const haystack = [post.title, post.excerpt, post.category, ...post.keywords]
    .join(" ")
    .toLowerCase();
  // Every term must appear somewhere, so extra words narrow rather than widen.
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function BlogIndex() {
  const navigate = useNavigate({ from: "/blog/" });
  const { q, category } = Route.useSearch();
  const query = q ?? "";
  const activeCategory = (category && CATEGORY_BY_SLUG.get(category)) || "All";

  const setSearch = (next: BlogSearch) => {
    navigate({
      search: (prev: BlogSearch) => ({ ...prev, ...next }),
      replace: true,
      resetScroll: false,
    });
  };

  const results = useMemo(() => {
    const trimmed = query.trim();
    return BLOG_POSTS.filter(
      (p) =>
        (activeCategory === "All" || p.category === activeCategory) &&
        (!trimmed || matches(p, trimmed)),
    );
  }, [query, activeCategory]);

  const isFiltering = Boolean(query.trim()) || activeCategory !== "All";
  const [featured, ...rest] = results;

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

      {/* Search + category filter */}
      <section className="pt-12 lg:pt-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setSearch({ q: e.target.value || undefined })}
              placeholder="Search articles — implants, whitening, cost…"
              // blog-search-input hides the native WebKit clear button, which
              // would otherwise sit next to our own clear control.
              className="blog-search-input w-full rounded-2xl border border-border/60 bg-card py-3.5 pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition"
            />
            {query && (
              <button
                type="button"
                onClick={() => setSearch({ q: undefined })}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const active = c === activeCategory;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSearch({ category: c === "All" ? undefined : categorySlug(c) })}
                  className={`text-sm px-4 py-2 rounded-full border transition-all ${
                    active
                      ? "border-primary bg-primary text-primary-foreground font-medium"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {isFiltering && (
            <p className="mt-5 text-sm text-muted-foreground" role="status" aria-live="polite">
              {results.length === 0
                ? "No articles matched."
                : `${results.length} article${results.length === 1 ? "" : "s"}`}
              {query.trim() && <> for “<span className="text-foreground">{query.trim()}</span>”</>}
              {activeCategory !== "All" && <> in {activeCategory}</>}
            </p>
          )}
        </div>
      </section>

      {/* Featured — only when browsing the unfiltered journal */}
      {!isFiltering && featured && (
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
      )}

      {/* Posts grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-5">
          {isFiltering ? (
            <SectionHeader eyebrow="Results" title="Matching" accent="articles." />
          ) : (
            <SectionHeader eyebrow="All articles" title="Latest" accent="from our journal." />
          )}

          {results.length === 0 && (
            <div className="mt-12 rounded-3xl border border-border/60 bg-card p-10 text-center">
              <p className="font-display text-xl font-semibold text-foreground">
                Nothing matched that search.
              </p>
              <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Try a broader term, or clear the filters to browse everything we've written.
              </p>
              <button
                type="button"
                onClick={() => setSearch({ q: undefined, category: undefined })}
                className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground active:scale-[0.98]"
                style={{ background: "var(--gradient-primary)" }}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(isFiltering ? results : rest).map((p) => (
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

      <style>{`
        .blog-search-input::-webkit-search-cancel-button,
        .blog-search-input::-webkit-search-decoration { -webkit-appearance: none; appearance: none; }
      `}</style>
    </div>
  );
}