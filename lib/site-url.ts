const DEFAULT_SITE_URL = 'https://thecreativemonk.in';

/**
 * Resolves the canonical public origin for metadata, sitemap, robots, and JSON-LD.
 * Checks NEXT_PUBLIC_SITE_URL first (recommended for Vercel), then VERCEL_PROJECT_PRODUCTION_URL / APP_URL.
 */
export function getSiteUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.APP_URL,
    DEFAULT_SITE_URL,
  ];

  for (const raw of candidates) {
    if (!raw || raw.startsWith('MY_')) continue;
    try {
      const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      return new URL(normalized);
    } catch {
      continue;
    }
  }

  return new URL(DEFAULT_SITE_URL);
}
