import { NextResponse } from 'next/server';
import { getSupabase } from '../../../../lib/supabase';

export async function POST(request) {
  const { name, email, message } = await request.json().catch(() => ({}));
  if (!name || !email || !message || !String(email).includes('@')) {
    return NextResponse.json({ error: 'Please provide your name, a valid email and a message.' }, { status: 400 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    // Preview mode: no Supabase keys configured yet, so confirm receipt
    // without storing anything. Add the keys in Vercel to enable storage.
    return NextResponse.json({
      ok: true,
      stored: false,
      message: `Thanks, ${name}! Test received in preview mode (Supabase not configured yet).`,
    });
  }

  const { error } = await supabase.from('contact_messages').insert({ name, email, message });
  if (error) {
    return NextResponse.json({ error: 'Could not save your message. Please try again.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true, stored: true, message: `Thanks, ${name}! Your message was saved to Supabase.` });
}
