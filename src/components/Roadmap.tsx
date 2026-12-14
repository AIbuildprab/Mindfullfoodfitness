"use client";

import { useEffect, useRef, useState } from "react";
import { btnGold, SectionHeading } from "@/components/Brand";
import { packages, phases, roadmap } from "@/lib/content";

const transformation = packages.find((item) => item.id === "12-month");
const ONLY_SUFFIX = " (12-month only)";
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.6 14.7 8.8l6.7.6-5.1 4.4 1.6 6.5L12 17.8 6.1 20.3l1.6-6.5L2.6 9.4l6.7-.6L12 2.6Z" />
    </svg>
  );
}

function PhasePanel({ index }: { index: number }) {
  const phase = phases[index];
  const items = (phase.columns as readonly (readonly string[])[]).flat();

  return (
    <div>
      <p className="text-sm font-bold tracking-[0.14em] text-gold-deep uppercase">What’s inside {phase.tab}</p>
      <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {items.map((item) => {
          const perk = item.endsWith(ONLY_SUFFIX);
          const text = perk ? item.slice(0, -ONLY_SUFFIX.length) : item;
          return perk ? (
            <li
              key={item}
              className="sheen relative flex items-start gap-3 rounded-2xl bg-gradient-to-r from-gold/25 via-gold/10 to-gold/25 px-4 py-3 text-left ring-1 ring-gold/60"
            >
              <StarIcon className="mt-0.5 size-4 shrink-0 text-gold-deep" />
              <span>
                <strong className="block text-[15px] font-extrabold text-black">{text}</strong>
                <span className="text-xs font-semibold tracking-[0.12em] text-gold-deep uppercase">12-month package</span>
              </span>
            </li>
          ) : (
            <li key={item} className="flex gap-3 text-left text-[15px] leading-snug text-neutral-700">
              <span aria-hidden className="mt-0.5 text-gold-deep">
                ✓
              </span>
              {text}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Make the 12-month card pulse once after the page scrolls to it. */
function flashPackage() {
  const el = document.getElementById("package-12-month");
  if (!el) return;
  window.setTimeout(() => {
    el.classList.remove("pkg-flash");
    void el.offsetWidth;
    el.classList.add("pkg-flash");
  }, 700);
}

export function Roadmap() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading
        kicker="The Complete Transformation"
        lede="Four phases. One year. Tap a phase to see what’s inside."
        className="mx-auto max-w-2xl"
      >
        Your <span className="whitespace-nowrap">12-Month</span> <span className="text-gold">Roadmap</span>
      </SectionHeading>

      <ol className="mt-12 grid gap-2 lg:grid-cols-4 lg:gap-6">
        {roadmap.map((step, i) => {
          const selected = i === active;
          const last = i === roadmap.length - 1;
          const delay = { transitionDelay: inView ? `${i * 420}ms` : "0ms" };
          return (
            <li key={step.title} className="relative">
              {last ? null : (
                <>
                  <span aria-hidden className="absolute top-8 left-8 h-[calc(100%+0.5rem)] w-0.5 -translate-x-1/2 bg-gold/25 lg:hidden">
                    <span
                      style={{ transitionDelay: inView ? `${i * 420 + 250}ms` : "0ms" }}
                      className={`block h-full origin-top bg-gold transition-transform duration-500 ${ease} ${
                        inView ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                  </span>
                  <span
                    aria-hidden
                    className="absolute top-8 left-1/2 hidden h-0.5 w-[calc(100%+1.5rem)] -translate-y-1/2 bg-gold/25 lg:block"
                  >
                    <span
                      style={{ transitionDelay: inView ? `${i * 420 + 250}ms` : "0ms" }}
                      className={`block h-full origin-left bg-gold transition-transform duration-500 ${ease} ${
                        inView ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </span>
                </>
              )}

              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={selected}
                aria-controls="roadmap-panel"
                className="group relative z-10 flex w-full items-start gap-4 rounded-2xl pb-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-deep lg:flex-col lg:items-center lg:pb-0 lg:text-center"
              >
                <span
                  style={delay}
                  className={`shrink-0 transition-[opacity,transform] duration-500 ${ease} ${
                    inView ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  <span
                    className={`relative grid size-16 place-items-center rounded-full border-2 text-2xl font-black transition duration-300 group-hover:scale-105 ${
                      selected
                        ? "border-gold-deep bg-gold-deep text-white shadow-[0_8px_20px_rgba(134,113,47,0.35)]"
                        : "border-gold bg-white text-gold-deep"
                    }`}
                  >
                    {i + 1}
                    {selected ? <span aria-hidden className="live-dot absolute inset-0 rounded-full ring-2 ring-gold" /> : null}
                  </span>
                </span>
                <span className="min-w-0 flex-1 pt-1 lg:pt-0">
                  <span className="block text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">{step.months}</span>
                  <span className="mt-1 block text-lg font-extrabold text-black">{step.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-neutral-600">{step.body}</span>
                </span>
              </button>

              {selected ? (
                <div className="panel-in mt-1 mb-4 ml-20 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gold/45 lg:hidden">
                  <PhasePanel index={i} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div id="roadmap-panel" className="mt-10 hidden lg:block">
        <div key={active} className="panel-in rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gold/45">
          <PhasePanel index={active} />
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-3 text-center">
        <p className="max-w-xl text-lg font-semibold text-balance">
          This is the <span className="text-gold-deep">12-Month Transformation</span>: every phase, plus the photoshoot
          and lifetime access.
        </p>
        <p className="max-w-xl text-sm text-neutral-600 text-pretty">
          On a 3 or 6-month term you move through the same four phases at a faster pace. The 12-month plan gives each
          phase a full quarter.
        </p>
        <a href="#pricing" onClick={flashPackage} className={`${btnGold} sheen mt-1`}>
          See the 12-Month Package
        </a>
        {transformation ? (
          <p className="text-sm text-neutral-600">{transformation.price}, paid in full or in monthly payments.</p>
        ) : null}
      </div>
    </div>
  );
}
