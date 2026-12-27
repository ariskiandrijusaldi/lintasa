export interface PlaceRating {
  rating: number;
  ulasan: number;
  mapsUri: string | null;
}

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
};

export async function getPlaceRatings(placeIds: string[]): Promise<Map<string, PlaceRating>> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const output = new Map<string, PlaceRating>();
  if (!key || placeIds.length === 0) return output;

  await Promise.all(placeIds.map(async (placeId) => {
    try {
      const response = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
        {
          headers: {
            "X-Goog-Api-Key": key,
            "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri",
          },
          signal: AbortSignal.timeout(3_000),
          cache: "no-store",
        },
      );
      if (!response.ok) return;
      const data = (await response.json()) as PlacesResponse;
      if (typeof data.rating !== "number" || !Number.isFinite(data.rating)) return;
      output.set(placeId, {
        rating: Math.min(5, Math.max(0, data.rating)),
        ulasan: Math.max(0, Math.floor(data.userRatingCount ?? 0)),
        mapsUri: data.googleMapsUri ?? null,
      });
    } catch {
      // Layanan rekomendasi tetap memakai rating lokal ketika Places gagal.
    }
  }));

  return output;
}
