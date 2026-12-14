"use client";

import { useEffect, useRef, useState } from "react";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { btnGold } from "@/components/Brand";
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

/**
 * The four phases as a calm timeline: number, months, title and one line each.
 * The full "what's inside" list lives in a dialog so the page stays light.
 */
export function Roadmap() {
  const [inView, setInView] = useState(false);
  const [open, setOpen] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const phase = phases[open];
  const step = roadmap[open];
  const items = (phase.columns as readonly (readonly string[])[]).flat();

  return (
    <div ref={ref} id="roadmap">
      <ol className="grid gap-9 lg:grid-cols-4 lg:gap-6">
        {roadmap.map((item, i) => {
          const last = i === roadmap.length - 1;
          const stagger = inView ? `${i * 260}ms` : "0ms";
          return (
            <li key={item.title} className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
              {last ? null : (
                <>
                  <span aria-hidden className="absolute top-14 bottom-[-2.25rem] left-7 w-px -translate-x-1/2 bg-gold-2/25 lg:hidden">
                    <span
                      style={{ transitionDelay: inView ? `${i * 260 + 160}ms` : "0ms" }}
                      className={`block h-full origin-top bg-gold-2 transition-transform duration-500 ${ease} ${
                        inView ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                  </span>
                  <span
                    aria-hidden
                    className="absolute top-7 left-1/2 hidden h-px w-[calc(100%+1.5rem)] bg-gold-2/25 lg:block"
                  >
                    <span
                      style={{ transitionDelay: inView ? `${i * 260 + 160}ms` : "0ms" }}
                      className={`block h-full origin-left bg-gold-2 transition-transform duration-500 ${ease} ${
                        inView ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </span>
                </>
              )}

              <span
                style={{ transitionDelay: stagger }}
                className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-gold-2 bg-black text-xl font-black text-gold-2 transition-[opacity,transform] duration-500 ${ease} ${
                  inView ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
              >
                {i + 1}
              </span>

              <div className="min-w-0 flex-1 lg:mt-5 lg:flex-none">
                <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">{item.months}</p>
                <h3 className="mt-1 text-xl font-extrabold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80 lg:mx-auto lg:max-w-[15rem]">{item.body}</p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(i);
                    dialogRef.current?.showModal();
                  }}
                  className="group mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-gold-2 underline decoration-gold-2/40 underline-offset-4 transition hover:decoration-gold-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-2"
                >
                  What’s inside
                  <svg
                    viewBox="0 0 12 12"
                    className="size-3 transition-transform duration-300 group-hover:translate-x-0.5"
                    fill="none"
                    aria-hidden
                  >
                    <path d="m4 2 4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-12 flex flex-col items-center gap-3 text-center">
        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <AskAboutPlan
            plan="12-months"
            message="Hi Paul, I've looked at the 12-month roadmap and I'd like to know more about the 12-Month Transformation. My question: "
            className={`${btnGold} sheen`}
          >
            Enquire About the 12-Month Package
          </AskAboutPlan>
          <a
            href="#pricing"
            onClick={flashPackage}
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/70 px-6 py-2.5 font-[family-name:var(--font-open-sans)] text-[15px] font-medium text-white transition hover:border-white hover:bg-white hover:text-black"
          >
            See the 12-Month Package
          </a>
        </div>
        {transformation ? (
          <p className="text-sm text-white/75">
            {transformation.price}, paid in full or monthly. 3 and 6-month terms follow the same four phases.
          </p>
        ) : null}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="roadmap-dialog-title"
        className="info-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#101010] p-6 text-white ring-1 ring-gold/50 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">
                {phase.tab} · {step.months}
              </p>
              <h3 id="roadmap-dialog-title" className="mt-1 text-2xl font-black">
                {step.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close"
              className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="mt-3 text-white/80">{step.body}</p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {items.map((entry) => {
              const perk = entry.endsWith(ONLY_SUFFIX);
              const text = perk ? entry.slice(0, -ONLY_SUFFIX.length) : entry;
              return perk ? (
                <li
                  key={entry}
                  className="sheen relative flex items-start gap-3 rounded-2xl bg-gradient-to-r from-gold/30 via-gold/15 to-gold/30 px-4 py-3 ring-1 ring-gold-2/70 sm:col-span-2"
                >
                  <StarIcon className="mt-0.5 size-4 shrink-0 text-gold-2" />
                  <span>
                    <strong className="block text-[15px] font-extrabold text-white">{text}</strong>
                    <span className="text-xs font-semibold tracking-[0.12em] text-gold-2 uppercase">12-month package</span>
                  </span>
                </li>
              ) : (
                <li key={entry} className="flex gap-2.5 text-sm leading-snug text-white/85">
                  <span aria-hidden className="mt-0.5 text-gold-2">
                    ✓
                  </span>
                  {text}
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </div>
  );
}
