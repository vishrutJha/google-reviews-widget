/**
 * Normalizes static JSON or Google Business Profile export items into a standard schema.
 */
const STAR_MAP = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5
};

export function normalizeReview(raw) {
  const numericRating =
    typeof raw.rating === 'number'
      ? raw.rating
      : STAR_MAP[raw.star_rating] || Number(raw.star_rating) || 5;

  return {
    id: raw.id || raw.review_id || Math.random().toString(36).slice(2),
    author: raw.author || raw.reviewer_name || 'Google Reviewer',
    avatarUrl: raw.avatarUrl || raw.profile_photo_url || '',
    rating: Math.min(5, Math.max(1, numericRating)),
    text: (raw.text ?? raw.review_comment ?? '').trim(),
    date: raw.date || formatDate(raw.create_time),
    reviewUrl: raw.reviewUrl || raw.review_reply_url || raw.googleMapsUri || ''
  };
}

function formatDate(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return isoString;
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export async function loadJsonReviews(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch reviews JSON (${res.status})`);
  }
  const payload = await res.json();
  const list = Array.isArray(payload) ? payload : payload.reviews || [];
  return {
    businessName: payload.businessName || '',
    rating: payload.rating || null,
    totalReviews: payload.totalReviews || null,
    reviews: list.map(normalizeReview)
  };
}
