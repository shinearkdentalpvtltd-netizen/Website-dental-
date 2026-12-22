import { Link, useRouter } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function RouteError({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="max-w-2xl mx-auto px-5 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
          Something went wrong
        </p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
          We hit a small bump.
        </h1>
        <p className="mt-4 text-muted-foreground">
          Try again in a moment. If the problem keeps happening, please call us
          and we'll help directly.
        </p>
        {error instanceof Error && error.message && (
          <p className="mt-3 text-xs text-muted-foreground/70 font-mono">
            {error.message}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => {
              reset();
              router.invalidate();
            }}
            className="rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}
          >
            Try again
          </button>
          <Link to="/" className="rounded-xl px-5 py-3 text-sm font-semibold border border-border hover:bg-secondary">
            Back to home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}