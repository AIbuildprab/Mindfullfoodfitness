"use client";

import { useState } from "react";
import { addDays, dayLong, today, weekStart } from "@/lib/data/dates";
import { db, must, useQuery } from "@/lib/data/hooks";
import type { Checkin, ClientRow } from "@/lib/data/types";
import { card, EmptyCard, ErrorNote, Loading, primaryBtn, softBtn } from "../light";

const needsReply = (c: Checkin) => !c.reviewed_at && Boolean(c.question?.trim() || c.support_needed?.trim());

const avg = (xs: (number | null)[]) => {
  const v = xs.filter((x): x is number => x !== null && x !== undefined).map(Number);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};
const fmt = (n: number | null, d = 1) => (n === null ? "–" : n.toFixed(d).replace(/\.0$/, ""));
const short = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

function counts(xs: (string | null)[], keys: string[]) {
  return keys.map((k) => `${xs.filter((x) => x === k).length} ${k}`).join(" · ");
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <p className="text-xl font-extrabold tabular-nums tracking-tight">{value}</p>
      <p className="text-xs font-semibold text-[#6B665C]">{label}</p>
      {sub ? <p className="text-xs text-[#6B665C]">{sub}</p> : null}
    </div>
  );
}

function Rollup({ rows }: { rows: Checkin[] }) {
  const sorted = [...rows].sort((a, b) => a.day.localeCompare(b.day));
  const weights = sorted.filter((r) => r.weight_kg !== null).map((r) => Number(r.weight_kg));
  const delta = weights.length > 1 ? weights[weights.length - 1] - weights[0] : null;
  const rating = (k: "energy" | "appetite" | "digestion" | "sleep_quality" | "day_rating") => fmt(avg(rows.map((r) => r[k])));
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
      <Stat label="Weight" value={weights.length ? `${fmt(weights[weights.length - 1])} kg` : "–"} sub={delta !== null ? `${delta > 0 ? "+" : ""}${delta.toFixed(1)} kg this week` : undefined} />
      <Stat label="Avg steps" value={rows.some((r) => r.steps !== null) ? Math.round(avg(rows.map((r) => r.steps)) ?? 0).toLocaleString("en-GB") : "–"} />
      <Stat label="Avg sleep" value={`${fmt(avg(rows.map((r) => r.sleep_hours)))} h`} sub={`quality ${rating("sleep_quality")}/10`} />
      <Stat label="Avg day rating" value={`${rating("day_rating")}/10`} />
      <Stat label="Energy" value={`${rating("energy")}/10`} />
      <Stat label="Appetite" value={`${rating("appetite")}/10`} />
      <Stat label="Digestion" value={`${rating("digestion")}/10`} />
      <div className="col-span-2 text-xs sm:col-span-1">
        <p className="font-semibold text-[#6B665C]">Nutrition</p>
        <p className="tabular-nums">{counts(rows.map((r) => r.nutrition_adherence), ["yes", "mostly", "no"])}</p>
        <p className="mt-1 font-semibold text-[#6B665C]">Training</p>
        <p className="tabular-nums">{counts(rows.map((r) => r.training_adherence), ["yes", "mostly", "no", "rest"])}</p>
      </div>
    </div>
  );
}

function Line({ label, text }: { label: string; text: string | null }) {
  if (!text?.trim()) return null;
  return (
    <p className="mt-1.5 text-[15px] leading-snug"><span className="font-bold text-[#4A463E]">{label}: </span>{text}</p>
  );
}

function Entry({ c, client, onChanged }: { c: Checkin; client: ClientRow; onChanged: () => void }) {
  const [replying, setReplying] = useState(false);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const pending = needsReply(c);

  const nums = [
    c.weight_kg !== null && `${c.weight_kg} kg`,
    c.steps !== null && `${c.steps.toLocaleString("en-GB")} steps`,
    c.sleep_hours !== null && `${c.sleep_hours} h sleep${c.sleep_quality ? ` (${c.sleep_quality}/10)` : ""}`,
  ].filter(Boolean).join(" · ");
  const scores = [
    c.energy !== null && `Energy ${c.energy}`,
    c.appetite !== null && `Appetite ${c.appetite}`,
    c.digestion !== null && `Digestion ${c.digestion}`,
    c.day_rating !== null && `Day ${c.day_rating}`,
    c.nutrition_adherence && `Nutrition: ${c.nutrition_adherence}`,
    c.training_adherence && `Training: ${c.training_adherence}`,
  ].filter(Boolean).join(" · ");

  async function markReviewed() {
    setBusy(true);
    setErr(null);
    const r = await db().from("checkins").update({ reviewed_at: new Date().toISOString() }).eq("id", c.id);
    setBusy(false);
    if (r.error) setErr("Could not mark as reviewed.");
    else onChanged();
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = body.trim();
    if (!text) return;
    setBusy(true);
    setErr(null);
    const m = await db().from("messages").insert({ client_id: client.id, body: `Re your check-in (${short(c.day)}): ${text}` });
    if (m.error) {
      setBusy(false);
      setErr("Message not sent. Try again.");
      return;
    }
    const r = await db().from("checkins").update({ reviewed_at: new Date().toISOString() }).eq("id", c.id);
    setBusy(false);
    if (r.error) setErr("Sent, but could not mark as reviewed.");
    else {
      setReplying(false);
      setBody("");
      onChanged();
    }
  }

  return (
    <li className="py-4">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-[15px] font-bold">{dayLong(c.day)}</p>
        {pending ? <span className="rounded-full bg-[#F7E3C8] px-2.5 py-0.5 text-xs font-bold text-[#7A4A12]">Needs reply</span> : null}
        {c.reviewed_at ? <span className="rounded-full bg-[#EEF5EC] px-2.5 py-0.5 text-xs font-bold text-[#2F6B3F]">Reviewed</span> : null}
      </div>
      <p className="text-sm tabular-nums text-[#6B665C]">{nums || "No numbers"}</p>
      {scores ? <p className="text-sm text-[#6B665C]">{scores}</p> : null}
      <Line label="Win" text={c.win} />
      <Line label="Nutrition note" text={c.adherence_note} />
      <Line label="Affected routine" text={c.disruption} />
      <Line label="Wants support with" text={c.support_needed} />
      <Line label="Question" text={c.question} />
      <Line label="Note" text={c.notes} />
      {pending && !replying ? (
        <div className="mt-3 flex gap-2">
          <button onClick={() => setReplying(true)} className={`${primaryBtn} !h-10 !px-5`}>Reply</button>
          <button onClick={markReviewed} disabled={busy} className={`${softBtn} !h-10`}>Mark reviewed</button>
        </div>
      ) : null}
      {replying ? (
        <form onSubmit={send} className="mt-3 space-y-2">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            maxLength={3500}
            autoFocus
            aria-label={`Reply to ${client.first_name ?? "client"} about ${dayLong(c.day)}`}
            placeholder="Sent to their chat"
            className="w-full resize-y rounded-xl border border-[#D9D3C3] bg-[#FBFAF6] px-4 py-3 text-base outline-none focus:border-[#86712F]"
          />
          <div className="flex gap-2">
            <button className={`${primaryBtn} !h-10 !px-5`} disabled={busy || !body.trim()}>{busy ? "Sending" : "Send reply"}</button>
            <button type="button" onClick={() => setReplying(false)} className={`${softBtn} !h-10`}>Cancel</button>
          </div>
        </form>
      ) : null}
      {err ? <div className="mt-2"><ErrorNote message={err} /></div> : null}
    </li>
  );
}

export function CheckinsPanel({ c }: { c: ClientRow }) {
  const q = useQuery(
    async () => must(await db().from("checkins").select("*").eq("client_id", c.id).gte("day", addDays(today(), -84)).order("day", { ascending: false })) as Checkin[],
    [c.id],
  );
  const [open, setOpen] = useState<string | null>(null);

  if (q.loading) return <div className={card}><Loading rows={4} /></div>;
  if (q.error) return <ErrorNote message={q.error} onRetry={q.reload} />;
  const rows = q.data ?? [];
  if (!rows.length) return <EmptyCard title="No check-ins yet" text={`${c.first_name ?? "They"} has not logged a check-in.`} />;

  const weeks = new Map<string, Checkin[]>();
  for (const r of rows) {
    const k = weekStart(r.day);
    weeks.set(k, [...(weeks.get(k) ?? []), r]);
  }
  const keys = [...weeks.keys()].sort().reverse();
  const current = open ?? keys[0];
  const pendingTotal = rows.filter(needsReply).length;

  return (
    <div className="space-y-4">
      {pendingTotal ? (
        <p className="rounded-2xl bg-[#F7E3C8] px-4 py-3 text-sm font-semibold text-[#7A4A12]">
          {pendingTotal} check-in{pendingTotal > 1 ? "s" : ""} with a question or support request waiting for you.
        </p>
      ) : null}
      {keys.map((k) => {
        const wk = weeks.get(k)!;
        const isOpen = current === k;
        const waiting = wk.filter(needsReply).length;
        return (
          <section key={k} className={card} aria-label={`Week of ${short(k)}`}>
            <button onClick={() => setOpen(isOpen ? "" : k)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-3 text-left">
              <span>
                <span className="block text-lg font-extrabold tracking-tight">Week of {short(k)}</span>
                <span className="block text-sm text-[#6B665C]">{wk.length}/7 check-ins{waiting ? ` · ${waiting} need reply` : ""}</span>
              </span>
              <span className="text-sm font-bold text-[#86712F]">{isOpen ? "Hide" : "Show"}</span>
            </button>
            <div className="mt-4"><Rollup rows={wk} /></div>
            {isOpen ? (
              <ul className="mt-4 divide-y divide-[#EFEBDF] border-t border-[#EFEBDF]">
                {wk.map((x) => <Entry key={x.id} c={x} client={c} onChanged={q.reload} />)}
              </ul>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
