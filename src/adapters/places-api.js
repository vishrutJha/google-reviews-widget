/**
 * Normalizes responses from Google Places API (New) Place Details endpoint:
 * GET https://places.googleapis.com/v1/places/{PLACE_ID}?fields=displayName,rating,userRatingCount,reviews,googleMapsUri
 */
export function normalizePlacesApiResponse(data) {
  const reviews = (data.reviews || []).map((r, idx) => ({
    id: r.name || `place-review-${idx}`,
    author: r.authorAttribution?.displayName || 'Google User',
    avatarUrl: r.authorAttribution?.photoUri || '',
    rating: r.rating || 5,
    text: (r.text?.text || r.originalText?.text || '').trim(),
    date: r.relativePublishTimeDescription || '',
    reviewUrl: r.authorAttribution?.uri || data.googleMapsUri || ''
  }));

  return {
    businessName: data.displayName?.text || '',
    rating: data.rating || null,
    totalReviews: data.userRatingCount || null,
    writeReviewUrl: data.googleMapsUri || '',
    reviews
  };
}

export async function loadPlacesApiReviews(endpointUrl) {
  const res = await fetch(endpointUrl);
  if (!res.ok) {
    throw new Error(`Places proxy error (${res.status})`);
  }
  const data = await res.json();
  return normalizePlacesApiResponse(data);
}
