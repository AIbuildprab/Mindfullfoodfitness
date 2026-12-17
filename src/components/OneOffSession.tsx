"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { btnGold } from "@/components/Brand";
import {
  gymLocation,
  gymMembership,
  inPersonIncludes,
  inPersonPricing,
} from "@/lib/content";

/** The 1-10 session slider: pick a number of sessions and the price follows. */
function SessionCalculator() {
  // `pos` is the thumb's position as a float so it can glide; everything the visitor reads uses the nearest whole session.
  const [pos, setPos] = useState(1);
  const count = Math.round(pos);
  const posRef = useRef(1);
  const glideFrame = useRef(0);
  const rangeId = useId();
  const barRef = useRef<HTMLDivElement>(null);
  const stopped = useRef(false);
  const [shownPrice, setShownPrice] = useState(40);
  const priceRef = useRef(40);
  const { perSession, blockSessions, blockDiscount } = inPersonPricing;
  const pct = Math.round(blockDiscount * 100);
  const blockFull = blockSessions * perSession;
  const blockPrice = blockFull * (1 - blockDiscount);
  const plain = count * perSession;
  // £40 per session all the way up; only the full 10-session block is discounted.
  const total = count === blockSessions ? blockPrice : plain;

  /** Glide the thumb to `target` with an ease-in-out curve (cancels any glide already running). */
  const glideTo = (target: number, duration: number) => {
    cancelAnimationFrame(glideFrame.current);
    const from = posRef.current;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      posRef.current = from + (target - from) * eased;
      setPos(posRef.current);
      if (t < 1) glideFrame.current = requestAnimationFrame(step);
    };
    glideFrame.current = requestAnimationFrame(step);
  };

  // Demo the slider: glide 1 to 10 while it is on screen, then stop for good once the visitor touches it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bar = barRef.current;
    if (!bar) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.5 });
    observer.observe(bar);
    const timer = window.setInterval(() => {
      if (!visible || stopped.current) return;
      const next = Math.round(posRef.current) >= blockSessions ? 1 : Math.round(posRef.current) + 1;
      glideTo(next, next === 1 ? 1800 : 1000);
    }, 1700);
    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(glideFrame.current);
      observer.disconnect();
    };
  }, [blockSessions]);

  // The price counts up or down to the new total instead of swapping.
  useEffect(() => {
    const from = priceRef.current;
    if (from === total) return;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 650);
      const eased = 1 - Math.pow(1 - t, 3);
      priceRef.current = from + (total - from) * eased;
      setShownPrice(priceRef.current);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [total]);

  const takeOver = () => {
    stopped.current = true;
    cancelAnimationFrame(glideFrame.current);
  };
  /** After a drag, settle the thumb on the nearest whole session. */
  const settle = () => glideTo(Math.round(posRef.current), 220);

  return (
    <div ref={barRef} className="w-full">
      <div className="flex items-end justify-between gap-4 text-left">
        <label htmlFor={rangeId} className="pb-1 text-sm font-semibold text-neutral-700">
          How many sessions?
          <span className="mt-0.5 block text-2xl leading-none font-black text-gold-deep">{count}</span>
        </label>
        <p aria-live="polite" className="text-right">
          <span className="block text-5xl leading-none font-black text-black tabular-nums">
            £{Math.round(shownPrice)}
          </span>
        </p>
      </div>
      <input
        id={rangeId}
        type="range"
        min={1}
        max={blockSessions}
        step="any"
        value={pos}
        onChange={(event) => {
          takeOver();
          posRef.current = Number(event.target.value);
          setPos(posRef.current);
        }}
        onPointerDown={takeOver}
        onPointerUp={settle}
        onKeyDown={takeOver}
        onKeyUp={settle}
        onFocus={takeOver}
        aria-valuetext={`${count} ${count === 1 ? "session" : "sessions"}, £${total}`}
        className="session-range session-range--light mt-4"
        style={{ "--value": pos } as React.CSSProperties}
      />
      <div aria-hidden className="mt-1 flex justify-between px-[9px] text-xs font-semibold text-neutral-500">
        {Array.from({ length: blockSessions }, (_, i) => (
          <span key={i} className={i + 1 === count ? "text-gold-deep" : ""}>
            {i + 1}
          </span>
        ))}
      </div>
      <p className="mt-2 min-h-8 text-left text-xs leading-snug text-neutral-600">
        {count === blockSessions ? (
          <>
            <strong className="font-bold text-gold-deep">{pct}% off.</strong>{" "}
            <span className="line-through">£{blockFull}</span> for {blockSessions} sessions, you save £
            {blockFull - blockPrice}.
          </>
        ) : plain === blockPrice ? (
          <>
            £{blockPrice} also covers the full {blockSessions}-session block:{" "}
            <strong className="font-bold text-gold-deep">{blockSessions - count} extra sessions</strong>, same price.
          </>
        ) : plain > blockPrice ? (
          <>
            {count} sessions would be <span className="line-through">£{plain}</span>. The {blockSessions}-session
            block is <strong className="font-bold text-gold-deep">£{blockPrice}</strong>, so you pay less for more.
          </>
        ) : (
          <>
            £{perSession} per session. Book {blockSessions} for £{blockPrice} ({pct}% off).
          </>
        )}
      </p>
    </div>
  );
}

/**
 * "Just want a session?" under the coaching packages. What a session includes, the gym perk and the map
 * sit right on the page, not in a popup.
 */
export function OneOffSession() {
  return (
    <div id="one-off" className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gold/55">
      <div className="grid items-center gap-6 p-6 text-center sm:p-7 lg:grid-cols-[1fr_1.15fr_auto] lg:gap-10 lg:text-left">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">Prefer to train in person?</p>
          <h3 className="mt-2 text-xl font-extrabold text-black">One-Off Session</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            1:1 in person at {gymLocation.name.replace(" Leicester", "")}, Leicester. Pay as you go, no commitment.
          </p>
        </div>

        <SessionCalculator />

        <div className="flex w-full flex-col items-center gap-1 sm:w-auto">
          <AskAboutPlan plan="one-off" className={`${btnGold} w-full sm:w-auto`}>
            Enquire About a Session
          </AskAboutPlan>
        </div>
      </div>

      <div className="grid gap-8 border-t border-black/10 bg-gold/[0.06] p-6 sm:p-7 lg:grid-cols-3 lg:gap-8">
        <div>
          <h4 className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">Every session includes</h4>
          <ul className="mt-3 space-y-2.5">
            {inPersonIncludes.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-snug text-neutral-800">
                <span aria-hidden className="mt-0.5 text-gold-deep">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">Gym membership perk</h4>
          <div className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-gold/40 sm:p-5">
            <p className="text-sm font-semibold text-black">Training with Paul at {gymMembership.name}?</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-4xl leading-none font-black text-gold-deep tabular-nums">{gymMembership.client}</span>
              <span className="text-sm text-neutral-700">a month</span>
              <span className="text-sm text-neutral-500">
                <span className="sr-only">Walk-in rate </span>
                <s>{gymMembership.walkIn}</s>
              </span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              Clients training with Paul pay a reduced rate at {gymMembership.name}, on the same floor you train on:
              {" "}{gymMembership.saving} a month less than walk-in. Arranged directly with the gym, with no long-term
              tie-in required.
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">Where we train</h4>
          <p className="mt-3 text-sm leading-relaxed text-neutral-800">
            {gymLocation.name}, {gymLocation.lines[0]}, {gymLocation.lines[1]}
          </p>
          <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-black/10">
            <iframe
              title={`Map of ${gymLocation.name}`}
              src={gymLocation.mapEmbed}
              loading="lazy"
              className="h-48 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href={gymLocation.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep"
          >
            Get directions
          </a>
          <p className="text-xs text-neutral-600">Sessions are subject to availability.</p>
        </div>
      </div>
    </div>
  );
}
