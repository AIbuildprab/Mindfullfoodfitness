"use client";

import { useEffect, useState } from "react";
import { today } from "@/lib/data/dates";
import { equipmentFor, restLabel, safeUrl } from "@/lib/data/exercises";
import { db } from "@/lib/data/hooks";
import type { LogEntry, Workout, WorkoutLog } from "@/lib/data/types";
import { ErrorNote, Field, num, primaryBtn, Select } from "../light";
import { Sheet } from "../ClientShell";

type Done = () => void;

function useSubmit(onDone: Done) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function run(fn: () => PromiseLike<{ error: { message: string } | null }>) {
    setBusy(true);
    setErr(null);
    const r = await fn();
    setBusy(false);
    if (r.error) setErr("That did not save. Check your connection and try again.");
    else onDone();
  }
  return { busy, err, run };
}

export function MealSheet({ meId, day, onClose, onSaved }: { meId: string; day: string; onClose: () => void; onSaved: Done }) {
  const [slot, setSlot] = useState("Breakfast");
  const [description, setDescription] = useState("");
  const [kcal, setKcal] = useState("");
  const [p, setP] = useState("");
  const [c, setC] = useState("");
  const [f, setF] = useState("");
  const { busy, err, run } = useSubmit(() => {
    onSaved();
    onClose();
  });

  return (
    <Sheet title="Log a meal" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(() =>
            db().from("meals").insert({
              client_id: meId,
              day,
              slot,
              description: description.trim() || null,
              kcal: num(kcal) ?? 0,
              protein_g: num(p) ?? 0,
              carbs_g: num(c) ?? 0,
              fat_g: num(f) ?? 0,
            }),
          );
        }}
        className="space-y-4"
      >
        <Select label="Meal" value={slot} onChange={(e) => setSlot(e.target.value)}>
          {["Breakfast", "Lunch", "Dinner", "Snack"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        <Field label="What did you have?" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Chicken, rice, greens" />
        <Field label="Calories" inputMode="numeric" required value={kcal} onChange={(e) => setKcal(e.target.value)} />
        <div className="grid grid-cols-3 gap-3">
          <Field label="Protein g" inputMode="numeric" value={p} onChange={(e) => setP(e.target.value)} />
          <Field label="Carbs g" inputMode="numeric" value={c} onChange={(e) => setC(e.target.value)} />
          <Field label="Fat g" inputMode="numeric" value={f} onChange={(e) => setF(e.target.value)} />
        </div>
        {err ? <ErrorNote message={err} /> : null}
        <button className={`${primaryBtn} w-full`} disabled={busy || num(kcal) === null}>{busy ? "Saving" : "Save meal"}</button>
      </form>
    </Sheet>
  );
}

export function WorkoutSheet({ meId, workout, history = [], onClose, onSaved }: { meId: string; workout: Workout; history?: WorkoutLog[]; onClose: () => void; onSaved: Done }) {
  const [entries, setEntries] = useState<LogEntry[]>(
    workout.exercises.map((e) => ({ name: e.name, sets: Array.from({ length: Math.max(1, e.sets) }, () => ({ weight: "", reps: "" })) })),
  );
  const [rest, setRest] = useState<number | null>(null);
  const done = !!workout.completed_at;
  const { busy, err, run } = useSubmit(() => {
    onSaved();
    onClose();
  });

  // Rest countdown: ticks once a second, buzzes at zero where the device allows it.
  useEffect(() => {
    if (rest === null) return;
    const t = setTimeout(() => {
      if (rest <= 1) {
        if (typeof navigator !== "undefined") navigator.vibrate?.(250);
        setRest(null);
      } else setRest(rest - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [rest]);

  const set = (i: number, j: number, k: "weight" | "reps", v: string) =>
    setEntries((es) => es.map((e, a) => (a !== i ? e : { ...e, sets: e.sets.map((s, b) => (b === j ? { ...s, [k]: v } : s)) })));

  /** The most recent logged sets for this exercise, so the client can beat last time. */
  const lastFor = (name: string) => {
    const key = name.trim().toLowerCase();
    for (const l of history) {
      const hit = l.entries.find((e) => e.name.trim().toLowerCase() === key);
      const sets = hit?.sets.filter((s) => s.weight || s.reps);
      if (sets?.length) return sets;
    }
    return null;
  };

  return (
    <Sheet title={workout.name} onClose={onClose}>
      {equipmentFor(workout.exercises.map((e) => e.name)).length ? <p className="mb-3 text-sm text-[#6B665C]">You will need: {equipmentFor(workout.exercises.map((e) => e.name)).join(", ")}</p> : null}
      {workout.notes ? <p className="mb-4 whitespace-pre-line rounded-2xl bg-[#F6F4EF] p-4 text-[15px] leading-relaxed">{workout.notes}</p> : null}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(async () => {
            const log = await db().from("workout_logs").insert({ client_id: meId, workout_id: workout.id, logged_on: today(), entries });
            if (log.error) return log;
            return db().from("workouts").update({ completed_at: new Date().toISOString() }).eq("id", workout.id);
          });
        }}
        className="space-y-5"
      >
        {workout.exercises.length === 0 ? <p className="text-sm text-[#6B665C]">No exercises listed. Paul will add them.</p> : null}
        {workout.exercises.map((ex, i) => {
          const last = lastFor(ex.name);
          const linked = !!ex.link && i > 0;
          return (
            <fieldset key={ex.name + i} className={`min-w-0 ${linked ? "rounded-2xl bg-[#FDFAEC] p-3" : ""}`}>
              <legend className="mb-1 flex w-full items-baseline justify-between gap-3 text-[15px] font-bold">
                <span>{ex.name}{linked ? <span className="ml-2 rounded-full bg-[#F6EFD0] px-2 py-0.5 align-middle text-[11px] font-bold text-[#6B5A1F]">{ex.link === "circuit" ? "Circuit" : "Superset"}</span> : null}</span>
                <span className="shrink-0 text-sm font-normal text-[#6B665C]">{ex.sets} × {ex.reps}{ex.weight ? ` @ ${ex.weight} kg` : ""}</span>
              </legend>
              {ex.note ? <p className="mb-2 text-sm text-[#4A463E]">{ex.note}</p> : null}
              {safeUrl(ex.video) ? <a href={safeUrl(ex.video)!} target="_blank" rel="noopener noreferrer" className="mb-2 inline-block text-sm font-bold text-[#86712F] hover:underline">Watch demo</a> : null}
              {last ? <p className="mb-2 text-xs text-[#6B665C]">Last time: {last.map((s) => `${s.weight || "–"}×${s.reps || "–"}`).join("  ")}</p> : null}
              <div className="space-y-2">
                {entries[i].sets.map((s, j) => (
                  <div key={j} className="grid grid-cols-[28px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2">
                    <span className="text-sm font-bold text-[#6B665C]">{j + 1}</span>
                    <input aria-label={`${ex.name} set ${j + 1} weight in kg`} placeholder={last?.[j]?.weight || last?.[last.length - 1]?.weight || ex.weight || "kg"} inputMode="decimal" value={s.weight} onChange={(e) => set(i, j, "weight", e.target.value)} className="h-11 rounded-xl border border-[#D9D3C3] bg-[#FBFAF6] px-3 text-base outline-none focus:border-[#86712F]" />
                    <input aria-label={`${ex.name} set ${j + 1} reps`} placeholder={last?.[j]?.reps || "reps"} inputMode="numeric" value={s.reps} onChange={(e) => set(i, j, "reps", e.target.value)} className="h-11 rounded-xl border border-[#D9D3C3] bg-[#FBFAF6] px-3 text-base outline-none focus:border-[#86712F]" />
                  </div>
                ))}
              </div>
              {ex.rest_sec ? (
                <button type="button" onClick={() => setRest(ex.rest_sec ?? null)} className="mt-2 text-sm font-bold text-[#86712F] hover:underline">
                  Start rest {restLabel(ex.rest_sec)}
                </button>
              ) : null}
            </fieldset>
          );
        })}
        {err ? <ErrorNote message={err} /> : null}
        <div className="sticky bottom-0 -mx-1 space-y-2 bg-white/95 px-1 pb-1 pt-2 backdrop-blur">
          {rest !== null ? (
            <div role="timer" aria-live="off" className="flex items-center justify-between rounded-2xl bg-[#0B0B0C] px-4 py-3 text-white">
              <span className="text-sm font-semibold">Rest</span>
              <span className="text-xl font-extrabold tabular-nums">{restLabel(rest)}</span>
              <button type="button" onClick={() => setRest(null)} className="text-sm font-bold text-[#E4D18B]">Skip</button>
            </div>
          ) : null}
          <button className={`${primaryBtn} w-full`} disabled={busy}>{busy ? "Saving" : done ? "Save another log" : "Finish workout"}</button>
        </div>
      </form>
    </Sheet>
  );
}

export function MeasurementSheet({ meId, onClose, onSaved }: { meId: string; onClose: () => void; onSaved: Done }) {
  const [v, setV] = useState({ waist_cm: "", chest_cm: "", hips_cm: "", arm_cm: "", thigh_cm: "" });
  const { busy, err, run } = useSubmit(() => {
    onSaved();
    onClose();
  });
  const fields: [keyof typeof v, string][] = [
    ["waist_cm", "Waist (cm)"],
    ["chest_cm", "Chest (cm)"],
    ["hips_cm", "Hips (cm)"],
    ["arm_cm", "Arm (cm)"],
    ["thigh_cm", "Thigh (cm)"],
  ];
  return (
    <Sheet title="Body measurements" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(() =>
            db().from("measurements").upsert(
              {
                client_id: meId,
                day: today(),
                waist_cm: num(v.waist_cm),
                chest_cm: num(v.chest_cm),
                hips_cm: num(v.hips_cm),
                arm_cm: num(v.arm_cm),
                thigh_cm: num(v.thigh_cm),
              },
              { onConflict: "client_id,day" },
            ),
          );
        }}
        className="space-y-4"
      >
        {fields.map(([k, label]) => (
          <Field key={k} label={label} inputMode="decimal" value={v[k]} onChange={(e) => setV((x) => ({ ...x, [k]: e.target.value }))} />
        ))}
        {err ? <ErrorNote message={err} /> : null}
        <button className={`${primaryBtn} w-full`} disabled={busy || Object.values(v).every((x) => !x)}>{busy ? "Saving" : "Save measurements"}</button>
      </form>
    </Sheet>
  );
}
