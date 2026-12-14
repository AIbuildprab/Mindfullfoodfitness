"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";

const CENTRE = 50;
const SWING = 34; // sweeps between 16% and 84%
const PERIOD = 7000; // ms for one full there-and-back
const PAUSE_AFTER_TOUCH = 4000;

/**
 * Before/after comparison. It sweeps back and forth on its own while it is on screen, so visitors see
 * it is interactive; as soon as someone drags it (or tabs to it) the sweep waits, then carries on from
 * wherever they left it. Reduced-motion users get a still slider at 50%.
 */
export function BeforeAfter({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pausedUntil = useRef(0);
  const phase = useRef(0);
  const id = useId();

  function apply(value: number) {
    if (clipRef.current) clipRef.current.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    if (handleRef.current) handleRef.current.style.left = `${value}%`;
    if (inputRef.current) inputRef.current.value = String(value);
  }

  /** The visitor took over: hold the sweep, and remember where to resume from. */
  function hold(value: number) {
    pausedUntil.current = performance.now() + PAUSE_AFTER_TOUCH;
    const ratio = Math.max(-1, Math.min(1, (value - CENTRE) / SWING));
    phase.current = Math.asin(ratio);
    apply(value);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;

    // Stagger the three sliders so they never move in lockstep.
    let seed = 0;
    for (const char of id) seed += char.charCodeAt(0);
    phase.current = (seed % 628) / 100;

    let visible = false;
    let frame = 0;
    let last = performance.now();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.35 });
    observer.observe(root);

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (visible && now > pausedUntil.current) {
        phase.current += (dt / PERIOD) * Math.PI * 2;
        apply(CENTRE + SWING * Math.sin(phase.current));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [id]);

  return (
    <div ref={rootRef} className="relative aspect-[4/5] overflow-hidden bg-neutral-200">
      <Image src={after} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 320px" />
      <div ref={clipRef} className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
        <Image src={before} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 320px" />
      </div>
      <div
        ref={handleRef}
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
        style={{ left: "50%" }}
      >
        <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-bold text-black shadow">
          ↔
        </span>
      </div>
      <span className="pointer-events-none absolute top-3 left-3 rounded bg-black/70 px-2 py-1 text-xs font-semibold text-white">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded bg-black/70 px-2 py-1 text-xs font-semibold text-white">
        After
      </span>
      <label className="absolute inset-0 z-10 cursor-ew-resize">
        <span className="sr-only">Compare before and after</span>
        <input
          ref={inputRef}
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          onInput={(event) => hold(Number(event.currentTarget.value))}
          onPointerDown={(event) => hold(Number(event.currentTarget.value))}
          onFocus={(event) => hold(Number(event.currentTarget.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </label>
    </div>
  );
}
