"use client";

import { useEffect, useRef, useState } from "react";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { btnGold } from "@/components/Brand";
import { Body, Struck, pillars } from "@/components/promise-parts";
import { promiseCopy, promisePoints } from "@/lib/content";

const rise = (on: boolean, delay = 0) => ({
  className: `transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`,
  style: { transitionDelay: on ? `${delay}ms` : "0ms" },
});

/**
 * The Promise copy for tablets and desktops: the same story as the phone slide show, laid out on one card.
 * Each beat rises in once the card scrolls into view.
 */
export function PromiseText() {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const r = (delay: number) => rise(on, delay);

  return (
    <div ref={root} className="bg-forge relative z-10 overflow-hidden px-6 py-10 text-white sm:px-[52px] sm:py-[56px] lg:px-10 lg:py-7">
      <span aria-hidden className="pointer-events-none absolute -top-6 -right-4 text-[15rem] leading-none font-black text-gold-2/[0.06] select-none">
        MFF
      </span>

      <div className={`flex items-center gap-3 ${r(0).className}`} style={r(0).style}>
        <span className="h-px w-10 bg-gradient-to-r from-gold-2 to-transparent" />
        <span className="text-[11px] font-semibold tracking-[0.3em] text-white/60 uppercase">Our standard</span>
      </div>
      <h2 className={`mt-2 text-3xl leading-tight font-bold sm:text-4xl lg:text-[2rem] ${r(60).className}`} style={r(60).style}>
        The MFF <span className="text-gold-2">Promise</span>
      </h2>

      <p className={`mt-5 max-w-xl text-xl leading-snug font-extrabold lg:mt-3 lg:text-lg ${r(140).className}`} style={r(140).style}>
        This isn’t about <Struck on={on} delay={700}>quick fixes,</Struck> <Struck on={on} delay={1000}>trends,</Struck> or{" "}
        <Struck on={on} delay={1300}>six-week plans.</Struck>
      </p>
      <p className={`mt-3 max-w-xl leading-relaxed text-white/85 lg:mt-2 lg:text-[15px] ${r(240).className}`} style={r(240).style}>
        <Body text={promiseCopy.body} />
      </p>

      <p className={`mt-6 text-sm font-bold tracking-[0.18em] lg:mt-4 text-gold-2 uppercase ${r(340).className}`} style={r(340).style}>
        {promiseCopy.learn}
      </p>
      <ul className="mt-3 grid gap-2.5 lg:mt-2 lg:gap-2">
        {promisePoints.map((item, i) => (
          <li
            key={item}
            className={`relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 lg:py-2 ${r(420 + i * 130).className}`}
            style={r(420 + i * 130).style}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-2/10 text-gold-2 ring-1 ring-gold-2/60">
              {pillars[i]?.icon}
            </span>
            <span>
              <span className="block text-[10px] font-bold tracking-[0.3em] text-gold-2 uppercase">{pillars[i]?.tag}</span>
              <span className="mt-0.5 block text-[15px] leading-snug font-medium">{item}</span>
            </span>
          </li>
        ))}
      </ul>

      <div
        className={`relative mt-6 overflow-hidden rounded-2xl border border-gold-2/60 lg:mt-4 bg-gradient-to-br from-gold-deep/40 via-gold/10 to-transparent p-5 lg:p-4 shadow-[0_10px_34px_-12px_rgba(196,173,98,0.5)] ${r(860).className}`}
        style={r(860).style}
      >
        <span aria-hidden className="absolute -top-3 right-4 text-7xl leading-none font-black text-gold-2/25">”</span>
        <p className="relative text-sm leading-relaxed text-white/80">
          {promiseCopy.closing[0]} {promiseCopy.closing[1]}
        </p>
        <p className="relative mt-2 text-base leading-snug font-bold text-gold-2">{promiseCopy.closing[2]}</p>
        <div className="relative mt-4 flex items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Paul McGann</span>
          <AskAboutPlan
            plan="not-sure"
            message="Hi Paul, I've read the MFF Promise and I'd like to talk about working together. A bit about my goals: "
            className={btnGold}
          >
            Start Your Enquiry
          </AskAboutPlan>
        </div>
      </div>
    </div>
  );
}
