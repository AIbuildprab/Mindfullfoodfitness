"use client";

import Image from "next/image";
import { useEffect, useId, useRef, type KeyboardEvent, type PointerEvent } from "react";

const CENTRE = 50;
const SWING = 34; // sweeps between 16% and 84%
const PERIOD = 7000; // ms for one full there-and-back
const PAUSE_AFTER_TOUCH = 4000;
const KEY_STEP = 5;

/**
 * Before/after comparison. It sweeps back and forth on its own while it is on screen, so visitors see
 * it is interactive; as soon as someone takes over the sweep waits, then carries on from wherever they
 * left it. Reduced-motion users get a still slider at 50%.
 *
 * Only the centre handle is draggable, and the Before / After labels are tap targets. The rest of the
 * photo is deliberately inert so a horizontal swipe over it scrolls the gallery row instead of fighting
 * the slider (the old full-photo slider made swiping on a phone almost impossible).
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
  const value = useRef(CENTRE);
  const pausedUntil = useRef(0);
  const phase = useRef(0);
  const dragging = useRef(false);
  const id = useId();

  function apply(next: number) {
    value.current = next;
    if (clipRef.current) clipRef.current.style.clipPath = `inset(0 ${100 - next}% 0 0)`;
    if (handleRef.current) {
      handleRef.current.style.left = `${next}%`;
      handleRef.current.setAttribute("aria-valuenow", String(Math.round(next)));
    }
  }

  /** The visitor took over: hold the sweep, and remember where to resume from. */
  function hold(next: number) {
    pausedUntil.current = performance.now() + PAUSE_AFTER_TOUCH;
    const ratio = Math.max(-1, Math.min(1, (next - CENTRE) / SWING));
    phase.current = Math.asin(ratio);
    apply(next);
  }

  /** Glide to an end (the Before / After labels). Short CSS transition, removed again so dragging stays instant. */
  function glideTo(next: number) {
    const clip = clipRef.current;
    const handle = handleRef.current;
    if (clip) clip.style.transition = "clip-path 320ms cubic-bezier(0.22, 1, 0.36, 1)";
    if (handle) handle.style.transition = "left 320ms cubic-bezier(0.22, 1, 0.36, 1)";
    hold(next);
    window.setTimeout(() => {
      if (clip) clip.style.transition = "";
      if (handle) handle.style.transition = "";
    }, 360);
  }

  function fromPointer(event: PointerEvent<HTMLDivElement>) {
    const root = rootRef.current;
    if (!root) return;
    const box = root.getBoundingClientRect();
    hold(Math.max(0, Math.min(100, ((event.clientX - box.left) / box.width) * 100)));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowLeft" || event.key === "ArrowDown" ? -KEY_STEP : event.key === "ArrowRight" || event.key === "ArrowUp" ? KEY_STEP : 0;
    if (step === 0 && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    if (event.key === "Home") glideTo(0);
    else if (event.key === "End") glideTo(100);
    else hold(Math.max(0, Math.min(100, value.current + step)));
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;

    // Stagger the sliders so they never move in lockstep.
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
      if (visible && !dragging.current && now > pausedUntil.current) {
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
    <div ref={rootRef} className="relative aspect-[4/5] overflow-hidden bg-neutral-200 select-none">
      <Image src={after} alt="" fill draggable={false} className="object-cover" sizes="(max-width: 768px) 100vw, 320px" />
      <div ref={clipRef} className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
        <Image src={before} alt={alt} fill draggable={false} className="object-cover" sizes="(max-width: 768px) 100vw, 320px" />
      </div>

      {/* The handle: a wide, touch-friendly strip around the divider. It is the only part that drags. */}
      <div
        ref={handleRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        onKeyDown={onKeyDown}
        onFocus={() => hold(value.current)}
        onPointerDown={(event) => {
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          fromPointer(event);
        }}
        onPointerMove={(event) => {
          if (dragging.current) fromPointer(event);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
        className="absolute inset-y-0 z-10 flex w-16 -translate-x-1/2 cursor-ew-resize items-center justify-center outline-none [touch-action:none] focus-visible:[&>span:last-child]:ring-4 focus-visible:[&>span:last-child]:ring-gold"
        style={{ left: "50%" }}
      >
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_6px_rgba(0,0,0,0.5)]" />
        <span
          aria-hidden
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-bold text-black shadow-lg"
        >
          ↔
        </span>
      </div>

      <button
        type="button"
        onClick={() => glideTo(100)}
        className="absolute top-1.5 left-1.5 z-20 inline-flex min-h-11 items-center rounded-lg px-1.5 text-xs font-semibold text-white"
        aria-label="Show the before photo"
      >
        <span className="rounded bg-black/70 px-2.5 py-1.5">Before</span>
      </button>
      <button
        type="button"
        onClick={() => glideTo(0)}
        className="absolute top-1.5 right-1.5 z-20 inline-flex min-h-11 items-center rounded-lg px-1.5 text-xs font-semibold text-white"
        aria-label="Show the after photo"
      >
        <span className="rounded bg-black/70 px-2.5 py-1.5">After</span>
      </button>
    </div>
  );
}
