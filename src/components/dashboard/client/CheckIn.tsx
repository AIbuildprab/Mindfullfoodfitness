"use client";

import { useState, type ReactNode } from "react";
import { addDays, dayLong, dayNum, dayShort, today } from "@/lib/data/dates";
import { db, must, useQuery } from "@/lib/data/hooks";
import type { Adherence, Checkin } from "@/lib/data/types";
import { BackIcon, card, ErrorNote, Field, H, Loading, num, primaryBtn } from "../light";

type Trinary = Adherence;
type Training = Adherence | "rest";

type Form = {
  weight: string;
  steps: string;
  sleep: string;
  sleepQuality: number | null;
  energy: number | null;
  appetite: number | null;
  digestion: number | null;
  dayRating: number | null;
  nutrition: Trinary | null;
  training: Training | null;
  adherenceNote: string;
  win: string;
  disruption: string;
  support: string;
  question: string;
};

const blank: Form = {
  weight: "", steps: "", sleep: "", sleepQuality: null, energy: null, appetite: null, digestion: null, dayRating: null,
  nutrition: null, training: null, adherenceNote: "", win: "", disruption: "", support: "", question: "",
};

const fromRow = (c: Checkin): Form => ({
  weight: c.weight_kg?.toString() ?? "",
  steps: c.steps?.toString() ?? "",
  sleep: c.sleep_hours?.toString() ?? "",
  sleepQuality: c.sleep_quality,
  energy: c.energy,
  appetite: c.appetite,
  digestion: c.digestion,
  dayRating: c.day_rating,
  nutrition: c.nutrition_adherence,
  training: c.training_adherence,
  adherenceNote: c.adherence_note ?? "",
  win: c.win ?? "",
  disruption: c.disruption ?? "",
  support: c.support_needed ?? "",
  question: c.question ?? "",
});

const text = (v: string) => v.trim() || null;

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className={card}>
      <H>{title}</H>
      {hint ? <p className="-mt-2 mb-4 text-sm text-[#6B665C]">{hint}</p> : null}
      <div className="space-y-5">{children}</div>
    </section>
  );
}

/** 1-10 tap row. Tapping the chosen number again clears it. */
function Scale({ label, low, high, value, onChange }: { label: string; low: string; high: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-bold text-[#4A463E]">{label}</legend>
      <div className="mt-2 grid grid-cols-5 gap-2 sm:grid-cols-10">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={value === n}
            aria-label={`${label}: ${n} out of 10`}
            onClick={() => onChange(value === n ? null : n)}
            className={`h-11 rounded-xl border text-[15px] font-bold tabular-nums transition ${value === n ? "border-[#0B0B0C] bg-[#0B0B0C] text-white" : "border-[#D9D3C3] bg-[#FBFAF6] text-[#0B0B0C] hover:border-[#86712F]"}`}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-[#6B665C]"><span>1 {low}</span><span>10 {high}</span></div>
    </fieldset>
  );
}

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: { id: T; label: string }[]; value: T | null; onChange: (v: T | null) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-bold text-[#4A463E]">{label}</legend>
      <div className="mt-2 flex gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(value === o.id ? null : o.id)}
            className={`h-11 flex-1 rounded-xl border px-2 text-sm font-bold transition ${value === o.id ? "border-[#0B0B0C] bg-[#0B0B0C] text-white" : "border-[#D9D3C3] bg-[#FBFAF6] text-[#0B0B0C] hover:border-[#86712F]"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Area({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block text-sm font-bold text-[#4A463E]">
      {label}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        maxLength={2000}
        className="mt-1.5 w-full resize-y rounded-xl border border-[#D9D3C3] bg-[#FBFAF6] px-4 py-3 text-base font-normal text-[#0B0B0C] outline-none placeholder:text-[#8A8577] focus:border-[#86712F]"
      />
    </label>
  );
}

const yesNo: { id: Trinary; label: string }[] = [{ id: "yes", label: "Yes" }, { id: "mostly", label: "Mostly" }, { id: "no", label: "No" }];
const trainingOpts: { id: Training; label: string }[] = [...yesNo, { id: "rest", label: "Rest day" }];

function CheckInForm({ meId, initial, existing, streak, onSaved }: { meId: string; initial: Form; existing: boolean; streak: number; onSaved: () => void }) {
  const t = today();
  const [f, setF] = useState<Form>(initial);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (state !== "idle") setState("idle");
  };

  const empty = JSON.stringify(f) === JSON.stringify(blank);
  const needsWhy = f.nutrition === "mostly" || f.nutrition === "no";

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setState("saving");
    const r = await db().from("checkins").upsert(
      {
        client_id: meId,
        day: t,
        weight_kg: num(f.weight),
        steps: num(f.steps),
        sleep_hours: num(f.sleep),
        sleep_quality: f.sleepQuality,
        energy: f.energy,
        appetite: f.appetite,
        digestion: f.digestion,
        day_rating: f.dayRating,
        nutrition_adherence: f.nutrition,
        training_adherence: f.training,
        adherence_note: text(f.adherenceNote),
        win: text(f.win),
        disruption: text(f.disruption),
        support_needed: text(f.support),
        question: text(f.question),
      },
      { onConflict: "client_id,day" },
    );
    if (r.error) {
      setState("error");
      return;
    }
    setState("saved");
    onSaved();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
        <form onSubmit={save} className="space-y-4">
          <Section title="Body">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Weight (kg)" inputMode="decimal" value={f.weight} onChange={(e) => set("weight", e.target.value)} />
              <Field label="Steps" inputMode="numeric" value={f.steps} onChange={(e) => set("steps", e.target.value)} />
            </div>
          </Section>

          <Section title="Recovery">
            <Field label="Sleep last night (hours)" inputMode="decimal" value={f.sleep} onChange={(e) => set("sleep", e.target.value)} />
            <Scale label="Sleep quality" low="poor" high="great" value={f.sleepQuality} onChange={(v) => set("sleepQuality", v)} />
            <Scale label="Energy today" low="drained" high="buzzing" value={f.energy} onChange={(v) => set("energy", v)} />
          </Section>

          <Section title="Food">
            <Choice label="Did you hit your nutrition targets?" options={yesNo} value={f.nutrition} onChange={(v) => set("nutrition", v)} />
            {needsWhy ? <Area label="Be honest, what got in the way?" value={f.adherenceNote} onChange={(v) => set("adherenceNote", v)} /> : null}
            <Scale label="Appetite" low="none" high="ravenous" value={f.appetite} onChange={(v) => set("appetite", v)} />
            <Scale label="Digestion" low="rough" high="smooth" value={f.digestion} onChange={(v) => set("digestion", v)} />
          </Section>

          <Section title="Training">
            <Choice label="Did you follow your training plan?" options={trainingOpts} value={f.training} onChange={(v) => set("training", v)} />
          </Section>

          <Section title="Reflection">
            <Area label="One win today" value={f.win} onChange={(v) => set("win", v)} />
            <Area label="Anything that affected your routine? (stress, illness, travel)" value={f.disruption} onChange={(v) => set("disruption", v)} />
            <Area label="One thing you want support with" value={f.support} onChange={(v) => set("support", v)} />
            <Area label="Question for Paul" value={f.question} onChange={(v) => set("question", v)} />
            <Scale label="How was your day overall?" low="rough" high="great" value={f.dayRating} onChange={(v) => set("dayRating", v)} />
          </Section>

          {state === "error" ? <ErrorNote message="That did not save. Check your connection and try again." /> : null}
          {state === "saved" ? <p role="status" className="rounded-2xl bg-[#EEF5EC] px-4 py-3 text-sm font-semibold text-[#2F6B3F]">Saved. {streak}-day streak, nice work. You can edit this until midnight.</p> : null}
          <button className={`${primaryBtn} w-full`} disabled={state === "saving" || empty}>{state === "saving" ? "Saving" : existing ? "Update today’s check-in" : "Save check-in"}</button>
        </form>
  );
}

export function CheckIn({ meId, version, onBack, onSaved }: { meId: string; version: number; onBack: () => void; onSaved: () => void }) {
  const t = today();
  const q = useQuery(async () => must(await db().from("checkins").select("*").eq("client_id", meId).gte("day", addDays(t, -60)).order("day")) as Checkin[], [meId, version]);

  const rows = q.data ?? [];
  const todayRow = rows.find((c) => c.day === t);
  const days = new Set(rows.map((c) => c.day));
  let streak = 0;
  for (let d = days.has(t) ? t : addDays(t, -1); days.has(d); d = addDays(d, -1)) streak++;
  const week = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));

  return (
    <div className="mx-auto max-w-2xl">
      <button onClick={onBack} className="mb-3 inline-flex h-9 items-center gap-1 rounded-full pr-3 text-sm font-bold text-[#4A463E] hover:text-[#0B0B0C]"><BackIcon />Today</button>
      <div className="mb-6">
        <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-4xl">Daily check-in</h1>
        <p className="mt-1.5 text-[15px] text-[#6B665C]">{dayLong(t)}. About a minute. Answer what you can; Paul reads every one.</p>
      </div>

      {q.error ? <div className="mb-4"><ErrorNote message="Could not load your check-ins." onRetry={q.reload} /></div> : null}

      <div className={`${card} mb-4 flex items-center justify-between gap-4`}>
        <div className="flex gap-1.5" role="img" aria-label={`Check-ins over the last 7 days: ${week.filter((d) => days.has(d)).length} of 7`}>
          {week.map((d) => (
            <div key={d} className="flex flex-col items-center gap-1">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold tabular-nums ${days.has(d) ? "bg-[#86712F] text-white" : d === t ? "border-2 border-dashed border-[#86712F] text-[#86712F]" : "bg-[#EFEBDF] text-[#8A8577]"}`}>{dayNum(d)}</span>
              <span className="text-[11px] font-semibold text-[#6B665C]">{dayShort(d).slice(0, 2)}</span>
            </div>
          ))}
        </div>
        <p className="text-right text-sm font-bold">{streak}-day<br />streak</p>
      </div>

      {!q.data ? (q.error ? null : <div className={card}><Loading rows={5} /></div>) : (
        <CheckInForm meId={meId} initial={todayRow ? fromRow(todayRow) : blank} existing={Boolean(todayRow)} streak={streak} onSaved={onSaved} />
      )}
    </div>
  );
}
