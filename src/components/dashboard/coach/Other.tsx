"use client";

import { useEffect, useState } from "react";
import { addDays, ago, dateOf, dayLong, iso, timeOf, today } from "@/lib/data/dates";
import { equipmentFor, estimateMinutes } from "@/lib/data/exercises";
import { db, must, useQuery } from "@/lib/data/hooks";
import { fullName, type ClientRow, type Exercise, type Invite, type Message, type NutritionTemplate, type Session, type WorkoutTemplate } from "@/lib/data/types";
import { Sheet } from "../ClientShell";
import { Thread } from "../Thread";
import { Avatar, BackIcon, card, EmptyCard, ErrorNote, Field, H, linkBtn, Loading, num, PageHead, primaryBtn, Select, softBtn, Tabs } from "../light";
import { AssignWorkoutSheet } from "./Clients";
import type { Nav } from "./Overview";
import { normalizeExercises, useClients } from "./shared";
import { WorkoutBuilder } from "./WorkoutBuilder";

/* ---------------------------------------------------------------- inbox */
export function Inbox({ meId, clientId, nav }: { meId: string; clientId: string; nav: Nav }) {
  const clients = useClients();
  const msgs = useQuery(async () => must(await db().from("messages").select("*").order("created_at", { ascending: false }).limit(300)) as Message[], []);
  const reload = msgs.reload;

  useEffect(() => {
    const s = db();
    const ch = s.channel("coach-inbox").on("postgres_changes", { event: "*", schema: "public", table: "messages" }, () => reload()).subscribe();
    return () => {
      s.removeChannel(ch);
    };
  }, [reload]);

  const list = clients.data ?? [];
  const last = new Map<string, Message>();
  const unread = new Map<string, number>();
  for (const m of msgs.data ?? []) {
    if (!last.has(m.client_id)) last.set(m.client_id, m);
    if (!m.read_at && m.sender_id === m.client_id) unread.set(m.client_id, (unread.get(m.client_id) ?? 0) + 1);
  }
  const sorted = [...list].sort((a, b) => (last.get(b.id)?.created_at ?? "").localeCompare(last.get(a.id)?.created_at ?? ""));
  const client = list.find((c) => c.id === clientId);

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden bg-white sm:rounded-3xl sm:shadow-[0_8px_24px_-12px_rgba(11,11,12,0.15)]">
      <div className={`w-full shrink-0 overflow-y-auto border-r border-[#EFEBDF] lg:w-[320px] ${client ? "hidden lg:block" : ""}`}>
        <h1 className="px-5 py-4 text-xl font-extrabold">Messages</h1>
        {clients.loading ? <div className="px-5"><Loading rows={4} /></div> : sorted.length === 0 ? <p className="px-5 text-sm text-[#6B665C]">No clients yet.</p> : (
          <ul>
            {sorted.map((c) => {
              const l = last.get(c.id);
              const n = unread.get(c.id) ?? 0;
              return (
                <li key={c.id}>
                  <button onClick={() => nav({ view: "messages", client: c.id })} className={`flex min-h-16 w-full items-center gap-3 px-5 text-left transition hover:bg-[#FBFAF6] ${clientId === c.id ? "bg-[#F6F4EF]" : ""}`}>
                    <Avatar name={fullName(c)} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-bold">{fullName(c)}</span>
                      <span className={`block truncate text-sm ${n ? "font-semibold text-[#0B0B0C]" : "text-[#6B665C]"}`}>{l ? l.body : "No messages yet"}</span>
                    </span>
                    {n ? <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D6453D] px-1.5 text-[11px] font-bold text-white">{n}</span> : l ? <span className="text-xs text-[#8A8577]">{ago(l.created_at).replace(" ago", "")}</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <div className={`min-w-0 flex-1 flex-col ${client ? "flex" : "hidden lg:flex"}`}>
        {client ? (
          <Thread key={client.id} clientId={client.id} meId={meId} title={fullName(client)} avatar={<Avatar name={fullName(client)} />} placeholder={`Reply to ${client.first_name ?? "client"}`} onBack={() => nav({ view: "messages" })} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-sm text-[#6B665C]">Select a conversation</div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- schedule */
export function Schedule() {
  const clients = useClients();
  const [date, setDate] = useState(addDays(today(), 1));
  const [time, setTime] = useState("09:00");
  const [mins, setMins] = useState("60");
  const [err, setErr] = useState<string | null>(null);
  const q = useQuery(async () => must(await db().from("sessions").select("*").gte("starts_at", new Date(Date.now() - 86400000).toISOString()).neq("status", "cancelled").order("starts_at").limit(120)) as Session[], []);
  const byId = new Map((clients.data ?? []).map((c) => [c.id, c]));

  async function addSlot(e: React.FormEvent) {
    e.preventDefault();
    const start = new Date(`${date}T${time}:00`);
    const end = new Date(start.getTime() + (num(mins) ?? 60) * 60000);
    const r = await db().from("sessions").insert({ starts_at: start.toISOString(), ends_at: end.toISOString() });
    setErr(r.error ? "Slot did not save." : null);
    q.reload();
  }
  async function setStatus(s: Session, status: Session["status"], clear = false) {
    const r = await db().from("sessions").update(clear ? { status, client_id: null } : { status }).eq("id", s.id);
    setErr(r.error ? "That change did not save." : null);
    q.reload();
  }
  async function remove(id: string) {
    await db().from("sessions").delete().eq("id", id);
    q.reload();
  }

  const grouped = (q.data ?? []).reduce<Record<string, Session[]>>((a, s) => {
    (a[iso(new Date(s.starts_at))] ||= []).push(s);
    return a;
  }, {});

  return (
    <>
      <PageHead title="Schedule" sub="Open slots, requests and booked sessions." />
      <form onSubmit={addSlot} className={`${card} mb-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[1fr_1fr_120px_auto] sm:items-end`}>
        <Field label="Date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
        <Field label="Start" type="time" required value={time} onChange={(e) => setTime(e.target.value)} />
        <Field label="Minutes" inputMode="numeric" value={mins} onChange={(e) => setMins(e.target.value)} />
        <button className={`${primaryBtn} !h-12`}>Add open slot</button>
      </form>
      {err ? <div className="mb-4"><ErrorNote message={err} /></div> : null}
      {q.error ? <ErrorNote message={q.error} onRetry={q.reload} /> : null}
      {q.loading ? <div className={card}><Loading rows={4} /></div> : Object.keys(grouped).length === 0 ? (
        <EmptyCard title="Nothing scheduled" text="Add open slots above so clients can book." />
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([k, ss]) => (
            <section key={k} className={card}>
              <H>{dayLong(k)}</H>
              <ul className="space-y-3">
                {ss.map((s) => {
                  const who = s.client_id ? byId.get(s.client_id) : null;
                  return (
                    <li key={s.id} className="flex flex-wrap items-center gap-3">
                      <span className="w-14 shrink-0 text-sm font-extrabold tabular-nums">{timeOf(s.starts_at)}</span>
                      <span className={`min-w-0 flex-1 rounded-2xl px-4 py-2.5 ${s.status === "open" ? "border border-dashed border-[#D9D3C3]" : "bg-[#F6F4EF]"}`}>
                        <span className="block text-[15px] font-bold">{who ? fullName(who) : "Open slot"}</span>
                        <span className="block text-sm text-[#6B665C]">{s.status === "requested" ? "Requested" : s.status === "confirmed" ? "Confirmed" : s.title}</span>
                      </span>
                      <span className="flex gap-2">
                        {s.status === "requested" ? <button onClick={() => setStatus(s, "confirmed")} className={primaryBtn}>Confirm</button> : null}
                        {s.status === "requested" || s.status === "confirmed" ? <button onClick={() => setStatus(s, "open", true)} className={softBtn}>Release</button> : null}
                        {s.status === "open" ? <button onClick={() => remove(s.id)} className={softBtn}>Remove</button> : null}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------ templates */
function ClientPicker({ clients, value, onChange }: { clients: ClientRow[]; value: string; onChange: (v: string) => void }) {
  return (
    <Select label="Client" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Choose a client</option>
      {clients.map((c) => <option key={c.id} value={c.id}>{fullName(c)}</option>)}
    </Select>
  );
}

function WorkoutTemplateSheet({ template, duplicate, onClose, onSaved }: { template?: WorkoutTemplate; duplicate?: boolean; onClose: () => void; onSaved: () => void }) {
  const editing = !!template && !duplicate;
  const [name, setName] = useState(template ? (duplicate ? `${template.name} copy` : template.name) : "");
  const [desc, setDesc] = useState(template?.description ?? "");
  const [dur, setDur] = useState(template?.duration_min ? String(template.duration_min) : "");
  const [ex, setEx] = useState<Exercise[]>(template?.exercises ?? []);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  return (
    <Sheet title={editing ? "Edit workout template" : duplicate ? "Duplicate workout" : "New workout template"} onClose={onClose} wide>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const row = { name: name.trim(), description: desc.trim() || null, duration_min: num(dur) ?? (normalizeExercises(ex).length ? estimateMinutes(normalizeExercises(ex)) : null), exercises: normalizeExercises(ex) };
          const r = editing && template ? await db().from("workout_templates").update(row).eq("id", template.id) : await db().from("workout_templates").insert(row);
          setBusy(false);
          if (r.error) return setErr("Template did not save.");
          onSaved();
          onClose();
        }}
        className="space-y-4"
      >
        <Field label="Name" required value={name} onChange={(e) => setName(e.target.value)} />
        <label className="block text-sm font-bold text-[#4A463E]">Instructions
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} placeholder="Shown to the client above the exercises. Blank lines make paragraphs." className="mt-1.5 w-full rounded-xl border border-[#D9D3C3] bg-[#FBFAF6] px-4 py-3 text-base font-normal outline-none placeholder:text-[#8A8577] focus:border-[#86712F]" />
        </label>
        <Field label="Minutes" inputMode="numeric" placeholder={ex.length ? `About ${estimateMinutes(ex)}` : undefined} value={dur} onChange={(e) => setDur(e.target.value)} />
        <div>
          <p className="mb-2 text-sm font-bold text-[#4A463E]">Exercises</p>
          <WorkoutBuilder value={ex} onChange={setEx} />
        </div>
        {err ? <ErrorNote message={err} /> : null}
        <button className={`${primaryBtn} w-full`} disabled={busy || !name.trim()}>{busy ? "Saving" : "Save template"}</button>
      </form>
    </Sheet>
  );
}

function NutritionTemplateSheet({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [v, setV] = useState({ name: "", description: "", kcal: "", p: "", c: "", f: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  return (
    <Sheet title="New nutrition template" onClose={onClose}>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const r = await db().from("nutrition_templates").insert({ name: v.name.trim(), description: v.description.trim() || null, kcal: num(v.kcal), protein_g: num(v.p), carbs_g: num(v.c), fat_g: num(v.f) });
          setBusy(false);
          if (r.error) return setErr("Template did not save.");
          onSaved();
          onClose();
        }}
        className="space-y-4"
      >
        <Field label="Name" required value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} />
        <Field label="Description" value={v.description} onChange={(e) => setV({ ...v, description: e.target.value })} />
        <Field label="Calories" inputMode="numeric" value={v.kcal} onChange={(e) => setV({ ...v, kcal: e.target.value })} />
        <div className="grid grid-cols-3 gap-3">
          <Field label="Protein g" inputMode="numeric" value={v.p} onChange={(e) => setV({ ...v, p: e.target.value })} />
          <Field label="Carbs g" inputMode="numeric" value={v.c} onChange={(e) => setV({ ...v, c: e.target.value })} />
          <Field label="Fat g" inputMode="numeric" value={v.f} onChange={(e) => setV({ ...v, f: e.target.value })} />
        </div>
        {err ? <ErrorNote message={err} /> : null}
        <button className={`${primaryBtn} w-full`} disabled={busy || !v.name.trim()}>{busy ? "Saving" : "Save template"}</button>
      </form>
    </Sheet>
  );
}

function AssignNutritionSheet({ t, clients, onClose }: { t: NutritionTemplate; clients: ClientRow[]; onClose: () => void }) {
  const [cid, setCid] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  return (
    <Sheet title={`Assign ${t.name}`} onClose={onClose}>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const r = await db().from("client_details").update({ kcal_target: t.kcal, protein_target: t.protein_g, carbs_target: t.carbs_g, fat_target: t.fat_g, updated_at: new Date().toISOString() }).eq("client_id", cid);
          setBusy(false);
          if (r.error) return setErr("Could not assign targets.");
          onClose();
        }}
        className="space-y-4"
      >
        <p className="text-sm text-[#6B665C]">This sets the client’s daily targets to {t.kcal ?? "–"} kcal, {t.protein_g ?? "–"}P / {t.carbs_g ?? "–"}C / {t.fat_g ?? "–"}F.</p>
        <ClientPicker clients={clients} value={cid} onChange={setCid} />
        {err ? <ErrorNote message={err} /> : null}
        <button className={`${primaryBtn} w-full`} disabled={busy || !cid}>{busy ? "Saving" : "Assign targets"}</button>
      </form>
    </Sheet>
  );
}

function PickClientSheet({ clients, t, onClose }: { clients: ClientRow[]; t: WorkoutTemplate; onClose: () => void }) {
  const [cid, setCid] = useState("");
  if (cid) return <AssignWorkoutSheet clientId={cid} template={t} onClose={onClose} onSaved={() => undefined} />;
  return (
    <Sheet title={`Assign ${t.name}`} onClose={onClose}>
      <div className="space-y-4">
        <ClientPicker clients={clients} value={cid} onChange={setCid} />
      </div>
    </Sheet>
  );
}

/** Splits a flat exercise list into display groups: a head plus any exercises linked to it. */
function groupExercises(ex: Exercise[]): Exercise[][] {
  const out: Exercise[][] = [];
  for (const e of ex) {
    if (e.link && out.length) out[out.length - 1].push(e);
    else out.push([e]);
  }
  return out;
}

const restText = (s?: number) => (s ? `rest ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "");

function WorkoutDetail({ t, onBack, onEdit, onCopy, onAssign, onDelete }: { t: WorkoutTemplate; onBack: () => void; onEdit: () => void; onCopy: () => void; onAssign: () => void; onDelete: () => void }) {
  const [confirm, setConfirm] = useState(false);
  const ex = t.exercises ?? [];
  const groups = groupExercises(ex);
  const mins = t.duration_min ?? (ex.length ? estimateMinutes(ex) : null);
  const gear = equipmentFor(ex.map((e) => e.name));
  const stats = [`${ex.length} exercise${ex.length === 1 ? "" : "s"}`, mins ? `${mins} min` : null, ...gear].filter(Boolean) as string[];

  return (
    <article className={`${card} lg:max-h-[calc(100dvh-14rem)] lg:overflow-y-auto`}>
      <button onClick={onBack} className="mb-4 inline-flex items-center gap-1 text-sm font-bold text-[#86712F] hover:underline lg:hidden">
        <BackIcon /> All workouts
      </button>
      <h2 className="text-2xl font-extrabold leading-tight tracking-tight">{t.name}</h2>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Summary">
        {stats.map((s) => <li key={s} className="rounded-full bg-[#F6F4EF] px-3 py-1 text-xs font-bold text-[#4A463E]">{s}</li>)}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button onClick={onAssign} className={primaryBtn}>Assign to client</button>
        <button onClick={onEdit} className={softBtn}>Edit</button>
        <button onClick={onCopy} className={softBtn}>Duplicate</button>
        <button onClick={() => (confirm ? onDelete() : setConfirm(true))} onBlur={() => setConfirm(false)} className={`${linkBtn} ml-1 ${confirm ? "!text-[#8A2B20]" : ""}`}>{confirm ? "Tap again to delete" : "Delete"}</button>
      </div>

      {t.description ? (
        <section className="mt-6">
          <h3 className="mb-1.5 text-sm font-extrabold uppercase tracking-wide text-[#6B665C]">Instructions</h3>
          <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#2B2820]">{t.description}</p>
        </section>
      ) : null}

      <section className="mt-6">
        <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-[#6B665C]">Exercises</h3>
        {groups.length === 0 ? <p className="text-[15px] text-[#6B665C]">No exercises yet. Use Edit to add some.</p> : (
          <ol className="space-y-3">
            {groups.map((g, i) => {
              const multi = g.length > 1;
              const circuit = g[1]?.link === "circuit";
              return (
                <li key={i} className={multi ? "rounded-2xl bg-[#FDFAEC] p-3 ring-1 ring-[#EFE3B5]" : "px-1"}>
                  {multi ? <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-[#6B5A1F]">{circuit ? "Circuit" : "Superset"} · {g[0].sets} {circuit ? "rounds" : "sets"}</p> : null}
                  <ul className="divide-y divide-[#EFEBDF]">
                    {g.map((e, j) => (
                      <li key={j} className="flex items-baseline justify-between gap-4 py-2">
                        <div className="min-w-0">
                          <p className="text-[15px] font-bold">{e.name}</p>
                          {e.note ? <p className="text-sm text-[#6B665C]">{e.note}</p> : null}
                        </div>
                        <p className="shrink-0 text-right text-sm tabular-nums text-[#4A463E]">
                          {multi ? e.reps : `${e.sets} × ${e.reps}`}
                          {e.weight ? ` · ${e.weight} kg` : ""}
                          {e.rest_sec ? <span className="block text-xs text-[#6B665C]">{restText(e.rest_sec)}</span> : null}
                        </p>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </article>
  );
}

/** Two-pane workout library: searchable list on the left, the selected workout laid out on the right. */
function WorkoutMaster({ items, search, onSearch, onEdit, onCopy, onAssign, onDelete }: { items: WorkoutTemplate[]; search: string; onSearch: (v: string) => void; onEdit: (t: WorkoutTemplate) => void; onCopy: (t: WorkoutTemplate) => void; onAssign: (t: WorkoutTemplate) => void; onDelete: (t: WorkoutTemplate) => void }) {
  const [selId, setSelId] = useState<string | null>(null);
  const needle = search.trim().toLowerCase();
  const shown = items.filter((t) => !needle || t.name.toLowerCase().includes(needle) || (t.description ?? "").toLowerCase().includes(needle));
  const picked = shown.find((t) => t.id === selId) ?? null;
  const detail = picked ?? shown[0] ?? null;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)]">
      <section className={`${card} !p-3 lg:max-h-[calc(100dvh-14rem)] lg:overflow-y-auto ${picked ? "hidden lg:block" : ""}`} aria-label="Workouts">
        <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder={`Search ${items.length} workouts`} aria-label="Search workouts" className="mb-2 h-11 w-full rounded-xl border border-[#D9D3C3] bg-[#FBFAF6] px-4 text-base outline-none placeholder:text-[#8A8577] focus:border-[#86712F]" />
        {shown.length === 0 ? <p className="px-2 py-6 text-center text-[15px] text-[#6B665C]">No workouts match that search.</p> : (
          <ul>
            {shown.map((t) => {
              const n = t.exercises?.length ?? 0;
              const mins = t.duration_min ?? (n ? estimateMinutes(t.exercises) : null);
              const on = detail?.id === t.id;
              return (
                <li key={t.id}>
                  <button onClick={() => setSelId(t.id)} aria-current={on ? "true" : undefined} className={`flex min-h-14 w-full flex-col justify-center rounded-xl px-3 py-2 text-left transition ${on ? "lg:bg-[#F6F4EF]" : "hover:bg-[#FBFAF6]"}`}>
                    <span className="text-[15px] font-bold leading-snug">{t.name}</span>
                    <span className="text-sm text-[#6B665C]">{n} exercise{n === 1 ? "" : "s"}{mins ? ` · ${mins} min` : ""}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <div className={picked ? "" : "hidden lg:block"}>
        {detail ? <WorkoutDetail key={detail.id} t={detail} onBack={() => setSelId(null)} onEdit={() => onEdit(detail)} onCopy={() => onCopy(detail)} onAssign={() => onAssign(detail)} onDelete={() => { setSelId(null); onDelete(detail); }} /> : null}
      </div>
    </div>
  );
}

export function Library({ kind }: { kind: "nutrition" | "workouts" }) {
  const clients = useClients();
  const [creating, setCreating] = useState(false);
  const [assignW, setAssignW] = useState<WorkoutTemplate | null>(null);
  const [assignN, setAssignN] = useState<NutritionTemplate | null>(null);
  const [editW, setEditW] = useState<WorkoutTemplate | null>(null);
  const [copyW, setCopyW] = useState<WorkoutTemplate | null>(null);
  const [search, setSearch] = useState("");
  const table = kind === "workouts" ? "workout_templates" : "nutrition_templates";
  const q = useQuery(async () => must(await db().from(table).select("*").order("created_at", { ascending: false })) as (WorkoutTemplate & NutritionTemplate)[], [kind]);
  const title = kind === "workouts" ? "Workout library" : "Nutrition library";
  const needle = search.trim().toLowerCase();
  const shown = (q.data ?? []).filter((t) => !needle || t.name.toLowerCase().includes(needle) || (t.description ?? "").toLowerCase().includes(needle));

  async function remove(id: string) {
    await db().from(table).delete().eq("id", id);
    q.reload();
  }

  return (
    <>
      <PageHead title={title} sub="Your coach-wide library." action={<span className="flex gap-2"><button onClick={() => setCreating(true)} className={primaryBtn}>New template</button></span>} />
      {q.error ? <ErrorNote message={q.error} onRetry={q.reload} /> : null}
      {kind === "nutrition" && (q.data ?? []).length > 4 ? (
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search templates" aria-label="Search templates" className="mb-4 h-12 w-full rounded-xl border border-[#D9D3C3] bg-white px-4 text-base outline-none placeholder:text-[#8A8577] focus:border-[#86712F]" />
      ) : null}
      {q.loading ? <div className={card}><Loading rows={3} /></div> : (q.data ?? []).length === 0 ? (
        <EmptyCard title="No templates yet" text="Create one, then assign it to any client." />
      ) : kind === "workouts" ? (
        <WorkoutMaster items={q.data ?? []} search={search} onSearch={setSearch} onEdit={setEditW} onCopy={(t) => setCopyW(t)} onAssign={setAssignW} onDelete={(t) => void remove(t.id)} />
      ) : shown.length === 0 ? (
        <EmptyCard title="No matches" text="Try a different search." />
      ) : (
        <ul className={`${card} divide-y divide-[#EFEBDF] !py-2`}>
          {shown.map((t) => (
            <li key={t.id} className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="text-[15px] font-bold">{t.name}</p>
                <p className="truncate text-sm text-[#6B665C]">
                  {`${t.kcal ?? "–"} kcal · ${t.protein_g ?? "–"}P / ${t.carbs_g ?? "–"}C / ${t.fat_g ?? "–"}F`}
                  {t.description ? ` · ${t.description}` : ""}
                </p>
              </div>
              <span className="flex gap-2">
                <button onClick={() => setAssignN(t)} className={softBtn}>Assign</button>
                <button onClick={() => remove(t.id)} className={linkBtn}>Delete</button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {creating && kind === "workouts" ? <WorkoutTemplateSheet onClose={() => setCreating(false)} onSaved={q.reload} /> : null}
      {copyW ? <WorkoutTemplateSheet template={copyW} duplicate onClose={() => setCopyW(null)} onSaved={q.reload} /> : null}
      {editW ? <WorkoutTemplateSheet template={editW} onClose={() => setEditW(null)} onSaved={q.reload} /> : null}
      {creating && kind === "nutrition" ? <NutritionTemplateSheet onClose={() => setCreating(false)} onSaved={q.reload} /> : null}
      {assignW ? <PickClientSheet clients={clients.data ?? []} t={assignW} onClose={() => setAssignW(null)} /> : null}
      {assignN ? <AssignNutritionSheet clients={clients.data ?? []} t={assignN} onClose={() => setAssignN(null)} /> : null}
    </>
  );
}

export function LibraryPage({ kind, onKind }: { kind: "nutrition" | "workouts"; onKind: (k: "nutrition" | "workouts") => void }) {
  return (
    <>
      <Tabs items={[{ id: "workouts", label: "Workouts" }, { id: "nutrition", label: "Nutrition" }]} value={kind} onChange={(k) => onKind(k as "nutrition" | "workouts")} />
      <Library kind={kind} />
    </>
  );
}

/* ---------------------------------------------------------- training log */
export function TrainingLog({ nav }: { nav: Nav }) {
  const clients = useClients();
  const logs = useQuery(async () => must(await db().from("workout_logs").select("client_id, logged_on").order("logged_on", { ascending: false }).limit(200)) as { client_id: string; logged_on: string }[], []);
  const last = new Map<string, string>();
  for (const l of logs.data ?? []) if (!last.has(l.client_id)) last.set(l.client_id, l.logged_on);
  return (
    <>
      <PageHead title="Training log" sub="Pick a client to view their log." />
      {clients.loading ? <div className={card}><Loading rows={4} /></div> : (clients.data ?? []).length === 0 ? (
        <EmptyCard title="No clients yet" />
      ) : (
        <ul className={`${card} divide-y divide-[#EFEBDF] !py-2`}>
          {clients.data!.map((c) => (
            <li key={c.id}>
              <button onClick={() => nav({ view: "clients", client: c.id, section: "workouts" })} className="flex min-h-16 w-full items-center gap-3 py-3 text-left">
                <Avatar name={fullName(c)} />
                <span className="flex-1 text-[15px] font-bold">{fullName(c)}</span>
                <span className="text-sm text-[#6B665C]">{last.has(c.id) ? `Last: ${dateOf(`${last.get(c.id)}T12:00:00`)}` : "Nothing logged"}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- invite */
export function InviteSheet({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const invites = useQuery(async () => must(await db().from("invites").select("*").order("created_at", { ascending: false }).limit(8)) as Invite[], [saved]);
  const link = typeof window === "undefined" ? "/signup" : `${window.location.origin}/signup`;

  return (
    <Sheet title="Invite client" onClose={onClose}>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setErr(null);
          const r = await db().from("invites").insert({ email: email.trim().toLowerCase(), first_name: name.trim() || null });
          setBusy(false);
          if (r.error) return setErr(r.error.code === "23505" ? "That email has already been invited." : "Invite did not save.");
          setName("");
          setEmail("");
          setSaved((s) => !s);
        }}
        className="space-y-4"
      >
        <Field label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Field label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        {err ? <ErrorNote message={err} /> : null}
        <button className={`${primaryBtn} w-full`} disabled={busy || !email.trim()}>{busy ? "Saving" : "Save invite"}</button>
      </form>
      <div className="mt-5 rounded-2xl bg-[#F6F4EF] p-4">
        <p className="text-sm text-[#4A463E]">Invites are recorded here and marked accepted when that email signs up. Send them the sign-up link yourself:</p>
        <div className="mt-3 flex gap-2">
          <input readOnly value={link} aria-label="Sign-up link" className="h-11 min-w-0 flex-1 rounded-full border border-[#D9D3C3] bg-white px-4 text-sm" />
          <button onClick={() => { void navigator.clipboard?.writeText(link).then(() => setCopied(true)); }} className={softBtn} type="button">{copied ? "Copied" : "Copy"}</button>
        </div>
      </div>
      {(invites.data ?? []).length ? (
        <ul className="mt-5 divide-y divide-[#EFEBDF]">
          {invites.data!.map((i) => (
            <li key={i.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="min-w-0 truncate font-semibold">{i.first_name ? `${i.first_name} · ` : ""}{i.email}</span>
              <span className={i.status === "accepted" ? "font-bold text-[#2F6B3F]" : "text-[#6B665C]"}>{i.status === "accepted" ? "Joined" : "Pending"}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </Sheet>
  );
}

