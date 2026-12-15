import { readFile } from "node:fs/promises";
import path from "node:path";
import { after, NextResponse } from "next/server";
import { planOptions } from "@/lib/content";
import { mailConfig, sendEmail } from "@/lib/email/send";
import {
  applicantEmail,
  coachApplicationEmail,
  coachGuideEmail,
  guideConfirmationEmail,
  type Ctx,
} from "@/lib/email/templates";
import { addToMailchimp } from "@/lib/mailchimp";
import { site } from "@/lib/site";
import { linkSecret, recordSignup, unsubscribeUrl } from "@/lib/subscribers";

/** The free recipe book. It lives outside /public so the only way to get it is to ask for it. */
export const maxDuration = 60;

const BOOK_FILE = "Mindfull-Food-Fitness-Vegan-Recipe-Book.pdf";
let bookBase64: string | null = null;
async function recipeBook() {
  bookBase64 ??= (await readFile(path.join(process.cwd(), "private-assets", BOOK_FILE))).toString("base64");
  return bookBase64;
}

type Body = {
  kind?: string;
  name?: string;
  email?: string;
  phone?: string;
  plan?: string;
  message?: string;
  /** Honeypot: hidden in the UI, so only bots fill it in. */
  website?: string;
};

const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/** Best-effort per-IP throttle (resets on cold start). Cloudflare's own daily quota is the hard backstop. */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) for (const [key, times] of hits) if (!times.some((time) => now - time < 10 * 60_000)) hits.delete(key);
  return recent.length > 5;
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Bots that fill the hidden field get a fake success and nothing is sent.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const guide = body.kind === "guide";
  const email = clean(body.email, 254).toLowerCase();
  const name = clean(body.name, 100);

  if (!EMAIL.test(email) || (!guide && !name)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false }, { status: 429 });

  const config = mailConfig();
  if (!config) {
    console.error("[contact] Email is not configured: set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_EMAIL_API_TOKEN.");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const ctx: Ctx = {
    brand: site,
    assets: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.mindfullfoodfitness.com").replace(/\/$/, ""),
  };
  const inbox = process.env.MAIL_TO?.trim() || site.email;
  const submittedAt = new Date();

  if (guide) {
    // The recipe book goes out automatically: store the address, email the PDF, tell Paul.
    const secret = linkSecret();
    if (!secret) {
      console.error("[contact] MAIL_LINK_SECRET is not set, so unsubscribe links cannot be signed.");
      return NextResponse.json({ ok: false }, { status: 503 });
    }

    let attachment: string;
    try {
      attachment = await recipeBook();
    } catch (error) {
      console.error("[contact] Could not read the recipe book PDF:", error);
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    await recordSignup(email, "recipe-book");

    const pageUrl = unsubscribeUrl(ctx.assets, email, secret);
    const oneClickUrl = pageUrl.replace("/unsubscribe?", "/api/unsubscribe?");
    const toSubscriber = guideConfirmationEmail(
      { email, submittedAt, unsubscribeUrl: pageUrl, attachmentName: BOOK_FILE },
      ctx,
    );

    // The PDF is ~10 MB once encoded, which can take a while to upload, so answer the visitor now and
    // finish the send in the background. Paul's note then says whether the book really went out.
    after(async () => {
      await addToMailchimp(email); // no-op until Mailchimp is configured
      let delivered = true;
      try {
        await sendEmail(config, {
          to: email,
          replyTo: { address: inbox, name: site.coach },
          ...toSubscriber,
          attachments: [{ filename: BOOK_FILE, type: "application/pdf", content: attachment }],
          headers: {
            "List-Unsubscribe": `<${oneClickUrl}>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
        });
      } catch (error) {
        delivered = false;
        console.error("[contact] Recipe book email failed:", error);
      }
      try {
        await sendEmail(config, {
          to: { address: inbox, name: site.coach },
          replyTo: email,
          ...coachGuideEmail({ email, submittedAt, delivery: delivered ? "sent" : "failed" }, ctx),
        });
      } catch (error) {
        console.error("[contact] Guide notification failed:", error);
      }
    });

    return NextResponse.json({ ok: true });
  }

  const plan = clean(body.plan, 40);
  const application = {
    name,
    email,
    phone: clean(body.phone, 40) || undefined,
    plan: (planOptions as readonly string[]).includes(plan) ? plan : undefined,
    message: clean(body.message, 2000) || undefined,
    submittedAt,
  };

  const toPaul = coachApplicationEmail(application, ctx);
  const toVisitor = applicantEmail(application, ctx);

  const [notify, confirm] = await Promise.allSettled([
    sendEmail(config, {
      to: { address: inbox, name: site.coach },
      replyTo: { address: email, name },
      ...toPaul,
    }),
    sendEmail(config, {
      to: { address: email, name },
      replyTo: { address: inbox, name: site.coach },
      ...toVisitor,
    }),
  ]);

  if (confirm.status === "rejected") console.error("[contact] Confirmation email failed:", confirm.reason);
  if (notify.status === "rejected") {
    // Paul never saw the enquiry, so tell the visitor to use the fallback instead of claiming success.
    console.error("[contact] Notification email failed:", notify.reason);
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
