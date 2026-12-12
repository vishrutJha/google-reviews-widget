/**
 * Optional Cloudflare Worker proxy for Google Places API (New).
 * Keeps GOOGLE_PLACES_API_KEY secret on the edge and enforces origin allowlisting.
 *
 * Environment variables required:
 * - GOOGLE_PLACES_API_KEY: Your Google Cloud API key with Places API (New) enabled
 * - ALLOWED_ORIGIN: e.g. "https://yourclinicwebsite.com" (or "*" for testing)
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const placeId = url.searchParams.get('placeId');
    const allowedOrigin = env.ALLOWED_ORIGIN || '*';

    const corsHeaders = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    if (!placeId) {
      return new Response(JSON.stringify({ error: 'Missing placeId query parameter' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const googleUrl = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=displayName,rating,userRatingCount,reviews,googleMapsUri`;

    const googleRes = await fetch(googleUrl, {
      headers: {
        'X-Goog-Api-Key': env.GOOGLE_PLACES_API_KEY
      }
    });

    const body = await googleRes.text();
    return new Response(body, {
      status: googleRes.status,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    });
  }
};
