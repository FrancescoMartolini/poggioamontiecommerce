// Google reviews. The link always works; rating, count and quotes appear only when
// GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set (Places API New, read on the server, cached 6 h).
export const reviewsUrl = () => process.env.GOOGLE_REVIEWS_URL || 'https://share.google/jtMIMnrulHOI1nN8T';

export async function getGoogleReviews() {
  const key = process.env.GOOGLE_PLACES_API_KEY, id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return null;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' },
      next: { revalidate: 21600 },
    });
    if (!res.ok) return null;
    const d = await res.json();
    if (!d.userRatingCount) return null;
    return {
      rating: d.rating, count: d.userRatingCount,
      items: (d.reviews || []).slice(0, 3).map((r) => ({ author: r.authorAttribution?.displayName || '', rating: r.rating, when: r.relativePublishTimeDescription || '', text: r.text?.text || r.originalText?.text || '' })).filter((r) => r.text),
    };
  } catch { return null; }
}
