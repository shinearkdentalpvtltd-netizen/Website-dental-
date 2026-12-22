/** Shapes returned by /api/google-reviews (shared by server and client). */
export type GoogleReview = {
  author: string;
  authorUrl?: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime?: string;
};

export type GoogleReviewsData =
  | { configured: false }
  | {
      configured: true;
      rating?: number;
      total?: number;
      mapsUrl?: string;
      placeId?: string;
      reviews: GoogleReview[];
    };
