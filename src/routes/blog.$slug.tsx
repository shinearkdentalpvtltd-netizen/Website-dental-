import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock, Phone, User } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FAQ } from "@/components/FAQ";
import { NotFound } from "@/components/NotFound";
import { getPostBySlug, getRelatedPosts, type BlogSection } from "@/lib/blog-posts";
import { NAP, TEL_HREF, absoluteUrl } from "@/lib/site-config";
import { BUSINESS_ID } from "@/lib/business-jsonld";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Article not found" }] };
    const url = absoluteUrl(`/blog/${post.slug}`);
    return {
      meta: [
        { title: `${post.title} — Shine Ark Dental` },
        { name: "description", content: post.excerpt },
        { name: "keywords", content: post.keywords.join(", ") },
        { name: "author", content: post.author },
        { property: "article:published_time", content: post.publishedISO },
        ...(post.updatedISO ? [{ property: "article:modified_time", content: post.updatedISO }] : []),
        { property: "og:type", content: "article" },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.excerpt,
              datePublished: post.publishedISO,
              dateModified: post.updatedISO ?? post.publishedISO,
              author: { "@type": "Person", name: post.author, jobTitle: post.authorCredentials },
              publisher: { "@type": "Organization", "@id": BUSINESS_ID, name: "Shine Ark Dental", logo: absoluteUrl("/logo.png") },
              image: absoluteUrl("/og-image.jpg"),
              mainEntityOfPage: { "@type": "WebPage", "@id": url },
              keywords: post.keywords.join(", "),
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]),
        },
      ],
    };
  },
  notFoundComponent: () => <NotFound />,
  errorComponent: () => <NotFound />,
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const related = getRelatedPosts(post.slug);
  const published = new Date(post.publishedISO).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <article>
        <section className="relative overflow-hidden mesh-bg animate-gradient-shift">
          <div className="absolute inset-0 dot-grid-bg opacity-[0.3] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <div className="relative max-w-3xl mx-auto px-5 py-16 lg:py-20">
            <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-foreground">Home</Link> <span className="px-1">/</span>
              <Link to="/blog" className="hover:text-foreground">Blog</Link> <span className="px-1">/</span>
              <span className="text-foreground">{post.category}</span>
            </nav>
            <span className="badge-pill">{post.category}</span>
            <h1 className="font-display mt-5 text-4xl lg:text-5xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.08" }}>
              {post.title}
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{post.author}, {post.authorCredentials}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{published}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.readMinutes} min read</span>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-3xl mx-auto px-5">
            <div className="space-y-5">
              {post.sections.map((s, i) => (
                <SectionRender key={i} section={s} />
              ))}
            </div>

            {post.treatment && (
              <Link
                to={post.treatment.to}
                className="mt-12 flex items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-card p-6 hover:border-primary/60 transition"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">Related treatment</p>
                  <p className="mt-1 font-display text-lg font-semibold text-foreground">{post.treatment.label}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
              </Link>
            )}

            <div className="mt-14 rounded-3xl p-8 lg:p-10" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elevated)" }}>
              <h3 className="font-display text-2xl font-bold text-primary-foreground" style={{ lineHeight: "1.15" }}>
                Have a question about your own teeth?
              </h3>
              <p className="mt-3 text-primary-foreground/85">
                Book a consultation at our RT Nagar clinic. We explain every option and its cost up front — no pressure, no upselling.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-card text-primary hover:bg-card/90 transition">
                  Book a consult <ArrowRight className="w-4 h-4" />
                </Link>
                <a href={TEL_HREF} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold border border-white/30 text-primary-foreground hover:bg-white/10 transition">
                  <Phone className="w-4 h-4" /> {NAP.phoneDisplay}
                </a>
              </div>
            </div>

            {post.faqs.length > 0 && (
              <div className="mt-16">
                <h2 className="font-display text-3xl font-bold text-foreground tracking-tight">Frequently asked questions</h2>
                <div className="mt-6">
                  <FAQ items={post.faqs.map((f) => ({ q: f.q, a: f.a }))} />
                </div>
              </div>
            )}

            <div className="mt-16 rounded-3xl border border-border/60 bg-card p-6 flex items-center gap-5">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-primary-foreground font-display font-bold text-lg" style={{ background: "var(--gradient-primary)" }}>
                {post.author.split(" ").slice(-1)[0][0]}
              </div>
              <div>
                <p className="font-display font-semibold text-foreground">{post.author}</p>
                <p className="text-sm text-muted-foreground">{post.authorCredentials}</p>
              </div>
            </div>

            <div className="mt-12">
              <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" /> Back to all articles
              </Link>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="py-16 lg:py-20 bg-secondary/30 border-t border-border/60">
            <div className="max-w-5xl mx-auto px-5">
              <h2 className="font-display text-3xl font-bold text-foreground tracking-tight">Keep reading</h2>
              <div className="mt-8 grid md:grid-cols-2 gap-6">
                {related.map((p) => (
                  <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group rounded-3xl border border-border/60 bg-card overflow-hidden ring-frame flex">
                    <div className="w-32 flex-shrink-0 flex items-center justify-center text-5xl" style={{ background: "var(--gradient-primary)" }}>
                      <span>{p.heroEmoji}</span>
                    </div>
                    <div className="p-5 flex flex-col">
                      <span className="text-xs text-muted-foreground">{p.category}</span>
                      <h3 className="font-display text-lg font-semibold text-foreground mt-1 leading-snug">{p.title}</h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                        Read <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <SiteFooter />
    </div>
  );
}

function SectionRender({ section }: { section: BlogSection }) {
  switch (section.type) {
    case "h2":
      return <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground tracking-tight mt-10" style={{ lineHeight: "1.2" }}>{section.text}</h2>;
    case "h3":
      return <h3 className="font-display text-xl font-semibold text-foreground mt-8">{section.text}</h3>;
    case "p":
      return <p className="text-foreground/85 leading-relaxed text-[17px]">{section.text}</p>;
    case "ul":
      return (
        <ul className="space-y-2.5 list-disc pl-5 marker:text-primary">
          {section.items.map((it, i) => (
            <li key={i} className="text-foreground/85 leading-relaxed text-[17px]">{it}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-4 border-primary pl-5 italic text-foreground/80">
          {section.text}
          {section.cite ? <footer className="mt-2 text-xs text-muted-foreground not-italic">— {section.cite}</footer> : null}
        </blockquote>
      );
  }
}
