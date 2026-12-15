/**
 * Renders every email to HTML/text files so you can open them in a browser.
 *
 *   node scripts/preview-emails.mts [outDir]        (default: ./email-preview)
 *
 * Needs Node 22.18+ (runs TypeScript directly). Images load from the live site.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "../src/lib/site.ts";
import {
  applicantEmail,
  coachApplicationEmail,
  coachGuideEmail,
  guideConfirmationEmail,
} from "../src/lib/email/templates.ts";

const out = process.argv[2] ?? "email-preview";
mkdirSync(out, { recursive: true });

const ctx = { brand: site, assets: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mindfullfoodfitness.com" };
const application = {
  name: "Sam Taylor",
  email: "sam.taylor@example.com",
  phone: "07700 900123",
  plan: "Ultimate Yearly",
  message: "I've tried every diet going and lost the same stone three times.\nI want to finally understand food and keep it off.",
};

const emails = {
  "1-applicant-confirmation": applicantEmail(application, ctx),
  "2-coach-application": coachApplicationEmail(application, ctx),
  "3-guide-confirmation": guideConfirmationEmail(
    {
      email: application.email,
      unsubscribeUrl: `${ctx.assets}/unsubscribe?e=${encodeURIComponent(application.email)}&s=preview`,
      attachmentName: "Mindfull-Food-Fitness-Vegan-Recipe-Book.pdf",
    },
    ctx,
  ),
  "4-coach-guide": coachGuideEmail({ email: application.email }, ctx),
};

for (const [file, email] of Object.entries(emails)) {
  writeFileSync(join(out, `${file}.html`), email.html);
  writeFileSync(join(out, `${file}.txt`), `Subject: ${email.subject}\n\n${email.text}`);
  console.log(`${file}: ${email.subject}`);
}
