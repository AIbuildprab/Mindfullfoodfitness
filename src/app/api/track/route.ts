import { NextResponse } from "next/server";
import { recordTap, TAP_CHANNELS } from "@/lib/taps";

type Body = { channel?: string; source?: string; page?: string };

const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

/** Best-effort per-IP throttle (resets on cold start) so a script cannot flood the log. */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) for (const [key, times] of hits) if (!times.some((time) => now - time < 60_000)) hits.delete(key);
  return recent.length > 20;
}

/** Called in the background when a visitor taps a contact button. Always answers 204: the visitor never waits on it. */
export async function POST(request: Request) {
  const done = new NextResponse(null, { status: 204 });

  let body: Body;
  try {
    body = JSON.parse(await request.text()) as Body;
  } catch {
    return done;
  }

  const channel = clean(body.channel, 20);
  if (!(TAP_CHANNELS as readonly string[]).includes(channel)) return done;

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return done;

  const page = clean(body.page, 120).replace(/[?#].*$/, "") || "/";
  await recordTap(channel, clean(body.source, 60) || "unknown", page);
  return done;
}
