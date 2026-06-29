import { createClient } from "@supabase/supabase-js";

// Read-only client for Server Components. Uses the public anon/publishable key.
// RLS allows public SELECT on store_* tables.
export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
