import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getGoogleReviews } from "@/server/google-reviews.server";

export const Route = createFileRoute("/api/google-reviews")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const data = await getGoogleReviews();
          return Response.json(data, {
            headers: {
              // CDN keeps it for 6 h and serves stale for a day while refreshing.
              "Cache-Control": data.configured
                ? "public, max-age=600, s-maxage=21600, stale-while-revalidate=86400"
                : "public, max-age=300",
            },
          });
        } catch (err) {
          console.error("[google-reviews]", err instanceof Error ? err.message : err);
          return Response.json({ configured: true, reviews: [], error: true }, { status: 502, headers: { "Cache-Control": "public, max-age=60" } });
        }
      },
    },
  },
});
