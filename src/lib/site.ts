/** Resolve the public base URL of the deployed site (no trailing slash). */
export function getSiteUrl(): string {
  const fromEnv =
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '');
  return (fromEnv || 'http://localhost:3000').replace(/\/+$/, '');
}

export const SITE_NAME = 'Radio Fumbisi';
export const SITE_TAGLINE = 'The Voice of Builsa South';
export const SITE_DESCRIPTION =
  'News, culture, and community updates from Fumbisi, Upper East Region. Tune in at 99.7 FM.';
