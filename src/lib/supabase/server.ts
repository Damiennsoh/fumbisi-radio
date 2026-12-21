import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
export function createClient() {
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { getAll() { return cookies().getAll(); }, setAll(c: { name: string; value: string; options: CookieOptions }[]) { try { c.forEach(({ name, value, options }) => cookies().set(name, value, options)); } catch {} } },
  });
}
