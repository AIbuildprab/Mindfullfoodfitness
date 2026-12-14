import { NextResponse } from "next/server";
import { unsubscribe } from "@/lib/subscribers";

/**
 * Opt-out endpoint for the recipe list.
 *  - POST from the confirmation page (form field "from=page") redirects back to that page.
 *  - POST from a mail client's one-click "Unsubscribe" button (RFC 8058) just answers 200 or 400.
 *  - GET never changes anything: mail scanners open links, so a link click alone must not opt anyone out.
 */

function origin(request: Request) {
  return new URL(request.url).origin;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const target = new URL("/unsubscribe", origin(request));
  for (const key of ["e", "s"]) {
    const value = url.searchParams.get(key);
    if (value) target.searchParams.set(key, value);
  }
  return NextResponse.redirect(target, 303);
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  let email = url.searchParams.get("e") ?? "";
  let signature = url.searchParams.get("s") ?? "";
  let fromPage = false;

  const form = await request.formData().catch(() => null);
  if (form) {
    fromPage = form.get("from") === "page";
    email = String(form.get("e") ?? email);
    signature = String(form.get("s") ?? signature);
  }

  email = email.trim().slice(0, 254);
  signature = signature.trim().slice(0, 128);
  const ok = email !== "" && signature !== "" && (await unsubscribe(email, signature));

  if (fromPage) {
    const target = new URL("/unsubscribe", origin(request));
    target.searchParams.set(ok ? "done" : "error", "1");
    return NextResponse.redirect(target, 303);
  }
  return NextResponse.json({ ok }, { status: ok ? 200 : 400 });
}
