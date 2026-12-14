import { useSyncExternalStore } from "react";
import { planMessages, type PlanId } from "@/lib/content";

/**
 * Tiny shared store that links the page to the contact form: a button says which plan the visitor
 * is asking about (and optionally what to say), the form shows it selected with the message filled in.
 * `term` mirrors the coaching card's 3 or 6 month toggle so "Enquire" follows what the visitor is looking at.
 */
type State = { plan: PlanId | null; prefill: string | null; term: "3-months" | "6-months"; nonce: number };

const initial: State = { plan: null, prefill: null, term: "3-months", nonce: 0 };
let state = initial;
const listeners = new Set<() => void>();

function update(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePlanState() {
  return useSyncExternalStore(subscribe, () => state, () => initial);
}

export function setCoachingTerm(term: State["term"]) {
  if (state.term !== term) update({ term });
}

/** Pick a plan (from the form's own pills or a link). Fills in that plan's opening message. */
export function selectPlan(plan: PlanId | null, message?: string) {
  update({ plan, prefill: plan ? (message ?? planMessages[plan]) : null });
}

/** Choose a plan from a button on the page, then take the visitor to the form. */
export function askAbout(plan: PlanId | "coaching", message?: string) {
  const id = plan === "coaching" ? state.term : plan;
  update({ plan: id, prefill: message ?? planMessages[id], nonce: state.nonce + 1 });
  const target = document.getElementById("contact");
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", "#contact");
}
