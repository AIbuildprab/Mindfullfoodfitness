"use client";

import { useEffect, useRef, useState } from "react";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { btnGold } from "@/components/Brand";
import { Body, Struck, pillars } from "@/components/promise-parts";
import { promiseCopy, promisePoints } from "@/lib/content";

const SLIDES = 4;
const HEADER = 69; // the sticky site header on a phone

/** Rise-and-fade for the words on the slide that is in view. */
const rise = (on: boolean, delay = 0) => ({
  className: `transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`,
  style: { transitionDelay: on ? `${delay}ms` : "0ms" },
});

/** A small header for each text slide: gold step number, a fading rule, then what the slide is about. */
function StepLabel({ n, label, on }: { n: string; label: string; on: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${rise(on).className}`} style={rise(on).style}>
      <span className="text-sm font-black tabular-nums text-gold-2">{n}</span>
      <span className="h-px w-10 bg-gradient-to-r from-gold-2 to-transparent" />
      <span className="text-[11px] font-semibold tracking-[0.3em] text-white/60 uppercase">{label}</span>
    </div>
  );
}

/** Huge faint numeral behind the words, so every slide has depth without adding noise. */
function Ghost({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-2 -right-3 text-[13rem] leading-none font-black text-gold-2/[0.07] select-none"
    >
      {children}
    </span>
  );
}

/**
 * The Promise on a phone: the card pins to the screen and each swipe of the page slides it one step, right to left,
 * from the photo, to the opening line, to what you will learn, to the closing promise. Scrolling snaps to each slide.
 */
export function PromiseSlides() {
  const wrap = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

  useEffect(() => {
    const wrapEl = wrap.current;
    const pinEl = pin.current;
    if (!wrapEl || !pinEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let settle = 0;
    let touching = false;
    let shown = 0;

    /** Where this section starts and how far the pinned card travels, in page coordinates. */
    const geometry = () => {
      const top = wrapEl.getBoundingClientRect().top + window.scrollY - (HEADER + 8);
      return { top, span: wrapEl.offsetHeight - pinEl.offsetHeight };
    };

    /** Scrolling in the pinned range picks a slide; the card then slides there as one move. */
    const update = () => {
      frame = 0;
      const { top, span } = geometry();
      const progress = span > 0 ? (window.scrollY - top) / span : 0;
      const index = Math.min(SLIDES - 1, Math.max(0, Math.round(progress * (SLIDES - 1))));
      if (index !== shown) {
        shown = index;
        setActive(index);
      }
    };

    /** Once scrolling stops, ease the page to the exact spot of the slide on show so a swipe always lands on a slide. */
    const snap = () => {
      if (touching) return;
      const { top, span } = geometry();
      const progress = span > 0 ? (window.scrollY - top) / span : -1;
      if (progress < -0.02 || progress > 1.02) return;
      const target = top + (Math.round(progress * (SLIDES - 1)) / (SLIDES - 1)) * span;
      if (Math.abs(window.scrollY - target) > 3) window.scrollTo({ top: target, behavior: "smooth" });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      window.clearTimeout(settle);
      settle = window.setTimeout(snap, 130);
    };
    const onTouchStart = () => {
      touching = true;
      window.clearTimeout(settle);
    };
    const onTouchEnd = () => {
      touching = false;
      window.clearTimeout(settle);
      settle = window.setTimeout(snap, 130);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  const slide = "relative h-full w-1/4 shrink-0 px-7";
  const text = "flex h-full flex-col justify-center pt-8 pb-24";

  return (
    <div ref={wrap} className="relative h-[340svh]" aria-label="The MFF Promise">
      <div
        ref={pin}
        className="sticky top-[77px] h-[calc(100svh-89px)] min-h-[520px] overflow-hidden rounded-[22px] border-[5px] border-gold text-white shadow-[0_0_4px_rgba(0,0,0,0.34)]"
      >
        {/* bg-forge sets its own position, so it lives on an inner layer and the outer one stays sticky. */}
        <div className="bg-forge h-full w-full">
        <div
            className="flex h-full w-[400%] transition-transform duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translate3d(${(-active * 100) / SLIDES}%,0,0)` }}
          >
          {/* 1. The photo */}
          <div className={`${slide} overflow-hidden bg-black p-0`}>
            <div
              aria-hidden
              className="absolute inset-0 bg-[url('/mff/promise-bg.webp')] bg-[length:auto_100%] bg-[position:78%_center] bg-no-repeat"
            />
            <div aria-hidden className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black to-transparent" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 px-7 pb-20">
              <h2 className="text-4xl leading-tight font-bold">
                The MFF <span className="text-gold-2">Promise</span>
              </h2>
              <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white/80">
                Keep scrolling
                <svg viewBox="0 0 24 24" className="size-4 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </div>
          </div>

          {/* 2. What it is not, and what it is */}
          <div className={slide}>
            <Ghost>01</Ghost>
            <div className={text}>
              <StepLabel n="01" label="The standard" on={active === 1} />
              <p className={`mt-6 text-[1.75rem] leading-[1.2] font-extrabold ${rise(active === 1, 100).className}`} style={rise(active === 1, 100).style}>
                This isn’t about <Struck on={active === 1} delay={700}>quick fixes,</Struck> <Struck on={active === 1} delay={1000}>trends,</Struck> or{" "}
                <Struck on={active === 1} delay={1300}>six-week plans.</Struck>
              </p>
              <div
                className={`mt-6 border-l-2 border-gold-2 bg-gradient-to-r from-gold-2/15 to-transparent py-3 pl-4 ${rise(active === 1, 350).className}`}
                style={rise(active === 1, 350).style}
              >
                <p className="text-[17px] leading-relaxed text-white/90">
                  <Body text={promiseCopy.body} />
                </p>
              </div>
            </div>
          </div>

          {/* 3. What you will learn */}
          <div className={slide}>
            <Ghost>02</Ghost>
            <div className={text}>
              <StepLabel n="02" label="What you’ll learn" on={active === 2} />
              <p className={`mt-4 text-2xl font-extrabold ${rise(active === 2, 80).className}`} style={rise(active === 2, 80).style}>
                {promiseCopy.learn}
              </p>
              <ul className="mt-5 space-y-3">
                {promisePoints.map((item, i) => (
                  <li
                    key={item}
                    className={`relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-sm ${rise(active === 2, 200 + i * 160).className}`}
                    style={rise(active === 2, 200 + i * 160).style}
                  >
                    <span aria-hidden className="absolute -right-1 -bottom-5 text-7xl font-black text-white/[0.05]">
                      {i + 1}
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold-2/10 text-gold-2 ring-1 ring-gold-2/60">
                      {pillars[i]?.icon}
                    </span>
                    <span className="relative">
                      <span className="block text-[10px] font-bold tracking-[0.3em] text-gold-2 uppercase">{pillars[i]?.tag}</span>
                      <span className="mt-1 block text-[16px] leading-snug font-medium text-white">{item}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4. The closing promise */}
          <div className={slide}>
            <Ghost>03</Ghost>
            <div className={text}>
              <StepLabel n="03" label="The promise" on={active === 3} />
              <p className={`mt-5 text-[1.65rem] leading-[1.2] font-extrabold ${rise(active === 3, 100).className}`} style={rise(active === 3, 100).style}>
                {promiseCopy.closing[0]}
              </p>
              <p className={`mt-3 text-[17px] leading-relaxed text-white/85 ${rise(active === 3, 260).className}`} style={rise(active === 3, 260).style}>
                {promiseCopy.closing[1]}
              </p>
              <div
                className={`relative mt-5 overflow-hidden rounded-2xl border border-gold-2/60 bg-gradient-to-br from-gold-deep/40 via-gold/10 to-transparent p-4 shadow-[0_10px_34px_-12px_rgba(196,173,98,0.5)] ${rise(active === 3, 420).className}`}
                style={rise(active === 3, 420).style}
              >
                <span aria-hidden className="absolute -top-3 right-3 text-7xl leading-none font-black text-gold-2/25">”</span>
                <p className="relative text-[17px] leading-snug font-bold text-gold-2">{promiseCopy.closing[2]}</p>
                <p className="relative mt-2 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Paul McGann</p>
              </div>
              <div className={`mt-6 ${rise(active === 3, 600).className}`} style={rise(active === 3, 600).style}>
                <AskAboutPlan
                  plan="not-sure"
                  message="Hi Paul, I've read the MFF Promise and I'd like to talk about working together. A bit about my goals: "
                  className={`${btnGold} w-full`}
                >
                  Start Your Enquiry
                </AskAboutPlan>
              </div>
            </div>
          </div>
        </div>

        {/* Progress: one bar per slide */}
        <div aria-hidden className="absolute right-[5.5rem] bottom-7 left-7 flex gap-2">
          {Array.from({ length: SLIDES }, (_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <span
                className={`block h-full rounded-full bg-gold-2 transition-transform duration-500 ease-out ${i <= active ? "scale-x-100" : "scale-x-0"} origin-left`}
              />
            </span>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}
