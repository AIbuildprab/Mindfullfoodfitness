"use client";

import { useEffect, useId, useState } from "react";
import { setCoachingTerm } from "@/lib/plan-store";

type Term = { months: number; label: string; price: string; priceLabel: string };

/** Segmented 3 / 6 month choice for the coaching card. The price follows the selected term. */
export function TermPicker({ terms }: { terms: readonly Term[] }) {
  const [active, setActive] = useState(0);
  const name = useId();
  const term = terms[active];

  useEffect(() => {
    setCoachingTerm(term.months === 6 ? "6-months" : "3-months");
  }, [term.months]);

  return (
    <div className="mt-4 text-center">
      <div
        role="radiogroup"
        aria-label="Coaching term"
        className="mx-auto inline-flex rounded-full bg-black/5 p-1"
      >
        {terms.map((item, index) => {
          const selected = index === active;
          return (
            <label
              key={item.months}
              className={`flex min-h-11 min-w-28 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep ${
                selected ? "bg-gold-deep text-white shadow-sm" : "text-neutral-700 hover:text-black"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={item.months}
                checked={selected}
                onChange={() => setActive(index)}
                className="sr-only"
              />
              {item.label}
            </label>
          );
        })}
      </div>
      <p className="mt-4 text-3xl font-black" aria-live="polite">
        {term.priceLabel}
      </p>
    </div>
  );
}
