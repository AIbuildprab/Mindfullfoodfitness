/**
 * Sends mail through Cloudflare Email Service (Email Sending, public beta) over its REST API.
 * https://developers.cloudflare.com/email-service/api/send-emails/rest-api/
 *
 * Needed on the server (never exposed to the browser):
 *   CLOUDFLARE_ACCOUNT_ID        account that owns the onboarded sending domain
 *   CLOUDFLARE_EMAIL_API_TOKEN   API token with the "Email Sending: Edit" permission
 * Optional:
 *   MAIL_FROM_ADDRESS            default system@mail.mindfullfoodfitness.com (must be on the onboarded domain)
 *   MAIL_FROM_NAME               default "Paul at Mindfull Food Fitness"
 *   MAIL_TO                      where new-enquiry notifications go (default: the site email)
 */

export type Address = string | { address: string; name?: string };

export type MailMessage = {
  to: Address | Address[];
  replyTo?: Address;
  subject: string;
  html: string;
  text: string;
  attachments?: { filename: string; type: string; content: string }[];
  headers?: Record<string, string>;
};

export type MailConfig = { accountId: string; token: string; from: { address: string; name: string } };

export function mailConfig(): MailConfig | null {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const token = process.env.CLOUDFLARE_EMAIL_API_TOKEN?.trim();
  if (!accountId || !token) return null;
  return {
    accountId,
    token,
    from: {
      address: process.env.MAIL_FROM_ADDRESS?.trim() || "system@mail.mindfullfoodfitness.com",
      name: process.env.MAIL_FROM_NAME?.trim() || "Paul at Mindfull Food Fitness",
    },
  };
}

type ApiResponse = {
  success?: boolean;
  errors?: { code?: number; message?: string }[];
  result?: { message_id?: string; delivered?: string[]; queued?: string[]; permanent_bounces?: string[] } | null;
};

export async function sendEmail(config: MailConfig, message: MailMessage) {
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${config.accountId}/email/sending/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: config.from,
      to: message.to,
      reply_to: message.replyTo,
      subject: message.subject.replace(/[\r\n]+/g, " ").slice(0, 200),
      html: message.html,
      text: message.text,
      ...(message.attachments?.length
        ? { attachments: message.attachments.map((file) => ({ ...file, disposition: "attachment" })) }
        : {}),
      ...(message.headers ? { headers: message.headers } : {}),
    }),
    signal: AbortSignal.timeout(message.attachments?.length ? 55_000 : 10_000),
    cache: "no-store",
  });

  const json = (await response.json().catch(() => ({}))) as ApiResponse;
  if (!response.ok || json.success === false) {
    const detail = json.errors?.map((error) => `${error.code ?? ""} ${error.message ?? ""}`.trim()).join("; ");
    throw new Error(`Cloudflare Email send failed (HTTP ${response.status})${detail ? `: ${detail}` : ""}`);
  }
  if (json.result?.permanent_bounces?.length) {
    throw new Error(`Cloudflare Email send bounced for: ${json.result.permanent_bounces.join(", ")}`);
  }
  return json.result?.message_id ?? null;
}
