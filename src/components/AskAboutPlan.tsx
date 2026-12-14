"use client";

import type { ReactNode } from "react";
import type { PlanId } from "@/lib/content";
import { askAbout, usePlanState } from "@/lib/plan-store";

/** A link that opens the contact form with a plan already chosen. Falls back to a plain #contact link. */
export function AskAboutPlan({
  plan,
  message,
  className = "",
  children,
}: {
  plan: PlanId | "coaching";
  /** Overrides the plan's default opening message. */
  message?: string;
  className?: string;
  children?: ReactNode;
}) {
  const { term } = usePlanState();
  const label = plan === "coaching" ? `${term === "3-months" ? 3 : 6}-month` : null;

  return (
    <a
      href="#contact"
      onClick={(event) => {
        event.preventDefault();
        askAbout(plan, message);
      }}
      className={className}
    >
      {children ?? (
        <>
          Ask about the {label ?? "12-month"} package
          <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden>
            <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </>
      )}
    </a>
  );
}
