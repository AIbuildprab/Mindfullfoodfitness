import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

/**
 * Recipe-book mailing list. Rows live in Supabase (public.recipe_subscribers) and are only reachable
 * through two database functions, so the public key in this app can add and opt out addresses but never read them.
 * Unsubscribe links are signed with MAIL_LINK_SECRET; the database re-checks the signature itself.
 */

function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export function linkSecret() {
  return process.env.MAIL_LINK_SECRET?.trim() || null;
}

export function unsubscribeSignature(email: string, secret: string) {
  return createHmac("sha256", secret).update(email.trim().toLowerCase()).digest("hex");
}

export function unsubscribeUrl(origin: string, email: string, secret: string) {
  const address = email.trim().toLowerCase();
  const params = new URLSearchParams({ e: address, s: unsubscribeSignature(address, secret) });
  return `${origin}/unsubscribe?${params.toString()}`;
}

/** Records the request. Never throws: a database hiccup must not stop the visitor getting their book. */
export async function recordSignup(email: string, source = "recipe-book") {
  const client = db();
  if (!client) {
    console.error("[subscribers] Supabase is not configured; signup was not stored.");
    return false;
  }
  const { error } = await client.rpc("recipe_signup", { p_email: email, p_source: source });
  if (error) {
    console.error("[subscribers] Could not store signup:", error.message);
    return false;
  }
  return true;
}

export async function unsubscribe(email: string, signature: string) {
  const client = db();
  if (!client) return false;
  const { data, error } = await client.rpc("recipe_unsubscribe", { p_email: email, p_sig: signature });
  if (error) {
    console.error("[subscribers] Could not unsubscribe:", error.message);
    return false;
  }
  return data === true;
}
