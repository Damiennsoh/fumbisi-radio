import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const dynamic = 'force-dynamic';

// Skip obvious bots and non-browser clients so the numbers reflect real people.
const BOT_RE =
  /bot|crawler|spider|crawl|slurp|bingpreview|facebookexternalhit|headless|curl|wget|python|axios|node-fetch|monitor|uptime|pingdom|lighthouse/i;

function parseDevice(ua: string): string {
  if (/ipad|tablet|playbook|silk/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))) {
    return 'Tablet';
  }
  if (/mobi|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function parseBrowser(ua: string): string {
  if (/edg\//i.test(ua)) return 'Edge';
  if (/opr\/|opera/i.test(ua)) return 'Opera';
  if (/chrome|crios/i.test(ua)) return 'Chrome';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  if (/safari/i.test(ua)) return 'Safari';
  return 'Other';
}

function parseOs(ua: string): string {
  if (/windows/i.test(ua)) return 'Windows';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod|ios/i.test(ua)) return 'iOS';
  if (/mac os x|macintosh/i.test(ua)) return 'macOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Other';
}

function sourceFromReferrer(referrer: string): string {
  if (!referrer) return 'Direct';
  try {
    const host = new URL(referrer).hostname.replace(/^www\./i, '').toLowerCase();
    if (/google\./.test(host)) return 'Google';
    if (/facebook|fb\./.test(host)) return 'Facebook';
    if (/instagram/.test(host)) return 'Instagram';
    if (/twitter|x\.com/.test(host)) return 'X / Twitter';
    if (/whatsapp/.test(host)) return 'WhatsApp';
    if (/bing\./.test(host)) return 'Bing';
    if (/youtube|youtu\.be/.test(host)) return 'YouTube';
    return host;
  } catch {
    return 'Other';
  }
}

// Vercel URL-encodes the city header (e.g. "New%20York").
function decodeHeader(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isSupabaseConfigured()) {
      return new NextResponse(null, { status: 204 });
    }

    const ua = request.headers.get('user-agent') ?? '';
    if (!ua || BOT_RE.test(ua)) {
      return new NextResponse(null, { status: 204 });
    }

    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const asStr = (v: unknown, max: number) =>
      typeof v === 'string' && v ? v.slice(0, max) : null;

    const path = asStr(body.path, 300) ?? '/';
    const referrer = asStr(body.referrer, 500);
    const visitorId = asStr(body.visitorId, 64);
    const sessionId = asStr(body.sessionId, 64);

    const supabase = createClient();
    if (!supabase) {
      return new NextResponse(null, { status: 204 });
    }

    await supabase.from('page_views').insert([
      {
        path,
        referrer,
        source: sourceFromReferrer(referrer ?? ''),
        country: request.headers.get('x-vercel-ip-country') || null,
        region: request.headers.get('x-vercel-ip-country-region') || null,
        city: decodeHeader(request.headers.get('x-vercel-ip-city')),
        device: parseDevice(ua),
        browser: parseBrowser(ua),
        os: parseOs(ua),
        visitor_id: visitorId,
        session_id: sessionId,
      },
    ]);

    return new NextResponse(null, { status: 204 });
  } catch {
    // Never let analytics break the visitor experience.
    return new NextResponse(null, { status: 204 });
  }
}
