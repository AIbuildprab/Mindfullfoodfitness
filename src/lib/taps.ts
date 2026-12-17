import { createClient } from "@supabase/supabase-js";

/**
 * Contact-button tap log. Rows live in Supabase (public.contact_taps) and are only written through
 * public.log_tap(), so the public key can add a tap but never read the table.
 */
export const TAP_CHANNELS = ["whatsapp"] as const;

/** Records one tap. Never throws: tracking must not get in the way of the visitor. */
export async function recordTap(channel: string, source: string, page: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return false;
  try {
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await client.rpc("log_tap", { p_channel: channel, p_source: source, p_page: page });
    if (error) {
      console.error("[taps] Could not store tap:", error.message);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[taps] Could not store tap:", error);
    return false;
  }
}
