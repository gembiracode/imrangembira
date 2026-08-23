import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Client ini TANPA cookies/session — aman dipakai di generateStaticParams,
// atau di mana pun yang butuh baca data publik tanpa terikat request/browser.
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}