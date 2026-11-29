"use client";

import { useState } from "react";
import { db, must, useQuery } from "@/lib/data/hooks";
import { EQUIPMENT, equipmentFor, estimateMinutes, MUSCLES, muscleOf, REST_OPTIONS, restLabel, searchExercises, type Muscle } from "@/lib/data/exercises";
import type { Exercise } from "@/lib/data/types";
import { softBtn } from "../light";
import { parseQuickAdd } from "./shared";

const input =
  "mt-1 h-11 w-full rounded-xl border border-[#D9D3C3] bg-[#FBFAF6] px-3 text-base font-normal text-[#0B0B0C] outline-none placeholder:text-[#8A8577] focus:border-[#86712F]";
const iconBtn =
  "flex h-9 w-9 items-center justify-center rounded-full text-[#4A463E] transition hover:bg-[#ECE7DA] disabled:pointer-events-none disabled:opacity-30";
const chip = (on: boolean) =>
  `h-8 shrink-0 rounded-full px-3 text-xs font-bold transition ${on ? "bg-[#0B0B0C] text-white" : "bg-[#EAE5D8] text-[#4A463E] hover:bg-[#E0D9C7]"}`;

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function ExercisePicker({ known, onPick, onClose }: { known: string[]; onPick: (name: string) => void; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [muscle, setMuscle] = useState<Muscle | "All">("All");
  const [equipment, setEquipment] = useState("All");
  const results = searchExercises(q, muscle, equipment);
  const typed = q.trim();
  const lower = typed.toLowerCase();
  const libNames = new Set(results.map((r) => r.name.toLowerCase()));
  // Names already used in saved workouts keep the coach's own wording, so they win over the built-in list.
  const mine = known.filter((n) => !libNames.has(n.toLowerCase()) && (!lower || n.toLowerCase().includes(lower))).slice(0, 30);
  const knownHit = known.find((n) => n.toLowerCase() === lower);
  const exact = !!knownHit || results.some((r) => r.name.toLowerCase() === lower);

  return (
    <div className="mt-3 rounded-2xl border border-[#D9D3C3] bg-[#FBFAF6] p-3">
      <div className="flex items-center gap-2">
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault(); // Enter adds the exercise; it must not submit the surrounding form
            const hit = results.find((r) => r.name.toLowerCase() === lower);
            const name = knownHit ?? hit?.name ?? (typed || mine[0] || results[0]?.name);
            if (name) {
              onPick(name);
              setQ("");
            }
          }}
          placeholder="Search exercises or type your own, then press Enter"
          aria-label="Search exercises"
          className={`${input} !mt-0 flex-1`}
        />
        <button type="button" onClick={onClose} className="h-11 shrink-0 px-2 text-sm font-bold text-[#86712F] hover:underline">Done</button>
      </div>
      <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filter by muscle">
        {(["All", ...MUSCLES] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMuscle(m)} aria-pressed={muscle === m} className={chip(muscle === m)}>{m}</button>
        ))}
      </div>
      <div className="mt-1 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filter by equipment">
        {["All", ...EQUIPMENT].map((m) => (
          <button key={m} type="button" onClick={() => setEquipment(m)} aria-pressed={equipment === m} className={chip(equipment === m)}>{m === "All" ? "Any equipment" : m}</button>
        ))}
      </div>
      <ul className="mt-2 max-h-64 divide-y divide-[#EFEBDF] overflow-y-auto rounded-xl bg-white">
        {typed && !exact ? (
          <li>
            <button type="button" onClick={() => { onPick(typed); setQ(""); }} className="flex min-h-12 w-full items-center justify-between gap-3 px-3 py-2 text-left hover:bg-[#F6F4EF]">
              <span className="text-[15px] font-bold">Add “{typed}”</span>
              <span className="text-xs font-semibold text-[#86712F]">Custom</span>
            </button>
          </li>
        ) : null}
        {mine.map((n) => (
          <li key={"mine-" + n}>
            <button type="button" onClick={() => { onPick(n); setQ(""); }} className="flex min-h-12 w-full items-center justify-between gap-3 px-3 py-2 text-left hover:bg-[#F6F4EF]">
              <span className="text-[15px] font-semibold">{n}</span>
              <span className="shrink-0 text-xs font-semibold text-[#86712F]">Your exercise</span>
            </button>
          </li>
        ))}
        {results.slice(0, 60).map((r) => (
          <li key={r.name}>
            <button type="button" onClick={() => { onPick(r.name); setQ(""); }} className="flex min-h-12 w-full items-center justify-between gap-3 px-3 py-2 text-left hover:bg-[#F6F4EF]">
              <span className="text-[15px] font-semibold">{r.name}</span>
              <span className="shrink-0 text-xs text-[#6B665C]">{r.muscle} · {r.equipment}</span>
            </button>
          </li>
        ))}
        {results.length === 0 && mine.length === 0 && !typed ? <li className="px-3 py-4 text-sm text-[#6B665C]">Nothing matches those filters.</li> : null}
      </ul>
    </div>
  );
}

/** Index of the exercise that starts the group containing i. */
const headOf = (v: Exercise[], i: number) => {
  let h = i;
  while (h > 0 && v[h].link) h--;
  return h;
};

/** Grouped exercises share their head's set count. */
const sync = (arr: Exercise[]): Exercise[] => {
  if (arr[0]) arr = [{ ...arr[0], link: undefined }, ...arr.slice(1)];
  let head = 0;
  return arr.map((e, i) => {
    if (e.link) return { ...e, sets: arr[head].sets };
    head = i;
    return e;
  });
};

/** Structured exercise editor: groups (superset, circuit), sets x reps, target weight, rest, notes and demo links. */
export function WorkoutBuilder({ value, onChange }: { value: Exercise[]; onChange: (v: Exercise[]) => void }) {
  const [picking, setPicking] = useState(value.length === 0);
  const [quick, setQuick] = useState(false);
  const [quickText, setQuickText] = useState("");
  const known = useQuery(async () => {
    const rows = must(await db().from("workout_templates").select("exercises").limit(300)) as { exercises: Exercise[] }[];
    const count = new Map<string, number>();
    for (const r of rows) for (const e of r.exercises ?? []) count.set(e.name, (count.get(e.name) ?? 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([n]) => n);
  }, []);

  const patch = (i: number, p: Partial<Exercise>) => onChange(value.map((e, a) => (a === i ? { ...e, ...p } : e)));
  const setSets = (i: number, n: number) => {
    const h = headOf(value, i);
    onChange(value.map((e, a) => (headOf(value, a) === h ? { ...e, sets: n } : e)));
  };
  const setLink = (i: number, link: Exercise["link"]) => onChange(sync(value.map((e, a) => (a === i ? { ...e, link } : e))));
  const remove = (i: number) => onChange(sync(value.filter((_, a) => a !== i)));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(sync(next));
  };
  const addQuick = () => {
    const rows = parseQuickAdd(quickText).map((e) => ({ ...e, muscle: muscleOf(e.name) }));
    if (!rows.length) return;
    onChange(sync([...value, ...rows]));
    setQuickText("");
    setQuick(false);
  };
  const add = (name: string) => {
    const prev = value[value.length - 1];
    onChange([...value, { name, sets: prev?.sets ?? 3, reps: prev?.reps ?? "10", rest_sec: prev?.rest_sec ?? 90, muscle: muscleOf(name) }]);
  };

  // Grouped exercises are lettered A1, A2, B1, B2 by group; the rest keep their list position.
  const labels = value.reduce<{ group: number; within: number; out: (string | null)[] }>(
    (acc, e, i) => {
      const linked = !!e.link && i > 0;
      const head = !linked && !!value[i + 1]?.link;
      if (head) return { group: acc.group + 1, within: 1, out: [...acc.out, `${String.fromCharCode(65 + acc.group + 1)}1`] };
      if (linked) return { group: acc.group, within: acc.within + 1, out: [...acc.out, `${String.fromCharCode(65 + acc.group)}${acc.within + 1}`] };
      return { ...acc, out: [...acc.out, null] };
    },
    { group: -1, within: 0, out: [] },
  ).out;

  const equipment = equipmentFor(value.map((e) => e.name));
  const minutes = value.length ? estimateMinutes(value) : 0;

  return (
    <div>
      {value.length === 0 ? <p className="rounded-2xl bg-[#F6F4EF] p-4 text-sm text-[#6B665C]">No exercises yet. Search the library below, or type your own.</p> : null}
      <ol className="space-y-3">
        {value.map((e, i) => {
          const linked = !!e.link && i > 0;
          return (
            <li key={i} className={`rounded-2xl border p-3.5 ${linked ? "ml-4 border-[#E4D18B] bg-[#FDFAEC]" : "border-[#E3DDCC] bg-white"}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[15px] font-extrabold">
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#0B0B0C] px-1.5 text-xs text-white">{labels[i] ?? i + 1}</span>
                    <span className="truncate">{e.name}</span>
                    {linked ? <span className="shrink-0 rounded-full bg-[#F6EFD0] px-2 py-0.5 text-[11px] font-bold text-[#6B5A1F]">{e.link === "circuit" ? "Circuit" : "Superset"}</span> : null}
                  </p>
                  {e.muscle || muscleOf(e.name) ? <p className="mt-0.5 pl-8 text-xs text-[#6B665C]">{e.muscle ?? muscleOf(e.name)}</p> : null}
                </div>
                <div className="flex shrink-0 items-center">
                  <button type="button" className={iconBtn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${e.name} up`}><Icon d="m6 15 6-6 6 6" /></button>
                  <button type="button" className={iconBtn} onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label={`Move ${e.name} down`}><Icon d="m6 9 6 6 6-6" /></button>
                  <button type="button" className={iconBtn} onClick={() => remove(i)} aria-label={`Remove ${e.name}`}><Icon d="M6 6l12 12M18 6 6 18" /></button>
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <label className="text-xs font-bold text-[#4A463E]">{linked ? "Sets (shared)" : "Sets"}
                  <input className={input} inputMode="numeric" value={e.sets || ""} onChange={(ev) => setSets(i, Number(ev.target.value.replace(/\D/g, "")) || 0)} />
                </label>
                <label className="text-xs font-bold text-[#4A463E]">Reps or time
                  <input className={input} placeholder="8-10 or 30 sec" value={e.reps} onChange={(ev) => patch(i, { reps: ev.target.value })} />
                </label>
                <label className="text-xs font-bold text-[#4A463E]">Target kg
                  <input className={input} placeholder="Optional" value={e.weight ?? ""} onChange={(ev) => patch(i, { weight: ev.target.value })} />
                </label>
                <label className="text-xs font-bold text-[#4A463E]">Rest
                  <select className={input} value={e.rest_sec ?? 0} onChange={(ev) => patch(i, { rest_sec: Number(ev.target.value) })}>
                    {REST_OPTIONS.map((s) => <option key={s} value={s}>{s === 0 ? "None" : restLabel(s)}</option>)}
                    {e.rest_sec && !REST_OPTIONS.includes(e.rest_sec) ? <option value={e.rest_sec}>{restLabel(e.rest_sec)}</option> : null}
                  </select>
                </label>
              </div>

              <label className="mt-2.5 block text-xs font-bold text-[#4A463E]">Coaching note
                <input className={input} placeholder="Cue the client will see, e.g. pause on the chest" value={e.note ?? ""} onChange={(ev) => patch(i, { note: ev.target.value })} />
              </label>
              <label className="mt-2.5 block text-xs font-bold text-[#4A463E]">Demo video link
                <input className={input} inputMode="url" placeholder="https://… (optional)" value={e.video ?? ""} onChange={(ev) => patch(i, { video: ev.target.value })} />
              </label>

              {i > 0 ? (
                <label className="mt-2.5 flex items-center gap-2 text-xs font-bold text-[#4A463E]">
                  Group
                  <select value={e.link ?? ""} onChange={(ev) => setLink(i, (ev.target.value || undefined) as Exercise["link"])} className="h-9 rounded-lg border border-[#D9D3C3] bg-[#FBFAF6] px-2 text-sm font-normal outline-none focus:border-[#86712F]">
                    <option value="">Not grouped</option>
                    <option value="superset">Superset with the one above</option>
                    <option value="circuit">Circuit with the one above</option>
                  </select>
                </label>
              ) : null}
            </li>
          );
        })}
      </ol>

      {value.length ? (
        <p className="mt-3 text-xs text-[#6B665C]">
          About {minutes} min{equipment.length ? ` · ${equipment.join(", ")}` : ""}
        </p>
      ) : null}

      {picking ? (
        <ExercisePicker known={known.data ?? []} onPick={add} onClose={() => setPicking(false)} />
      ) : (
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => setPicking(true)} className={`${softBtn} flex-1`}>Add exercise</button>
          <button type="button" onClick={() => setQuick((q) => !q)} aria-expanded={quick} className={`${softBtn} flex-1`}>Quick add</button>
        </div>
      )}
      {quick || (picking && value.length === 0) ? (
        <div className="mt-3 rounded-2xl border border-[#D9D3C3] bg-[#FBFAF6] p-3">
          <label className="block text-xs font-bold text-[#4A463E]">Quick add, one exercise per line
            <textarea
              value={quickText}
              onChange={(e) => setQuickText(e.target.value)}
              rows={5}
              placeholder={"Back squat 4x6 @80 rest 2min\nCable curl 3x12 rest 60\n+ Triceps pushdown 3x12   (+ = superset with the line above)\n++ Kettlebell swing 4x30 sec   (++ = circuit)"}
              className="mt-1 w-full rounded-xl border border-[#D9D3C3] bg-white px-3 py-2.5 text-sm font-normal outline-none placeholder:text-[#8A8577] focus:border-[#86712F]"
            />
          </label>
          <button type="button" onClick={addQuick} disabled={!parseQuickAdd(quickText).length} className={`${softBtn} mt-2 w-full`}>
            Add {parseQuickAdd(quickText).length || ""} exercises
          </button>
        </div>
      ) : null}
    </div>
  );
}
