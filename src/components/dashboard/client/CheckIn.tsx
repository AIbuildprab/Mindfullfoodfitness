"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import {
  blankForm,
  clearDraft,
  formFromRow,
  isBlank,
  loggableDays,
  needsWhy,
  readDraft,
  sameForm,
  streakOf,
  toPayload,
  validate,
  writeDraft,
  type CheckinForm,
  type FieldErrors,
} from "@/lib/data/checkins";
import { addDays, dateOf, dayLong, dayNum, dayShort, today } from "@/lib/data/dates";
import { db, must, useQuery } from "@/lib/data/hooks";
import type { Adherence, Checkin } from "@/lib/data/types";
import { Sheet } from "../ClientShell";
import { ErrorNote, Loading, primaryBtn, softBtn } from "../light";

type Training = Adherence | "rest";

const ink = "border-[#0B0B0C] bg-[#0B0B0C] text-white";
const idle = "border-[#D9D3C3] bg-[#FBFAF6] text-[#0B0B0C] hover:border-[#86712F]";

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="border-t border-[#EFEBDF] pt-5">
      <h3 className="text-base font-extrabold tracking-tight">{title}</h3>
      {hint ? <p className="mt-0.5 text-sm text-[#6B665C]">{hint}</p> : null}
      <div className="mt-4 space-y-6">{children}</div>
    </section>
  );
}

/** A row of mutually exclusive buttons that behaves as a radio group: arrow keys move and select. */
function Radios<T extends string | number>({
  label,
  options,
  value,
  onChange,
  columns,
  footer,
}: {
  label: string;
  options: { value: T; label: string; aria?: string }[];
  value: T | null;
  onChange: (v: T | null) => void;
  columns: string;
  footer?: ReactNode;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const labelId = useId();
  const idx = options.findIndex((o) => o.value === value);

  function move(e: KeyboardEvent, to: number) {
    e.preventDefault();
    const next = (to + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  }
  function onKey(e: KeyboardEvent, i: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") move(e, i + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") move(e, i - 1);
    else if (e.key === "Home") move(e, 0);
    else if (e.key === "End") move(e, options.length - 1);
  }

  return (
    <div role="radiogroup" aria-labelledby={labelId}>
      <div className="flex items-baseline justify-between gap-3">
        <span id={labelId} className="text-sm font-bold text-[#4A463E]">{label}</span>
        {value !== null ? <button type="button" onClick={() => onChange(null)} className="text-xs font-bold text-[#86712F] hover:underline">Clear</button> : null}
      </div>
      <div className={`mt-2 grid gap-2 ${columns}`}>
        {options.map((o, i) => (
          <button
            key={String(o.value)}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            aria-label={o.aria ?? o.label}
            tabIndex={idx === -1 ? (i === 0 ? 0 : -1) : idx === i ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKey(e, i)}
            className={`h-11 rounded-xl border px-1 text-[15px] font-bold tabular-nums transition ${value === o.value ? ink : idle}`}
          >
            {o.label}
          </button>
        ))}
      </div>
      {footer}
    </div>
  );
}

const TEN = Array.from({ length: 10 }, (_, i) => ({ value: i + 1, label: String(i + 1) }));

function Scale({ label, low, high, value, onChange }: { label: string; low: string; high: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <Radios
      label={label}
      options={TEN.map((o) => ({ ...o, aria: `${o.value} out of 10` }))}
      value={value}
      onChange={onChange}
      columns="grid-cols-5 sm:grid-cols-10"
      footer={<div className="mt-1.5 flex justify-between text-xs text-[#6B665C]"><span>1 {low}</span><span>10 {high}</span></div>}
    />
  );
}

function Area({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  const near = value.length > 1800;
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
      {near ? <span className="mt-1 block text-right text-xs font-normal text-[#6B665C]">{value.length}/2000</span> : null}
    </label>
  );
}

function NumberInput({ label, unit, hint, error, value, onChange, mode }: { label: string; unit?: string; hint?: string; error?: string; value: string; onChange: (v: string) => void; mode: "decimal" | "numeric" }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-[#4A463E]">{label}{unit ? <span className="font-normal text-[#6B665C]"> ({unit})</span> : null}</label>
      <input
        id={id}
        inputMode={mode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className={`mt-1.5 h-12 w-full rounded-xl border bg-[#FBFAF6] px-4 text-base text-[#0B0B0C] outline-none focus:border-[#86712F] ${error ? "border-[#B3382C]" : "border-[#D9D3C3]"}`}
      />
      {error ? <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-[#8A2B20]">{error}</p> : hint ? <p id={`${id}-hint`} className="mt-1.5 text-xs text-[#6B665C]">{hint}</p> : null}
    </div>
  );
}

const yesNo: { value: Adherence; label: string }[] = [{ value: "yes", label: "Yes" }, { value: "mostly", label: "Mostly" }, { value: "no", label: "No" }];
const trainingOpts: { value: Training; label: string }[] = [...yesNo, { value: "rest", label: "Rest day" }];

function DayStrip({ today: t, day, done, onPick }: { today: string; day: string; done: Set<string>; onPick: (d: string) => void }) {
  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5" role="group" aria-label="Choose a day to log">
        {loggableDays(t).map((d) => {
          const on = d === day;
          const has = done.has(d);
          return (
            <button
              key={d}
              type="button"
              onClick={() => onPick(d)}
              aria-pressed={on}
              aria-label={`${dayLong(d)}${has ? ", logged" : ", not logged"}${d === t ? ", today" : ""}`}
              className={`flex min-h-[4.25rem] flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-2 transition ${on ? ink : "border-transparent hover:bg-[#F6F4EF]"}`}
            >
              <span className={`text-[11px] font-semibold ${on ? "text-white/80" : "text-[#6B665C]"}`}>{d === t ? "Today" : dayShort(d).slice(0, 3)}</span>
              <span className="text-base font-extrabold tabular-nums">{dayNum(d)}</span>
              <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${has ? (on ? "bg-[#E4D18B]" : "bg-[#86712F]") : "bg-transparent"}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function summary(f: CheckinForm) {
  const p = toPayload(f);
  return [
    p.weight_kg !== null && `${p.weight_kg} kg`,
    p.steps !== null && `${p.steps.toLocaleString("en-GB")} steps`,
    p.sleep_hours !== null && `${p.sleep_hours} h sleep`,
  ].filter(Boolean).join(" · ");
}

function Saved({ day, today: t, streak, form, onEdit, onBack }: { day: string; today: string; streak: number; form: CheckinForm; onEdit: () => void; onBack: () => void }) {
  const answered = Object.values(toPayload(form)).filter((v) => v !== null).length;
  return (
    <section className="py-4 text-center" role="status" aria-live="polite">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF5EC]" aria-hidden>
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#2F6B3F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
      </span>
      <h2 className="mt-4 text-2xl font-extrabold tracking-tight">{day === t ? "Check-in saved" : `Saved for ${dateOf(`${day}T12:00:00`)}`}</h2>
      <p className="mt-1.5 text-[15px] text-[#6B665C]">{answered} answer{answered === 1 ? "" : "s"} logged{summary(form) ? `: ${summary(form)}` : ""}.</p>
      {streak > 1 ? <p className="mt-3 text-sm font-bold text-[#86712F]">{streak}-day streak</p> : null}
      <p className="mx-auto mt-3 max-w-sm text-sm text-[#6B665C]">Paul reads every one. You can change your answers any time this week.</p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <button onClick={onBack} className={primaryBtn}>Back to Today</button>
        <button onClick={onEdit} className={softBtn}>Edit answers</button>
      </div>
    </section>
  );
}

export function CheckInForm({
  clientId,
  day,
  today: t,
  initial,
  existing,
  reviewedAt,
  lastWeight,
  streak,
  onSave,
  onBack,
  onChat,
}: {
  clientId: string;
  day: string;
  today: string;
  initial: CheckinForm;
  existing: boolean;
  reviewedAt: string | null;
  lastWeight: { kg: number; day: string } | null;
  streak: number;
  /** Resolves to an error message, or null when saved. */
  onSave: (f: CheckinForm) => Promise<string | null>;
  onBack: () => void;
  onChat?: () => void;
}) {
  const [f, setF] = useState<CheckinForm>(() => readDraft(clientId, day) ?? initial);
  const [draft, setDraft] = useState(() => {
    const d = readDraft(clientId, day);
    return Boolean(d && !sameForm(d, initial));
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const top = useRef<HTMLDivElement>(null);

  // After a failed submit, move focus to the first field with a problem once it has rendered as invalid.
  useEffect(() => {
    if (attempt > 0) document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [attempt]);

  // Keep a draft while there are unsaved changes; drop it once the form matches what is saved.
  useEffect(() => {
    if (state === "saved") return;
    if (sameForm(f, initial)) clearDraft(clientId, day);
    else writeDraft(clientId, day, f);
  }, [f, initial, clientId, day, state]);

  const set = <K extends keyof CheckinForm>(k: K, v: CheckinForm[K]) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (state === "error") setState("idle");
    if (errors[k as keyof FieldErrors]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function save(e: FormEvent) {
    e.preventDefault();
    const found = validate(f);
    setErrors(found);
    if (Object.keys(found).length) {
      setState("idle");
      setMessage("Fix the highlighted answers and try again.");
      setAttempt((n) => n + 1);
      return;
    }
    setMessage(null);
    setState("saving");
    const err = await onSave(f);
    if (err) {
      setState("error");
      setMessage(err);
      return;
    }
    clearDraft(clientId, day);
    setDraft(false);
    setState("saved");
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (state === "saved") {
    return (
      <div ref={top}>
        <Saved day={day} today={t} streak={streak} form={f} onBack={onBack} onEdit={() => setState("idle")} />
      </div>
    );
  }

  const blank = isBlank(f);
  const unchanged = existing && sameForm(f, initial);
  const why = needsWhy(f);

  return (
    <form onSubmit={save} className="space-y-5" noValidate>
      <div ref={top} />
      {reviewedAt ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EEF5EC] px-4 py-3 text-sm text-[#2F6B3F]">
          <span className="font-semibold">Paul has read this check-in.</span>
          {onChat ? <button type="button" onClick={onChat} className="font-bold underline">Open chat</button> : null}
        </div>
      ) : null}
      {draft ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F6F4EF] px-4 py-3 text-sm">
          <span className="font-semibold text-[#4A463E]">Restored your unsaved answers.</span>
          <button type="button" onClick={() => { setF(initial); setDraft(false); setErrors({}); }} className="font-bold text-[#86712F] hover:underline">Discard</button>
        </div>
      ) : null}

      <Section title="Numbers" hint="Skip anything you do not have.">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-3">
          <NumberInput label="Weight" unit="kg" mode="decimal" value={f.weight} onChange={(v) => set("weight", v)} error={errors.weight} hint={lastWeight ? `Last: ${lastWeight.kg} kg, ${dateOf(`${lastWeight.day}T12:00:00`)}` : undefined} />
          <NumberInput label="Steps" mode="numeric" value={f.steps} onChange={(v) => set("steps", v)} error={errors.steps} />
          <NumberInput label="Sleep" unit="hours" mode="decimal" value={f.sleep} onChange={(v) => set("sleep", v)} error={errors.sleep} />
        </div>
      </Section>

      <Section title="How you feel">
        <Scale label="Energy" low="drained" high="buzzing" value={f.energy} onChange={(v) => set("energy", v)} />
        <Scale label="Sleep quality" low="poor" high="great" value={f.sleepQuality} onChange={(v) => set("sleepQuality", v)} />
        <Scale label="Appetite" low="none" high="ravenous" value={f.appetite} onChange={(v) => set("appetite", v)} />
        <Scale label="Digestion" low="rough" high="smooth" value={f.digestion} onChange={(v) => set("digestion", v)} />
      </Section>

      <Section title="Your plan">
        <Radios label="Did you hit your nutrition targets?" options={yesNo} value={f.nutrition} onChange={(v) => set("nutrition", v)} columns="grid-cols-3" />
        <Radios label="Did you follow your training plan?" options={trainingOpts} value={f.training} onChange={(v) => set("training", v)} columns="grid-cols-2 sm:grid-cols-4" />
        {why ? <Area label="What got in the way? Be honest, it helps." value={f.adherenceNote} onChange={(v) => set("adherenceNote", v)} /> : null}
      </Section>

      <Section title="Looking back">
        <Scale label="How was your day overall?" low="rough" high="great" value={f.dayRating} onChange={(v) => set("dayRating", v)} />
        <Area label="One win today" value={f.win} onChange={(v) => set("win", v)} />
        <Area label="Anything that affected your routine? (stress, illness, travel)" value={f.disruption} onChange={(v) => set("disruption", v)} />
        <Area label="One thing you want support with" value={f.support} onChange={(v) => set("support", v)} />
        <Area label="Question for Paul" value={f.question} onChange={(v) => set("question", v)} />
      </Section>

      <div className="sticky bottom-0 -mx-6 -mb-6 border-t border-[#EFEBDF] bg-white/95 px-6 pb-5 pt-3 backdrop-blur">
        {message ? <div className="mb-3"><ErrorNote message={message} /></div> : null}
        <button className={`${primaryBtn} w-full`} disabled={state === "saving" || blank || unchanged}>
          {state === "saving" ? "Saving" : existing ? (unchanged ? "Saved" : "Update check-in") : "Save check-in"}
        </button>
      </div>
    </form>
  );
}

/** The popup itself: day picker, questions and pinned save. Takes its data as props so it is easy to test. */
export function CheckInDialog({
  meId,
  rows,
  loading,
  error,
  onReload,
  onSave,
  onClose,
  onChat,
}: {
  meId: string;
  rows: Checkin[];
  loading: boolean;
  error: string | null;
  onReload: () => void;
  onSave: (day: string, f: CheckinForm) => Promise<string | null>;
  onClose: () => void;
  onChat?: () => void;
}) {
  const t = today();
  const [day, setDay] = useState(t);

  const row = rows.find((c) => c.day === day) ?? null;
  const done = new Set(rows.map((c) => c.day));
  const streak = streakOf(done, t);
  const prior = [...rows].reverse().find((c) => c.day < day && c.weight_kg !== null);
  const lastWeight = prior ? { kg: Number(prior.weight_kg), day: prior.day } : null;

  return (
    <Sheet title="Daily check-in" subtitle={dayLong(day)} onClose={onClose} wide>
      {error ? <div className="mb-4"><ErrorNote message="Could not load your check-ins." onRetry={onReload} /></div> : null}

      <div className="mb-5 space-y-2">
        <DayStrip today={t} day={day} done={done} onPick={setDay} />
        <p className="px-1 text-sm text-[#6B665C]">{streak > 0 ? `${streak}-day streak. ` : ""}{done.has(day) ? "Logged. You can edit it." : day === t ? "Not logged yet. About a minute, answer what you can." : "Missed this one? You can still add it."}</p>
      </div>

      {loading && !error ? <Loading rows={5} /> : error ? null : (
        <CheckInForm
          key={day}
          clientId={meId}
          day={day}
          today={t}
          initial={row ? formFromRow(row) : blankForm}
          existing={Boolean(row)}
          reviewedAt={row?.reviewed_at ?? null}
          lastWeight={lastWeight}
          streak={streak}
          onSave={(f) => onSave(day, f)}
          onBack={onClose}
          onChat={onChat}
        />
      )}
    </Sheet>
  );
}

export function CheckIn({ meId, version, onBack, onChat, onSaved }: { meId: string; version: number; onBack: () => void; onChat?: () => void; onSaved: () => void }) {
  const t = today();
  const q = useQuery(async () => must(await db().from("checkins").select("*").eq("client_id", meId).gte("day", addDays(t, -60)).order("day")) as Checkin[], [meId, version]);

  async function onSave(day: string, f: CheckinForm) {
    const r = await db().from("checkins").upsert({ client_id: meId, day, ...toPayload(f) }, { onConflict: "client_id,day" });
    if (r.error) return "That did not save. Check your connection and try again; your answers are kept.";
    onSaved();
    return null;
  }

  return <CheckInDialog meId={meId} rows={q.data ?? []} loading={!q.data} error={q.error} onReload={q.reload} onSave={onSave} onClose={onBack} onChat={onChat} />;
}
