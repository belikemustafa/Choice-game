// Hardened Cloudflare Pages Function — Read-Only TMDB v3 Proxy for Choice-game (PickOff)
// Keeps TMDB_API_KEY server-side via Cloudflare Pages Environment Variables.

const TMDB_API_ORIGIN = 'https://api.themoviedb.org/3';

const ALLOWED_PATH_PATTERNS = [
  /^search\/(?:movie|tv|person)$/,
  /^(?:movie|tv|person)\/\d{1,10}$/,
];

const ALLOWED_QUERY_KEYS = new Set([
  'query',
  'year',
  'first_air_date_year',
  'include_adult',
  'language',
  'page',
]);

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Resource-Policy': 'same-origin',
      'Vary': 'Sec-Fetch-Site',
      ...extraHeaders,
    },
  });
}

export async function onRequest(context) {
  const { request, env, params } = context;

  if (request.method !== 'GET') {
    return jsonResponse({ error: 'Method not allowed' }, 405, { Allow: 'GET' });
  }

  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') {
    return jsonResponse({ error: 'Forbidden' }, 403);
  }

  const apiKey = (env && env.TMDB_API_KEY ? String(env.TMDB_API_KEY) : '').trim();
  if (!apiKey) {
    return jsonResponse(
      {
        error: 'TMDB_API_KEY_NOT_CONFIGURED',
        message: 'Server TMDB_API_KEY environment variable is not configured.',
      },
      503,
      { 'Cache-Control': 'no-store' }
    );
  }

  const segments = Array.isArray(params.path) ? params.path : params.path ? [params.path] : [];
  const tmdbPath = segments.join('/');
  if (!tmdbPath || !ALLOWED_PATH_PATTERNS.some((re) => re.test(tmdbPath))) {
    return jsonResponse({ error: 'Endpoint not allowed' }, 400);
  }

  const incomingUrl = new URL(request.url);
  const upstreamParams = new URLSearchParams();
  upstreamParams.set('api_key', apiKey);
  upstreamParams.set('include_adult', 'false');

  for (const [key, rawVal] of incomingUrl.searchParams.entries()) {
    if (!ALLOWED_QUERY_KEYS.has(key) || key === 'include_adult') continue;
    const val = String(rawVal || '').slice(0, 140).trim();
    if (!val) continue;
    upstreamParams.set(key, val);
  }

  const upstreamUrl = `${TMDB_API_ORIGIN}/${tmdbPath}?${upstreamParams.toString()}`;
  const cacheTtl = tmdbPath.startsWith('search/') ? 3600 : 86400;

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      headers: { Accept: 'application/json' },
      cf: { cacheTtl, cacheEverything: true },
    });
    const bodyText = await upstreamRes.text();
    return new Response(bodyText, {
      status: upstreamRes.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': upstreamRes.ok ? `public, max-age=${cacheTtl}` : 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Cross-Origin-Resource-Policy': 'same-origin',
        'Vary': 'Sec-Fetch-Site',
      },
    });
  } catch (_err) {
    return jsonResponse({ error: 'Upstream TMDB request failed' }, 502, { 'Cache-Control': 'no-store' });
  }
}
