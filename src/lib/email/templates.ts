/**
 * Branded HTML + plain-text emails for the contact and guide forms.
 *
 * Pure functions with no imports, so they run in the Next route and in
 * `scripts/preview-emails.mts`. Email clients ignore external CSS and most modern
 * layout, so everything is nested tables with inline styles at a fixed 600px width.
 */

export type Brand = {
  readonly name: string;
  readonly coach: string;
  readonly tagline: string;
  readonly bookingUrl: string;
  readonly whatsapp: string;
  readonly instagram: string;
  readonly facebook: string;
  readonly youtube: string;
  readonly googleReviews: string;
  readonly email: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly location: string;
  readonly reviewsCount: number;
};

export type Ctx = {
  brand: Brand;
  /** Public origin that serves /brand/* images, no trailing slash. */
  assets: string;
};

export type Rendered = { subject: string; html: string; text: string };

export type ApplicationData = {
  name: string;
  email: string;
  phone?: string;
  plan?: string;
  message?: string;
  submittedAt?: Date;
};

export type GuideData = {
  email: string;
  submittedAt?: Date;
  /** Signed link that opts this address out of the list. */
  unsubscribeUrl?: string;
  /** File name of the PDF attached to the email, shown to the reader. */
  attachmentName?: string;
  /** Outcome of the automatic send, shown to Paul. */
  delivery?: "sent" | "failed";
};

const C = {
  black: "#0B0B0C",
  panel: "#161616",
  gold: "#A68D41",
  goldDeep: "#86712F",
  goldSoft: "#C4AD62",
  cream: "#F6F4EF",
  page: "#ECE9E1",
  ink: "#1A1A1A",
  muted: "#5C584F",
  line: "#E4DFD2",
};

const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";

export const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const multiline = (value: string) => esc(value).replace(/\r?\n/g, "<br>");
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();
const firstName = (name: string) => oneLine(name).split(" ")[0] || "there";

const when = (date = new Date()) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/London" }).format(date);

/** UK-friendly wa.me number: 07516 336826 -> 447516336826. Returns "" if it is not plausible. */
export function whatsappDigits(phone: string) {
  let digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  else if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = `44${digits.slice(1)}`;
  return digits.length >= 8 && digits.length <= 15 ? digits : "";
}

/* ---------- building blocks ---------- */

function button(label: string, href: string, kind: "gold" | "dark" | "ghost" = "gold") {
  const styles = {
    gold: `background:${C.goldDeep};border:2px solid ${C.goldDeep};color:#ffffff;`,
    dark: `background:${C.black};border:2px solid ${C.black};color:#ffffff;`,
    ghost: `background:#ffffff;border:2px solid ${C.goldDeep};color:${C.goldDeep};`,
  }[kind];
  const bg = kind === "gold" ? C.goldDeep : kind === "dark" ? C.black : "#ffffff";
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;margin:4px 6px 4px 0"><tr><td bgcolor="${bg}" style="border-radius:999px"><a href="${esc(href)}" target="_blank" style="${styles}display:inline-block;padding:14px 28px;border-radius:999px;font:700 15px/1 ${FONT};text-decoration:none;letter-spacing:.2px">${esc(label)}</a></td></tr></table>`;
}

function kicker(label: string, color = C.goldSoft) {
  return `<p style="margin:0 0 12px;font:700 12px/1 ${FONT};letter-spacing:3px;text-transform:uppercase;color:${color}">${esc(label)}</p>`;
}

function steps(items: { title: string; body: string }[]) {
  const rows = items
    .map((item, index) => {
      const line =
        index < items.length - 1
          ? `<tr><td align="center" width="52" style="padding:4px 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="2" height="18" bgcolor="${C.goldSoft}" style="font-size:0;line-height:0">&nbsp;</td></tr></table></td><td></td></tr>`
          : "";
      return `<tr>
        <td width="52" valign="top"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="40" height="40" align="center" valign="middle" bgcolor="${C.goldDeep}" style="width:40px;height:40px;border-radius:20px;font:800 17px/40px ${FONT};color:#ffffff">${index + 1}</td></tr></table></td>
        <td valign="top" style="padding:1px 0 0 4px"><p style="margin:0;font:800 16px/22px ${FONT};color:${C.ink}">${esc(item.title)}</p><p style="margin:2px 0 0;font:400 14px/21px ${FONT};color:${C.muted}">${esc(item.body)}</p></td>
      </tr>${line}`;
    })
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>`;
}

function detailCard(rows: [string, string][]) {
  const body = rows
    .map(
      ([label, valueHtml], index) =>
        `<tr><td width="110" valign="top" style="padding:${index ? "10px" : "0"} 12px 0 0;font:700 11px/20px ${FONT};letter-spacing:1.5px;text-transform:uppercase;color:${C.goldDeep}">${esc(label)}</td><td valign="top" style="padding:${index ? "10px" : "0"} 0 0;font:500 15px/20px ${FONT};color:${C.ink}">${valueHtml}</td></tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.cream}" style="border:1px solid ${C.line};border-radius:10px;padding:20px 22px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${body}</table></td></tr></table>`;
}

function shell(
  ctx: Ctx,
  opts: { preheader: string; title: string; hero: string; body: string; reason: string; unsubscribeUrl?: string },
) {
  const { brand, assets } = ctx;
  const social = [
    ["Instagram", brand.instagram],
    ["YouTube", brand.youtube],
    ["Facebook", brand.facebook],
    [`${brand.reviewsCount} Google reviews`, brand.googleReviews],
  ]
    .map(
      ([label, href]) =>
        `<a href="${esc(href)}" target="_blank" style="color:${C.goldSoft};text-decoration:none;font-weight:700">${esc(label)}</a>`,
    )
    .join(`<span style="color:#5a5a5a">&nbsp;&nbsp;·&nbsp;&nbsp;</span>`);

  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${esc(opts.title)}</title>
<style>
  @media only screen and (max-width:620px){
    .container{width:100%!important}
    .px{padding-left:22px!important;padding-right:22px!important}
    .h1{font-size:27px!important;line-height:33px!important}
    .logo{width:170px!important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:${C.page}">${esc(opts.preheader)}${"&nbsp;&zwnj;".repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}">
<tr><td align="center" style="padding:28px 12px">
  <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px">
    <tr><td bgcolor="${C.black}" align="center" style="border-radius:16px 16px 0 0;padding:30px 24px 26px">
      <img class="logo" src="${esc(assets)}/brand/Logo_Inverted.png" width="210" alt="${esc(brand.name)}" style="display:block;border:0;width:210px;max-width:100%;height:auto">
    </td></tr>
    <tr><td height="4" bgcolor="${C.gold}" style="font-size:0;line-height:0">&nbsp;</td></tr>
    <tr><td class="px" bgcolor="${C.black}" style="padding:40px 40px 44px">${opts.hero}</td></tr>
    <tr><td class="px" bgcolor="#ffffff" style="padding:40px 40px 12px">${opts.body}</td></tr>
    <tr><td class="px" bgcolor="${C.black}" align="center" style="border-radius:0 0 16px 16px;padding:34px 36px 30px">
      <p style="margin:0;font:800 15px/22px ${FONT};color:#ffffff;letter-spacing:.3px">${esc(brand.tagline)}</p>
      <table role="presentation" width="48" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:14px auto"><tr><td height="2" bgcolor="${C.gold}" style="font-size:0;line-height:0">&nbsp;</td></tr></table>
      <p style="margin:0;font:400 13px/24px ${FONT}">${social}</p>
      <p style="margin:14px 0 0;font:400 12px/19px ${FONT};color:#9a9a9a">${esc(brand.name)} · ${esc(brand.location)}<br>${esc(opts.reason)}${
        opts.unsubscribeUrl
          ? `<br><a href="${esc(opts.unsubscribeUrl)}" target="_blank" style="color:#c9c9c9;text-decoration:underline">Unsubscribe</a>`
          : ""
      }</p>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

function hero(kickerText: string, headline: string, sub: string) {
  return `${kicker(kickerText)}<h1 class="h1" style="margin:0;font:900 34px/40px ${FONT};color:#ffffff;letter-spacing:-.3px">${headline}</h1><p style="margin:16px 0 0;font:400 16px/25px ${FONT};color:#d6d2c6">${sub}</p>`;
}

const gold = (value: string) => `<span style="color:${C.goldSoft}">${value}</span>`;

function signoff(brand: Brand) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:30px"><tr><td style="border-top:1px solid ${C.line};padding-top:22px">
    <p style="margin:0;font:400 15px/23px ${FONT};color:${C.ink}">Talk soon,</p>
    <p style="margin:6px 0 0;font:900 20px/26px ${FONT};color:${C.ink}">${esc(brand.coach)}</p>
    <p style="margin:2px 0 0;font:600 13px/20px ${FONT};color:${C.goldDeep}">${esc(brand.name)}</p>
  </td></tr></table>
  <p style="margin:28px 0 0;font:400 13px/21px ${FONT};color:${C.muted}">Questions in the meantime? Just reply to this email or call <a href="${esc(brand.phoneHref)}" style="color:${C.goldDeep};font-weight:700;text-decoration:none">${esc(brand.phoneDisplay)}</a>.</p>
  <div style="height:28px;line-height:28px;font-size:0">&nbsp;</div>`;
}

/* ---------- 1. To the person who applied ---------- */

export function applicantEmail(data: ApplicationData, ctx: Ctx): Rendered {
  const { brand } = ctx;
  const name = oneLine(data.name);
  const first = firstName(name);
  const rows: [string, string][] = [["Name", esc(name)], ["Email", esc(data.email)]];
  if (data.phone) rows.push(["Phone", esc(data.phone)]);
  if (data.plan) rows.push(["Plan", esc(data.plan)]);
  if (data.message) rows.push(["Message", multiline(data.message)]);

  const body = `
    <h2 style="margin:0 0 6px;font:900 22px/28px ${FONT};color:${C.ink}">What happens next</h2>
    <p style="margin:0 0 24px;font:400 15px/23px ${FONT};color:${C.muted}">No chasing and no hard sell. This is how it works from here:</p>
    ${steps([
      { title: "I read your application", body: "Personally, start to finish. Not a team member, not a bot." },
      { title: "I reply within 24 hours", body: "With a straight answer on whether MFF is the right fit for your goals." },
      { title: "We get on a free strategy call", body: "We look at where you are, where you want to be, and the quickest honest route there." },
    ])}
    <h2 style="margin:36px 0 14px;font:900 18px/24px ${FONT};color:${C.ink}">Your application</h2>
    ${detailCard(rows)}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:34px"><tr><td align="center" bgcolor="${C.cream}" style="border-radius:12px;padding:28px 22px">
      <p style="margin:0 0 4px;font:900 19px/26px ${FONT};color:${C.ink}">Want to skip the wait?</p>
      <p style="margin:0 0 18px;font:400 14px/22px ${FONT};color:${C.muted}">Pick a time that suits you and we'll talk it through.</p>
      ${button("Book a FREE strategy call", brand.bookingUrl)}
      ${button("Message me on WhatsApp", brand.whatsapp, "ghost")}
    </td></tr></table>
    ${signoff(brand)}`;

  const html = shell(ctx, {
    preheader: `Thanks ${first}, I've got your application and I'll come back to you within 24 hours.`,
    title: "We've got your application",
    hero: hero(
      "Application received",
      `Thanks ${esc(first)}.<br>${gold("I've got your application.")}`,
      "You've taken the first step towards a body you understand. I'll come back to you personally within 24 hours.",
    ),
    body,
    reason: "You're receiving this because you applied at mindfullfoodfitness.com.",
  });

  const text = [
    `Thanks ${first}, I've got your application.`,
    "",
    "I'll read it personally and come back to you within 24 hours.",
    "",
    "WHAT HAPPENS NEXT",
    "1. I read your application.",
    "2. I reply within 24 hours with a straight answer on whether MFF is the right fit.",
    "3. We get on a free strategy call.",
    "",
    "YOUR APPLICATION",
    ...rows.map(([label, value]) => `${label}: ${value.replace(/<br>/g, "\n").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")}`),
    "",
    `Want to skip the wait? Book a free strategy call: ${brand.bookingUrl}`,
    `Or message me on WhatsApp: ${brand.whatsapp}`,
    "",
    "Talk soon,",
    brand.coach,
    brand.name,
  ].join("\n");

  return { subject: `Got your application, ${first}. I'll be in touch within 24 hours`, html, text };
}

/* ---------- 2. To Paul: new application ---------- */

export function coachApplicationEmail(data: ApplicationData, ctx: Ctx): Rendered {
  const { brand } = ctx;
  const name = oneLine(data.name);
  const wa = data.phone ? whatsappDigits(data.phone) : "";
  const stamp = when(data.submittedAt);

  const rows: [string, string][] = [
    ["Email", `<a href="mailto:${esc(data.email)}" style="color:${C.goldDeep};font-weight:700;text-decoration:none">${esc(data.email)}</a>`],
    [
      "Phone",
      data.phone
        ? `<a href="tel:${esc(data.phone.replace(/[^\d+]/g, ""))}" style="color:${C.goldDeep};font-weight:700;text-decoration:none">${esc(data.phone)}</a>`
        : `<span style="color:${C.muted}">Not given</span>`,
    ],
    ["Plan", data.plan ? esc(data.plan) : `<span style="color:${C.muted}">Not chosen</span>`],
    ["Received", esc(stamp)],
  ];

  const message = data.message
    ? `<h2 style="margin:30px 0 12px;font:900 18px/24px ${FONT};color:${C.ink}">Their message</h2>
       <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-left:4px solid ${C.gold};padding:4px 0 4px 18px;font:400 16px/26px ${FONT};color:${C.ink}">${multiline(data.message)}</td></tr></table>`
    : `<p style="margin:26px 0 0;font:400 14px/22px ${FONT};color:${C.muted}">They didn't leave a message.</p>`;

  const actions = [
    button("Reply by email", `mailto:${data.email}`, "gold"),
    wa ? button("WhatsApp them", `https://wa.me/${wa}`, "dark") : "",
    button("Book a call", brand.bookingUrl, "ghost"),
  ].join("");

  const body = `
    <h2 style="margin:0 0 14px;font:900 18px/24px ${FONT};color:${C.ink}">Details</h2>
    ${detailCard(rows)}
    ${message}
    <h2 style="margin:34px 0 12px;font:900 18px/24px ${FONT};color:${C.ink}">Reply</h2>
    <p style="margin:0 0 14px;font:400 14px/22px ${FONT};color:${C.muted}">Hitting reply on this email goes straight to ${esc(firstName(name))}. They've also been sent a confirmation promising an answer within 24 hours.</p>
    ${actions}
    <div style="height:34px;line-height:34px;font-size:0">&nbsp;</div>`;

  const html = shell(ctx, {
    preheader: `${name} · ${data.plan || "plan not chosen"} · ${data.email}`,
    title: `New application from ${name}`,
    hero: hero("New application", esc(name), `Applied via the website ${esc(stamp)}. Reply within 24 hours to keep the promise.`),
    body,
    reason: "Internal notification from the website contact form.",
  });

  const text = [
    `NEW APPLICATION: ${name}`,
    `Received: ${stamp}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not given"}`,
    `Plan: ${data.plan || "Not chosen"}`,
    "",
    data.message ? `Message:\n${data.message}` : "No message left.",
    "",
    "Replying to this email goes straight to the applicant.",
    wa ? `WhatsApp: https://wa.me/${wa}` : "",
  ]
    .filter((line, index, all) => line !== "" || all[index - 1] !== "")
    .join("\n");

  return { subject: `New application: ${name}${data.plan ? ` (${data.plan})` : ""}`, html, text };
}

/* ---------- 3. Free guide: to the subscriber (PDF attached) ---------- */

export function guideConfirmationEmail(data: GuideData, ctx: Ctx): Rendered {
  const { brand } = ctx;
  const pills = ["High protein", "Indian", "100% vegan"]
    .map(
      (label) =>
        `<td style="padding:0 6px 0 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.cream}" style="border:1px solid ${C.gold};border-radius:999px;padding:7px 14px;font:700 12px/1 ${FONT};letter-spacing:1px;text-transform:uppercase;color:${C.goldDeep}">${label}</td></tr></table></td>`,
    )
    .join("");

  const body = `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:26px"><tr>${pills}</tr></table>
    <h2 style="margin:0 0 6px;font:900 22px/28px ${FONT};color:${C.ink}">Your recipe book is attached</h2>
    <p style="margin:0 0 24px;font:400 15px/23px ${FONT};color:${C.muted}">Open the PDF attached to this email. Save it to your phone so it's with you in the kitchen.</p>
    ${steps([
      { title: "Open the attached PDF", body: data.attachmentName ? `Look for ${data.attachmentName} at the bottom of this email.` : "It's attached to this email." },
      { title: "Pick one and cook it", body: "Every recipe is plant-based, high in protein and built around real Indian flavour." },
      { title: "Tell me how it goes", body: "Reply to this email with questions or a photo. I read every one." },
    ])}
    <p style="margin:22px 0 0;font:400 13px/21px ${FONT};color:${C.muted}">Can't see the attachment? Check spam or promotions, or just reply and I'll send it another way.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:34px"><tr><td align="center" bgcolor="${C.cream}" style="border-radius:12px;padding:28px 22px">
      <p style="margin:0 0 4px;font:900 19px/26px ${FONT};color:${C.ink}">Ready for more than recipes?</p>
      <p style="margin:0 0 18px;font:400 14px/22px ${FONT};color:${C.muted}">Mindset, nutrition and training, in that order. Let's see if it's right for you.</p>
      ${button("Book a FREE strategy call", brand.bookingUrl)}
    </td></tr></table>
    ${signoff(brand)}`;

  const html = shell(ctx, {
    preheader: "Your free high protein Indian vegan recipe book is attached to this email.",
    title: "Your free recipe book",
    hero: hero(
      "Free guide",
      `High protein ${gold("Indian vegan")}<br>recipe book`,
      "Thanks for asking for it. Your copy is attached to this email.",
    ),
    body,
    reason:
      "You're receiving this because you requested the recipe book at mindfullfoodfitness.com. I'll send the odd recipe and training tip after this, and you can opt out at any time.",
    unsubscribeUrl: data.unsubscribeUrl,
  });

  const text = [
    "Your free high protein Indian vegan recipe book is attached to this email.",
    "",
    "Open the PDF, save it to your phone, pick a recipe and cook it. Reply with questions or a photo, I read every one.",
    "Can't see the attachment? Check spam or promotions, or reply and I'll send it another way.",
    "",
    `Ready for more than recipes? Book a free strategy call: ${brand.bookingUrl}`,
    "",
    "Talk soon,",
    brand.coach,
    brand.name,
    "",
    "-----",
    "You're receiving this because you requested the recipe book at mindfullfoodfitness.com.",
    "I'll send the odd recipe and training tip after this.",
    data.unsubscribeUrl ? `Unsubscribe: ${data.unsubscribeUrl}` : "",
  ]
    .filter((line, index, all) => line !== "" || all[index - 1] !== "")
    .join("\n");

  return { subject: "Your free high protein Indian vegan recipe book (PDF attached)", html, text };
}

/* ---------- 4. Free guide: to Paul ---------- */

export function coachGuideEmail(data: GuideData, ctx: Ctx): Rendered {
  const stamp = when(data.submittedAt);
  const failed = data.delivery === "failed";
  const body = `
    ${detailCard([
      ["Email", `<a href="mailto:${esc(data.email)}" style="color:${C.goldDeep};font-weight:700;text-decoration:none">${esc(data.email)}</a>`],
      ["Asked for", "High protein Indian vegan recipe book"],
      ["Received", esc(stamp)],
      ["Status", failed ? "PDF FAILED to send" : "PDF sent automatically"],
    ])}
    <p style="margin:26px 0 14px;font:400 14px/22px ${FONT};color:${C.muted}">${
      failed
        ? "The automatic email with the recipe book did not go through, so please send it to them by hand. They were still added to your recipe list. Replying to this email goes to them."
        : "The recipe book was emailed to them automatically and they were added to your recipe list. Nothing for you to do. Replying to this email goes to them."
    }</p>
    ${button(failed ? "Send them the book" : "Reply to them", `mailto:${data.email}?subject=${encodeURIComponent("Your high protein Indian vegan recipe book")}`, failed ? "gold" : "dark")}
    <div style="height:34px;line-height:34px;font-size:0">&nbsp;</div>`;

  const html = shell(ctx, {
    preheader: `${data.email} got the recipe book`,
    title: "New recipe list signup",
    hero: hero(failed ? "Action needed" : "New recipe list signup", esc(data.email), `Requested the recipe book ${esc(stamp)}.`),
    body,
    reason: "Internal notification from the website guide form.",
  });

  const text = [
    "NEW RECIPE LIST SIGNUP",
    `Email: ${data.email}`,
    "Asked for: High protein Indian vegan recipe book",
    `Received: ${stamp}`,
    failed ? "Status: PDF FAILED to send" : "Status: PDF sent automatically",
    "",
    failed
      ? "The automatic email did not go through. Please send them the recipe book by hand. They were added to your recipe list. Replying to this email goes to them."
      : "They were added to your recipe list. Nothing to do. Replying to this email goes to them.",
  ].join("\n");

  return { subject: `${failed ? "ACTION NEEDED: " : ""}Recipe list signup: ${data.email}`, html, text };
}
