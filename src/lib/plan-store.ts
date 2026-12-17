import { useSyncExternalStore } from "react";
import { planMessages, type PlanId } from "@/lib/content";

/**
 * Tiny shared store that links the page to the contact form: a button says which plan the visitor
 * is asking about (and optionally what to say), the form shows it selected with the message filled in.
 */
type Billing = "yearly" | "monthly";
type State = {
  plan: PlanId | null;
  prefill: string | null;
  nonce: number;
  /** How Ultimate is paid. Yearly is the default, and the full offer. */
  billing: Billing;
};

const initial: State = { plan: null, prefill: null, nonce: 0, billing: "yearly" };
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

/** Pick a plan (from the form's own pills or a link). Fills in that plan's opening message. */
export function selectPlan(plan: PlanId | null, message?: string) {
  update({ plan, prefill: plan ? (message ?? planMessages[plan]) : null });
}

/** Choose a plan from a button on the page, then take the visitor to the form. */
export function askAbout(plan: PlanId, message?: string) {
  update({ plan, prefill: message ?? planMessages[plan], nonce: state.nonce + 1 });
  const target = document.getElementById("contact");
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", "#contact");
}

export function setBilling(billing: Billing) {
  update({ billing });
}
