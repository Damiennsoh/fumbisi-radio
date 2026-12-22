import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const timestamp = new Date().toISOString();

  // Deployment is up even if Supabase env vars are missing.
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ status: 'alive', supabase: 'not-configured', timestamp });
  }

  try {
    const supabase = createClient();
    if (!supabase) {
      return NextResponse.json(
        { status: 'degraded', supabase: 'unavailable', timestamp },
        { status: 503 }
      );
    }

    // Touch the database so the Supabase project registers activity and avoids pausing.
    const { error } = await supabase.from('site_settings').select('id').eq('id', 1).maybeSingle();
    if (error) {
      return NextResponse.json(
        { status: 'degraded', supabase: 'error', error: error.message, timestamp },
        { status: 503 }
      );
    }

    return NextResponse.json({ status: 'alive', supabase: 'ok', timestamp });
  } catch (err) {
    return NextResponse.json(
      {
        status: 'degraded',
        supabase: 'exception',
        error: err instanceof Error ? err.message : 'unknown error',
        timestamp,
      },
      { status: 503 }
    );
  }
}
