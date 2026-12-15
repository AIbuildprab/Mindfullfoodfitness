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

/**
 * A slim "just want a session?" option under the two coaching packages. It stays quiet on the
 * page; everything else (what's included, where, the gym perk) lives in one dialog.
 */
export function OneOffSession() {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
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

  const show = (section?: "gym") => {
    setOpened(true);
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    const scroller = dialog.firstElementChild as HTMLElement | null;
    const target = section
      ? dialog.querySelector<HTMLElement>(`[data-section="${section}"]`)
      : null;
    // Open on the gym perk when that row was tapped; otherwise from the top.
    if (scroller)
      scroller.scrollTop = target ? Math.max(0, target.offsetTop - 24) : 0;
  };

  return (
    <div ref={barRef} className="mx-auto mt-8 max-w-6xl overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gold/55">
      <div className="grid items-center gap-6 p-6 text-center sm:p-7 lg:grid-cols-[1fr_1.15fr_auto] lg:gap-10 lg:text-left">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">
            Prefer to train in person?
          </p>
          <h3 className="mt-2 text-xl font-extrabold text-black">One-Off Session</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            1:1 in person at {gymLocation.name.replace(" Leicester", "")},
            Leicester. Pay as you go, no commitment.
          </p>
        </div>

        <div className="w-full">
          <div className="flex items-end justify-between gap-4 text-left">
            <label
              htmlFor={rangeId}
              className="pb-1 text-sm font-semibold text-neutral-700"
            >
              How many sessions?
              <span className="mt-0.5 block text-2xl leading-none font-black text-gold-deep">
                {count}
              </span>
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
          <div
            aria-hidden
            className="mt-1 flex justify-between px-[9px] text-xs font-semibold text-neutral-500"
          >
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
                <span className="line-through">£{blockFull}</span> for{" "}
                {blockSessions} sessions, you save £{blockFull - blockPrice}.
              </>
            ) : plain === blockPrice ? (
              <>
                £{blockPrice} also covers the full {blockSessions}-session
                block:{" "}
                <strong className="font-bold text-gold-deep">
                  {blockSessions - count} extra sessions
                </strong>
                , same price.
              </>
            ) : plain > blockPrice ? (
              <>
                {count} sessions would be{" "}
                <span className="line-through">£{plain}</span>. The{" "}
                {blockSessions}-session block is{" "}
                <strong className="font-bold text-gold-deep">£{blockPrice}</strong>
                , so you pay less for more.
              </>
            ) : (
              <>
                £{perSession} per session. Book {blockSessions} for £
                {blockPrice} ({pct}% off).
              </>
            )}
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-1 sm:w-auto lg:items-center">
          <AskAboutPlan plan="one-off" className={`${btnGold} w-full sm:w-auto`}>
            Enquire About a Session
          </AskAboutPlan>
          <button
            type="button"
            onClick={() => show()}
            className="inline-flex min-h-11 items-center px-2 text-sm font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 transition hover:decoration-gold-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
          >
            Session details
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => show("gym")}
        className="group flex w-full items-center gap-4 rounded-b-3xl border-t border-black/10 bg-gold/[0.08] px-6 py-3.5 text-left transition hover:bg-gold/[0.16] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-deep sm:px-7"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold-deep/60 text-gold-deep">
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden
          >
            <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
            <path d="M2.5 10h19" />
          </svg>
        </span>
        <span className="min-w-0 flex-1 text-sm leading-snug">
          <strong className="block text-base font-bold text-black">
            Gym membership perk
          </strong>
          <span className="text-neutral-700">
            Coaching clients save up to{" "}
            <strong className="text-gold-deep">
              {gymMembership.saving}/month
            </strong>{" "}
            at {gymMembership.name}
          </span>
        </span>
        <span className="hidden shrink-0 items-center gap-1.5 text-sm font-bold text-gold-deep sm:inline-flex">
          See rates
          <svg
            viewBox="0 0 12 12"
            className="size-3 transition-transform duration-300 group-hover:translate-x-0.5"
            fill="none"
            aria-hidden
          >
            <path
              d="m4 2 4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby="one-off-title"
        className="info-dialog info-dialog--wide"
        onClick={(event) => {
          if (event.target === ref.current) ref.current?.close();
        }}
      >
        <div className="relative max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#101010] p-6 text-white ring-1 ring-gold/50 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id="one-off-title" className="text-2xl font-black">
              £{perSession} per session, {blockSessions} for £
              {perSession * blockSessions * (1 - blockDiscount)}
            </h3>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden
              >
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="mt-6 grid gap-7 lg:grid-cols-3 lg:gap-8">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">
                Every session includes
              </p>
              <ul className="mt-3 space-y-2.5">
                {inPersonIncludes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-snug text-white/90"
                  >
                    <span aria-hidden className="mt-0.5 text-gold-2">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div data-section="gym">
              <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">
                Gym membership perk
              </p>
              <div className="mt-3 rounded-2xl bg-white/5 p-4 ring-1 ring-gold/40 sm:p-5">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/85">
                  <span>
                    Walk-in rate{" "}
                    <span className="font-semibold line-through">
                      {gymMembership.walkIn}/month
                    </span>
                  </span>
                  <span className="rounded-full bg-gold-deep px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
                    Save up to {gymMembership.saving}/month
                  </span>
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    { label: "Pay cash", price: gymMembership.cash },
                    { label: "Pay by card", price: gymMembership.card },
                  ].map((rate) => (
                    <div
                      key={rate.label}
                      className="rounded-xl bg-black/50 px-3 py-4 text-center ring-1 ring-white/15"
                    >
                      <p className="text-xs font-semibold tracking-[0.14em] text-white/75 uppercase">
                        {rate.label}
                      </p>
                      <p className="mt-1 text-4xl leading-none font-black text-gold-2">
                        {rate.price}
                      </p>
                      <p className="mt-1 text-xs text-white/75">per month</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  Package clients get a reduced rate at {gymMembership.name}, on
                  the same floor you train on. Arranged directly with the gym,
                  with no long-term tie-in required.
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">
                Where we train
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {gymLocation.name}, {gymLocation.lines[0]},{" "}
                {gymLocation.lines[1]}
              </p>
              {opened ? (
                <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-white/15">
                  <iframe
                    title={`Map of ${gymLocation.name}`}
                    src={gymLocation.mapEmbed}
                    className="h-44 w-full border-0"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              ) : null}
              <a
                href={gymLocation.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-gold-2 underline decoration-gold-2/40 underline-offset-4 hover:decoration-gold-2"
              >
                Get directions
              </a>
            </div>
          </div>

          <p className="mt-6 text-sm text-white/65">
            Sessions are subject to availability.
          </p>
        </div>
      </dialog>
    </div>
  );
}
