import { db, must, useQuery } from "@/lib/data/hooks";
import type { ClientRow, Exercise } from "@/lib/data/types";

export function useClients() {
  return useQuery(async () => {
    const r = await db()
      .from("profiles")
      .select("id, first_name, last_name, phone, goal, client_details(*)")
      .eq("role", "client")
      .order("created_at");
    return must(r) as unknown as ClientRow[];
  }, []);
}

/** "Back squat 4x6" or "Back squat | 4 | 6-8", one exercise per line. */
export function parseExercises(text: string): Exercise[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      if (l.includes("|")) {
        const [name, sets, reps] = l.split("|").map((s) => s.trim());
        return { name, sets: Number(sets) || 3, reps: reps || "10" };
      }
      const m = l.match(/^(.*?)\s+(\d+)\s*[x×]\s*(.+)$/i);
      return m ? { name: m[1].trim(), sets: Number(m[2]), reps: m[3].trim() } : { name: l, sets: 3, reps: "10" };
    });
}

export const exercisesToText = (ex: Exercise[]) => ex.map((e) => `${e.name} ${e.sets}x${e.reps}`).join("\n");

/** Cleans builder output before saving: drops blank rows, fills defaults, and keeps grouped exercises on the head's set count. */
export function normalizeExercises(ex: Exercise[]): Exercise[] {
  const out = ex
    .filter((e) => e.name.trim())
    .map((e) => {
      const clean: Exercise = { name: e.name.trim(), sets: Math.max(1, e.sets || 1), reps: e.reps.trim() || "10" };
      if (e.weight?.trim()) clean.weight = e.weight.trim();
      if (e.rest_sec) clean.rest_sec = e.rest_sec;
      if (e.note?.trim()) clean.note = e.note.trim();
      if (e.muscle) clean.muscle = e.muscle;
      if (e.link) clean.link = e.link;
      if (e.video?.trim()) clean.video = e.video.trim();
      return clean;
    });
  if (out[0]) delete out[0].link;
  let head = 0;
  out.forEach((e, i) => {
    if (e.link) e.sets = out[head].sets;
    else head = i;
  });
  return out;
}

/** One-line description of an exercise for lists: "4 × 6-8 · 60 kg · rest 2:00". */
export function exerciseLine(e: Exercise): string {
  return [`${e.sets} × ${e.reps}`, e.weight ? `${e.weight} kg` : null, e.rest_sec ? `rest ${Math.floor(e.rest_sec / 60)}:${String(e.rest_sec % 60).padStart(2, "0")}` : null]
    .filter(Boolean)
    .join(" · ");
}

/**
 * Turns pasted lines into exercises. One exercise per line, for example:
 *   Back squat 4x6 @80 rest 2min
 *   Cable Kneeling Crunch 4x25 rest 90
 *   + Ab Crunch 3x20          (leading + groups it as a superset with the line above)
 *   ++ Kettlebell Swing 4x30 sec   (leading ++ groups it as a circuit)
 * Sets x reps, @ weight and rest are all optional; sets default to 3 and reps to 10.
 */
export function parseQuickAdd(text: string): Exercise[] {
  const out: Exercise[] = [];
  for (const raw of text.split("\n")) {
    let line = raw.trim();
    if (!line) continue;
    let link: Exercise["link"];
    const plus = line.match(/^(\+{1,2})\s*/);
    if (plus) {
      link = plus[1].length === 2 ? "circuit" : "superset";
      line = line.slice(plus[0].length);
    }
    let rest_sec: number | undefined;
    const rest = line.match(/\brest\s*(\d+(?:\.\d+)?)\s*(min|m|sec|s)?\b/i) ?? line.match(/\b(\d+)\s*(sec|s)\s*rest\b/i);
    if (rest) {
      const n = Number(rest[1]);
      const unit = (rest[2] ?? "").toLowerCase();
      rest_sec = unit.startsWith("m") || (!unit && n <= 10) ? Math.round(n * 60) : Math.round(n);
      line = line.replace(rest[0], " ");
    }
    let weight: string | undefined;
    const w = line.match(/@\s*([\w.\-]+)\s*(?:kg)?/i);
    if (w) {
      weight = w[1];
      line = line.replace(w[0], " ");
    }
    let sets = 3;
    let reps = "10";
    const sx = line.match(/(\d+)\s*[x×]\s*(\[[^\]]+\]|\d[\d\-–]*(?:\s*(?:sec(?:ond)?s?|min(?:ute)?s?|s|reps?|total|each(?:[\s-]+(?:leg|side|arm|way))?)\b)?|[A-Za-z][\w ]*?(?=$))/i);
    if (sx) {
      sets = Number(sx[1]);
      reps = sx[2].replace(/^\[|\]$/g, "").replace(/\s*reps?\b/i, "").replace(/(\d)-\s+/g, "$1 ").replace(/each-/i, "each ").trim() || "10";
      line = line.replace(sx[0], " ");
    }
    const name = line.replace(/[\s,;:–-]+$/g, "").replace(/\s{2,}/g, " ").trim();
    if (!name) continue;
    const e: Exercise = { name, sets, reps };
    if (rest_sec) e.rest_sec = rest_sec;
    if (weight) e.weight = weight;
    if (link && out.length) e.link = link;
    out.push(e);
  }
  return out;
}
