// Check-in rules shared by the client form and the coach panel: field limits, validation, drafts and attention flags.

import { addDays } from "./dates";
import type { Adherence, Checkin } from "./types";

export type Training = Adherence | "rest";

export type CheckinForm = {
  weight: string;
  steps: string;
  sleep: string;
  sleepQuality: number | null;
  energy: number | null;
  appetite: number | null;
  digestion: number | null;
  dayRating: number | null;
  nutrition: Adherence | null;
  training: Training | null;
  adherenceNote: string;
  win: string;
  disruption: string;
  support: string;
  question: string;
};

export const blankForm: CheckinForm = {
  weight: "", steps: "", sleep: "", sleepQuality: null, energy: null, appetite: null, digestion: null, dayRating: null,
  nutrition: null, training: null, adherenceNote: "", win: "", disruption: "", support: "", question: "",
};

export const formFromRow = (c: Checkin): CheckinForm => ({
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

const trimmed = (v: string) => v.trim() || null;
const parseNum = (v: string) => (v.trim() === "" ? null : Number(v.trim().replace(",", ".")));

export function isBlank(f: CheckinForm) {
  return JSON.stringify(f) === JSON.stringify(blankForm);
}

/** True when two forms hold the same answers (ignores stray whitespace). */
export function sameForm(a: CheckinForm, b: CheckinForm) {
  return JSON.stringify(toPayload(a)) === JSON.stringify(toPayload(b));
}

/** The columns written to `checkins`, without client_id or day. */
export function toPayload(f: CheckinForm) {
  return {
    weight_kg: parseNum(f.weight),
    steps: parseNum(f.steps),
    sleep_hours: parseNum(f.sleep),
    sleep_quality: f.sleepQuality,
    energy: f.energy,
    appetite: f.appetite,
    digestion: f.digestion,
    day_rating: f.dayRating,
    nutrition_adherence: f.nutrition,
    training_adherence: f.training,
    // The note only makes sense when something slipped, so a stale one is not saved.
    adherence_note: needsWhy(f) ? trimmed(f.adherenceNote) : null,
    win: trimmed(f.win),
    disruption: trimmed(f.disruption),
    support_needed: trimmed(f.support),
    question: trimmed(f.question),
  };
}

export const needsWhy = (f: Pick<CheckinForm, "nutrition" | "training">) =>
  f.nutrition === "mostly" || f.nutrition === "no" || f.training === "mostly" || f.training === "no";

export type FieldErrors = Partial<Record<"weight" | "steps" | "sleep", string>>;

/** Matches the limits enforced by the database, so people see a reason instead of a failed save. */
export function validate(f: CheckinForm): FieldErrors {
  const errors: FieldErrors = {};
  const w = parseNum(f.weight);
  if (w !== null && (Number.isNaN(w) || w < 20 || w > 400)) errors.weight = "Enter your weight in kg, between 20 and 400.";
  const s = parseNum(f.steps);
  if (s !== null && (Number.isNaN(s) || !Number.isInteger(s) || s < 0 || s > 200000)) errors.steps = "Enter whole steps, between 0 and 200,000.";
  const h = parseNum(f.sleep);
  if (h !== null && (Number.isNaN(h) || h < 0 || h > 24)) errors.sleep = "Enter hours slept, between 0 and 24.";
  return errors;
}

/** Days that can be logged: today and the six before it. The database allows a little more. */
export const loggableDays = (today: string) => Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));

// ---------------------------------------------------------------- drafts
// A half-finished check-in survives a closed tab or a dropped connection.

const draftKey = (clientId: string, day: string) => `checkin-draft:${clientId}:${day}`;

export function readDraft(clientId: string, day: string): CheckinForm | null {
  try {
    const raw = window.localStorage.getItem(draftKey(clientId, day));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CheckinForm>;
    return { ...blankForm, ...parsed };
  } catch {
    return null;
  }
}

export function writeDraft(clientId: string, day: string, f: CheckinForm) {
  try {
    window.localStorage.setItem(draftKey(clientId, day), JSON.stringify(f));
  } catch {
    // Storage full or blocked: drafts are a convenience, never a blocker.
  }
}

export function clearDraft(clientId: string, day: string) {
  try {
    window.localStorage.removeItem(draftKey(clientId, day));
  } catch {
    // ignore
  }
}

// ---------------------------------------------------------------- streaks
export function streakOf(days: Set<string>, today: string) {
  let n = 0;
  for (let d = days.has(today) ? today : addDays(today, -1); days.has(d); d = addDays(d, -1)) n++;
  return n;
}

// ---------------------------------------------------------------- coach side
const nums = (xs: (number | null | undefined)[]) => xs.filter((x): x is number => typeof x === "number").map(Number);
export const mean = (xs: (number | null | undefined)[]) => {
  const v = nums(xs);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};

/** A check-in with a question or a support request is waiting on the coach until reviewed. */
export const needsReply = (c: Checkin) => !c.reviewed_at && Boolean(c.question?.trim() || c.support_needed?.trim());

export type Flag = { id: string; label: string };

/** Things worth a coach's attention in the last seven days. Needs at least three readings before it speaks up. */
export function attentionFlags(rows: Checkin[], today: string): Flag[] {
  const from = addDays(today, -6);
  const wk = rows.filter((r) => r.day >= from && r.day <= today).sort((a, b) => a.day.localeCompare(b.day));
  if (!rows.length) return [];
  const flags: Flag[] = [];

  if (wk.length < 4) flags.push({ id: "few", label: wk.length === 0 ? "No check-ins this week" : `Only ${wk.length} check-in${wk.length === 1 ? "" : "s"} this week` });

  const sleep = nums(wk.map((r) => r.sleep_hours));
  if (sleep.length >= 3) {
    const m = mean(sleep)!;
    if (m < 6) flags.push({ id: "sleep", label: `Sleep averaging ${m.toFixed(1)} h` });
  }
  const energy = nums(wk.map((r) => r.energy));
  if (energy.length >= 3) {
    const m = mean(energy)!;
    if (m <= 4) flags.push({ id: "energy", label: `Low energy (avg ${m.toFixed(1)}/10)` });
  }
  const slipped = wk.filter((r) => r.nutrition_adherence === "no" || r.nutrition_adherence === "mostly").length;
  if (slipped >= 4) flags.push({ id: "food", label: `Off the nutrition plan ${slipped} days` });
  const missed = wk.filter((r) => r.training_adherence === "no").length;
  if (missed >= 2) flags.push({ id: "train", label: `Missed training ${missed} days` });

  const weights = wk.filter((r) => r.weight_kg !== null).map((r) => Number(r.weight_kg));
  if (weights.length >= 2) {
    const d = weights[weights.length - 1] - weights[0];
    if (Math.abs(d) >= 1.5) flags.push({ id: "weight", label: `Weight ${d > 0 ? "up" : "down"} ${Math.abs(d).toFixed(1)} kg this week` });
  }
  return flags;
}
