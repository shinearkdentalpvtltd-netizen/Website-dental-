import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

// ──────────────────────────────────────────────────────────────────────────
// CMS CONFIG
// Paste your Sanity project ID below (sanity.io/manage → Settings → API → Project ID)
// or set VITE_SANITY_PROJECT_ID in your env. Leave blank to disable CMS
// (the site will gracefully fall back to hard-coded content).
// ──────────────────────────────────────────────────────────────────────────
export const SANITY_PROJECT_ID =
  (import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined) || "";
export const SANITY_DATASET =
  (import.meta.env.VITE_SANITY_DATASET as string | undefined) || "production";
export const SANITY_API_VERSION = "2024-01-01";

export const isSanityConfigured = Boolean(SANITY_PROJECT_ID);

export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      apiVersion: SANITY_API_VERSION,
      useCdn: true,
    })
  : null;

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source: unknown): string | null {
  if (!builder || !source) return null;
  try {
    return builder.image(source as Parameters<typeof builder.image>[0]).auto("format").url();
  } catch {
    return null;
  }
}

/**
 * Safe fetch that returns `null` when Sanity is not configured
 * or the request fails. Components can fall back to defaults.
 */
export async function sanityFetch<T = unknown>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(query, params);
  } catch (err) {
    console.warn("[sanity] fetch failed", err);
    return null;
  }
}