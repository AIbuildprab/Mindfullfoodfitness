"use client";

import { useState, type FormEvent } from "react";
import { attentionFlags, mean, needsReply, type Flag } from "@/lib/data/checkins";
import { addDays, dayLong, dayNum, dayShort, today, weekStart } from "@/lib/data/dates";
import { db, must, useQuery } from "@/lib/data/hooks";
import type { Checkin, ClientRow } from "@/lib/data/types";
import { card, EmptyCard, ErrorNote, H, Loading, primaryBtn, softBtn, Tabs, WeightLine } from "../light";

const fmt = (n: number | null, d = 1) => (n === null ? "–" : n.toFixed(d).replace(/\.0$/, ""));
const short = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

type ScoreKey = "energy" | "sleep_quality" | "appetite" | "digestion" | "day_rating";
const SCORES: { key: ScoreKey; label: string }[] = [
  { key: "energy", label: "Energy" },
  { key: "sleep_quality", label: "Sleep quality" },
  { key: "appetite", label: "Appetite" },
  { key: "digestion", label: "Digestion" },
  { key: "day_rating", label: "Day rating" },
];

const ADHERENCE: Record<string, { letter: string; word: string; bg: string; fg: string }> = {
  yes: { letter: "Y", word: "Yes", bg: "#D5E8D8", fg: "#1F5130" },
  mostly: { letter: "M", word: "Mostly", bg: "#F3E2B6", fg: "#6B4A0E" },
  no: { letter: "N", word: "No", bg: "#F2CBC5", fg: "#7C2519" },
  rest: { letter: "R", word: "Rest day", bg: "#E7E2D4", fg: "#4A463E" },
};

/** Darker gold means a higher score. Direction is not good or bad: high appetite is not a win. */
function scoreStyle(v: number) {
  const a = 0.14 + v * 0.08;
  return { backgroundColor: `rgba(134, 113, 47, ${a.toFixed(2)})`, color: a > 0.55 ? "#fff" : "#0B0B0C" };
}

// ---------------------------------------------------------------- overview
function Attention({ flags, waiting }: { flags: Flag[]; waiting: number }) {
  return (
    <section className={card} aria-label="Needs attention">
      <H>This week</H>
      {flags.length === 0 && waiting === 0 ? (
        <p className="text-[15px] text-[#2F6B3F]">Nothing stands out. Check-ins are coming in and the numbers look steady.</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {waiting ? <li className="rounded-full bg-[#F7E3C8] px-3 py-1.5 text-sm font-bold text-[#7A4A12]">{waiting} waiting for your reply</li> : null}
          {flags.map((f) => <li key={f.id} className="rounded-full bg-[#F2E9D2] px-3 py-1.5 text-sm font-bold text-[#5C4A12]">{f.label}</li>)}
        </ul>
      )}
    </section>
  );
}

function Heatmap({ rows, t }: { rows: Checkin[]; t: string }) {
  const days = Array.from({ length: 14 }, (_, i) => addDays(t, i - 13));
  const by = new Map(rows.map((r) => [r.day, r]));
  const weights = [...rows].filter((r) => r.weight_kg !== null && r.day >= addDays(t, -27)).sort((a, b) => a.day.localeCompare(b.day)).map((r) => Number(r.weight_kg));
  const last14 = days.map((d) => by.get(d)).filter((x): x is Checkin => Boolean(x));
  const stat = (label: string, value: string) => (
    <div><p className="text-lg font-extrabold tabular-nums tracking-tight">{value}</p><p className="text-xs font-semibold text-[#6B665C]">{label}</p></div>
  );
  const steps = mean(last14.map((r) => r.steps));
  const sleep = mean(last14.map((r) => r.sleep_hours));

  return (
    <section className={card} aria-label="Last 14 days">
      <H>Last 14 days</H>
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[34rem] border-separate border-spacing-[3px] text-center text-xs">
          <caption className="sr-only">Check-in scores for the last 14 days. A darker cell is a higher score.</caption>
          <thead>
            <tr>
              <td />
              {days.map((d) => (
                <th key={d} scope="col" className={`pb-1 font-semibold ${d === t ? "text-[#0B0B0C]" : "text-[#6B665C]"}`}>
                  <span aria-hidden>{dayShort(d).slice(0, 1)}<br />{dayNum(d)}</span>
                  <span className="sr-only">{dayLong(d)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SCORES.map(({ key, label }) => (
              <tr key={key}>
                <th scope="row" className="whitespace-nowrap pr-2 text-left text-xs font-semibold text-[#4A463E]">{label}</th>
                {days.map((d) => {
                  const v = by.get(d)?.[key] ?? null;
                  return v === null ? (
                    <td key={d} className="h-7 rounded-md bg-[#F6F4EF] text-[#B5AE9C]"><span aria-hidden>·</span><span className="sr-only">no answer</span></td>
                  ) : (
                    <td key={d} style={scoreStyle(v)} className="h-7 rounded-md font-bold tabular-nums">{v}<span className="sr-only"> out of 10</span></td>
                  );
                })}
              </tr>
            ))}
            {([["nutrition_adherence", "Nutrition"], ["training_adherence", "Training"]] as const).map(([key, label]) => (
              <tr key={key}>
                <th scope="row" className="whitespace-nowrap pr-2 text-left text-xs font-semibold text-[#4A463E]">{label}</th>
                {days.map((d) => {
                  const v = by.get(d)?.[key] ?? null;
                  const a = v ? ADHERENCE[v] : null;
                  return a ? (
                    <td key={d} style={{ backgroundColor: a.bg, color: a.fg }} className="h-7 rounded-md font-bold"><span aria-hidden>{a.letter}</span><span className="sr-only">{a.word}</span></td>
                  ) : (
                    <td key={d} className="h-7 rounded-md bg-[#F6F4EF] text-[#B5AE9C]"><span aria-hidden>·</span><span className="sr-only">no answer</span></td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-[#6B665C]">Scores are 1 to 10, darker is higher. Y yes, M mostly, N no, R rest day.</p>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stat("Check-ins", `${last14.length}/14`)}
        {stat("Avg steps", steps === null ? "–" : Math.round(steps).toLocaleString("en-GB"))}
        {stat("Avg sleep", sleep === null ? "–" : `${fmt(sleep)} h`)}
        {stat("Latest weight", weights.length ? `${fmt(weights[weights.length - 1])} kg` : "–")}
      </div>
      {weights.length > 1 ? <div className="mt-3"><WeightLine points={weights} label={`Weight over the last four weeks, ${weights.length} readings`} /></div> : null}
    </section>
  );
}

// ---------------------------------------------------------------- entries
function Answer({ label, text }: { label: string; text: string | null }) {
  if (!text?.trim()) return null;
  return (
    <div className="mt-2">
      <dt className="text-xs font-bold uppercase tracking-wide text-[#6B665C]">{label}</dt>
      <dd className="whitespace-pre-line text-[15px] leading-snug">{text}</dd>
    </div>
  );
}

function Entry({ c, client, onChanged }: { c: Checkin; client: ClientRow; onChanged: () => void }) {
  const [replying, setReplying] = useState(false);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const pending = needsReply(c);

  const numbers = [
    c.weight_kg !== null && `${c.weight_kg} kg`,
    c.steps !== null && `${c.steps.toLocaleString("en-GB")} steps`,
    c.sleep_hours !== null && `${c.sleep_hours} h sleep`,
  ].filter(Boolean).join(" · ");
  const scores = SCORES.filter((s) => c[s.key] !== null);

  async function setReviewed(on: boolean) {
    setBusy(true);
    setErr(null);
    const r = await db().from("checkins").update({ reviewed_at: on ? new Date().toISOString() : null }).eq("id", c.id);
    setBusy(false);
    if (r.error) setErr(on ? "Could not mark as reviewed." : "Could not undo that.");
    else onChanged();
  }

  async function send(e: FormEvent) {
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
    if (r.error) {
      setErr("Sent to their chat, but it could not be marked as reviewed. Use Mark reviewed.");
      setReplying(false);
      setBody("");
      return;
    }
    setReplying(false);
    setBody("");
    onChanged();
  }

  return (
    <li className="py-4">
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="text-[15px] font-bold">{dayLong(c.day)}</h4>
        {pending ? <span className="rounded-full bg-[#F7E3C8] px-2.5 py-0.5 text-xs font-bold text-[#7A4A12]">Needs reply</span> : null}
        {c.reviewed_at ? <span className="rounded-full bg-[#EEF5EC] px-2.5 py-0.5 text-xs font-bold text-[#2F6B3F]">Reviewed</span> : null}
      </div>
      {numbers ? <p className="mt-0.5 text-sm tabular-nums text-[#6B665C]">{numbers}</p> : null}
      {scores.length || c.nutrition_adherence || c.training_adherence ? (
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Scores">
          {scores.map((s) => <li key={s.key} className="rounded-full bg-[#F6F4EF] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#4A463E]">{s.label} {c[s.key]}/10</li>)}
          {c.nutrition_adherence ? <li className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ backgroundColor: ADHERENCE[c.nutrition_adherence].bg, color: ADHERENCE[c.nutrition_adherence].fg }}>Nutrition: {ADHERENCE[c.nutrition_adherence].word.toLowerCase()}</li> : null}
          {c.training_adherence ? <li className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ backgroundColor: ADHERENCE[c.training_adherence].bg, color: ADHERENCE[c.training_adherence].fg }}>Training: {ADHERENCE[c.training_adherence].word.toLowerCase()}</li> : null}
        </ul>
      ) : null}
      <dl>
        <Answer label="What got in the way" text={c.adherence_note} />
        <Answer label="Win" text={c.win} />
        <Answer label="Affected their routine" text={c.disruption} />
        <Answer label="Wants support with" text={c.support_needed} />
        <Answer label="Question" text={c.question} />
        <Answer label="Note" text={c.notes} />
      </dl>

      {!replying ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {!c.reviewed_at ? (
            <>
              <button onClick={() => setReplying(true)} className={pending ? `${primaryBtn} !h-10 !px-5` : `${softBtn} !h-10`}>Reply</button>
              <button onClick={() => setReviewed(true)} disabled={busy} className={`${softBtn} !h-10`}>Mark reviewed</button>
            </>
          ) : (
            <button onClick={() => setReviewed(false)} disabled={busy} className="text-sm font-bold text-[#86712F] hover:underline">Undo reviewed</button>
          )}
        </div>
      ) : (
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
      )}
      {err ? <div className="mt-2"><ErrorNote message={err} /></div> : null}
    </li>
  );
}

function WeekBlock({ k, rows, client, open, onToggle, onChanged }: { k: string; rows: Checkin[]; client: ClientRow; open: boolean; onToggle: () => void; onChanged: () => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const waiting = rows.filter(needsReply).length;
  // Routine entries can be cleared in one go; anything with a question stays until it is answered.
  const routine = rows.filter((r) => !r.reviewed_at && !needsReply(r));

  async function clearRoutine() {
    setBusy(true);
    setErr(null);
    const r = await db().from("checkins").update({ reviewed_at: new Date().toISOString() }).in("id", routine.map((x) => x.id));
    setBusy(false);
    if (r.error) setErr("Could not mark these as reviewed.");
    else onChanged();
  }

  const w = rows.filter((r) => r.weight_kg !== null).sort((a, b) => a.day.localeCompare(b.day));
  const delta = w.length > 1 ? Number(w[w.length - 1].weight_kg) - Number(w[0].weight_kg) : null;

  return (
    <section className={card} aria-label={`Week of ${short(k)}`}>
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-3 text-left">
        <span>
          <span className="block text-lg font-extrabold tracking-tight">Week of {short(k)}</span>
          <span className="block text-sm text-[#6B665C]">
            {rows.length}/7 check-ins
            {delta !== null ? ` · weight ${delta > 0 ? "+" : ""}${delta.toFixed(1)} kg` : ""}
            {waiting ? ` · ${waiting} need reply` : ""}
          </span>
        </span>
        <span className="text-sm font-bold text-[#86712F]">{open ? "Hide" : "Show"}</span>
      </button>
      {open ? (
        <>
          {routine.length > 1 ? (
            <button onClick={clearRoutine} disabled={busy} className="mt-3 text-sm font-bold text-[#86712F] hover:underline">{busy ? "Marking" : `Mark ${routine.length} routine check-ins reviewed`}</button>
          ) : null}
          {err ? <div className="mt-2"><ErrorNote message={err} /></div> : null}
          <ul className="mt-3 divide-y divide-[#EFEBDF] border-t border-[#EFEBDF]">
            {rows.map((x) => <Entry key={x.id} c={x} client={client} onChanged={onChanged} />)}
          </ul>
        </>
      ) : null}
    </section>
  );
}

// ---------------------------------------------------------------- panel
export function CheckinsView({ rows, client, onChanged }: { rows: Checkin[]; client: ClientRow; onChanged: () => void }) {
  const t = today();
  const [filter, setFilter] = useState<"all" | "reply">("all");
  const [open, setOpen] = useState<string | null>(null);

  const waiting = rows.filter(needsReply).length;
  const shown = filter === "reply" ? rows.filter(needsReply) : rows;

  const weeks = new Map<string, Checkin[]>();
  for (const r of shown) {
    const k = weekStart(r.day);
    weeks.set(k, [...(weeks.get(k) ?? []), r]);
  }
  const keys = [...weeks.keys()].sort().reverse();
  const current = open ?? keys[0];

  return (
    <div className="space-y-4">
      <Attention flags={attentionFlags(rows, t)} waiting={waiting} />
      <Heatmap rows={rows} t={t} />
      <div>
        <Tabs items={[{ id: "all", label: "All check-ins" }, { id: "reply", label: waiting ? `Needs reply (${waiting})` : "Needs reply" }]} value={filter} onChange={(v) => { setFilter(v as "all" | "reply"); setOpen(null); }} />
        {keys.length === 0 ? <EmptyCard title="Nothing waiting" text="Every question and support request has been answered." /> : (
          <div className="space-y-4">
            {keys.map((k) => (
              <WeekBlock key={k} k={k} rows={weeks.get(k)!} client={client} open={current === k} onToggle={() => setOpen(current === k ? "" : k)} onChanged={onChanged} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function CheckinsPanel({ c }: { c: ClientRow }) {
  const q = useQuery(
    async () => must(await db().from("checkins").select("*").eq("client_id", c.id).gte("day", addDays(today(), -84)).order("day", { ascending: false })) as Checkin[],
    [c.id],
  );
  if (q.loading) return <div className={card}><Loading rows={4} /></div>;
  if (q.error) return <ErrorNote message={q.error} onRetry={q.reload} />;
  const rows = q.data ?? [];
  if (!rows.length) return <EmptyCard title="No check-ins yet" text={`${c.first_name ?? "They"} has not logged a check-in.`} />;
  return <CheckinsView rows={rows} client={c} onChanged={q.reload} />;
}
