import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject = '', message, type = 'contact' } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.from('messages').insert([
        {
          name: String(name),
          email: String(email),
          subject: String(subject),
          message: String(message),
          type: String(type),
        },
      ]);
      if (error) {
        console.error('Supabase message insert error:', error.message);
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
