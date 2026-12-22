/**
 * Server-only: live Google reviews via the Places API (New).
 *
 * Needs GOOGLE_PLACES_API_KEY (a Google Cloud key with "Places API (New)"
 * enabled). GOOGLE_PLACE_ID is optional: without it the place is looked up
 * once by name and address. Google returns the rating, the total review count
 * and up to five reviews; results are cached in memory for six hours, and the
 * API route adds CDN caching on top, so the API is called rarely.
 */

import type { GoogleReviewsData } from "@/lib/google-reviews-types";

export type { GoogleReview, GoogleReviewsData } from "@/lib/google-reviews-types";

const API = "https://places.googleapis.com/v1";
const SEARCH_QUERY = "Shine Ark Dental, Dinnur Main Road, RT Nagar, Bengaluru 560032";
const TTL_MS = 6 * 60 * 60 * 1000;

let cache: { at: number; data: GoogleReviewsData } | null = null;
let resolvedPlaceId: string | null = null;

async function findPlaceId(key: string): Promise<string | null> {
  const res = await fetch(`${API}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id,places.displayName",
    },
    body: JSON.stringify({ textQuery: SEARCH_QUERY, maxResultCount: 1 }),
  });
  if (!res.ok) throw new Error(`Places searchText ${res.status}`);
  const json = (await res.json()) as { places?: { id: string }[] };
  return json.places?.[0]?.id ?? null;
}

type PlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    publishTime?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
};

export async function getGoogleReviews(): Promise<GoogleReviewsData> {
  const key = process.env["GOOGLE_PLACES_API_KEY"];
  if (!key) return { configured: false };
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data;

  const placeId = process.env["GOOGLE_PLACE_ID"] || resolvedPlaceId || (resolvedPlaceId = await findPlaceId(key));
  if (!placeId) throw new Error("Place not found");

  const res = await fetch(`${API}/places/${encodeURIComponent(placeId)}?languageCode=en`, {
    headers: {
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
    },
  });
  if (!res.ok) throw new Error(`Places details ${res.status}`);
  const p = (await res.json()) as PlaceResponse;

  const data: GoogleReviewsData = {
    configured: true,
    rating: p.rating,
    total: p.userRatingCount,
    mapsUrl: p.googleMapsUri,
    placeId,
    reviews: (p.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? "Google user",
        authorUrl: r.authorAttribution?.uri,
        authorPhoto: r.authorAttribution?.photoUri,
        rating: r.rating ?? 5,
        text: (r.originalText?.text || r.text?.text || "").trim(),
        relativeTime: r.relativePublishTimeDescription ?? "",
        publishTime: r.publishTime,
      }))
      .filter((r) => r.text.length > 0),
  };
  cache = { at: Date.now(), data };
  return data;
}
