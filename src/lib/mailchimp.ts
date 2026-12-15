import { createHash } from "node:crypto";

/**
 * Adds recipe-book signups to Paul's Mailchimp audience so he can send his email template to them.
 * It does nothing until MAILCHIMP_API_KEY, MAILCHIMP_SERVER_PREFIX and MAILCHIMP_AUDIENCE_ID are set, and it never
 * throws: a Mailchimp hiccup must not stop the visitor getting their book.
 */
function config() {
  const apiKey = process.env.MAILCHIMP_API_KEY?.trim();
  const server = process.env.MAILCHIMP_SERVER_PREFIX?.trim();
  const audience = process.env.MAILCHIMP_AUDIENCE_ID?.trim();
  if (!apiKey || !server || !audience) return null;
  return { apiKey, server, audience };
}

export async function addToMailchimp(email: string, tag = "recipe-book") {
  const mc = config();
  if (!mc) return false;

  const address = email.trim().toLowerCase();
  const hash = createHash("md5").update(address).digest("hex");
  try {
    // PUT = add or update. `status_if_new` only applies to brand-new contacts, so someone who has
    // unsubscribed in Mailchimp is never quietly re-subscribed by filling the form in again.
    const res = await fetch(`https://${mc.server}.api.mailchimp.com/3.0/lists/${mc.audience}/members/${hash}`, {
      method: "PUT",
      headers: {
        Authorization: `Basic ${Buffer.from(`mff:${mc.apiKey}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email_address: address, status_if_new: "subscribed", tags: [tag] }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[mailchimp] Could not add contact:", res.status, (await res.text()).slice(0, 300));
      return false;
    }
    return true;
  } catch (error) {
    console.error("[mailchimp] Could not add contact:", error);
    return false;
  }
}
