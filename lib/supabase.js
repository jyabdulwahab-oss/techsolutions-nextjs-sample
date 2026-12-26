import { createClient } from '@supabase/supabase-js';

// Server-side client. Uses the service-role key when set (never expose it
// to the browser), otherwise the anon key. Returns null in preview mode
// when no Supabase project is configured yet.
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
