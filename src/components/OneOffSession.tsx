"use client";

import { useRef, useState } from "react";
import { btnGold } from "@/components/Brand";
import { gymLocation, gymMembership, inPersonIncludes, inPersonPricing } from "@/lib/content";

/**
 * A slim "just want a session?" option under the two coaching packages. It stays quiet on the
 * page; everything else (what's included, where, the gym perk) lives in one dialog.
 */
export function OneOffSession() {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const show = () => {
    setOpened(true);
    ref.current?.showModal();
  };

  return (
    <div className="mx-auto mt-6 max-w-5xl rounded-3xl bg-black text-white ring-1 ring-gold/45">
      <div className="flex flex-col items-center gap-5 p-6 text-center sm:p-7 lg:flex-row lg:justify-between lg:gap-8 lg:text-left">
        <div className="lg:max-w-sm">
          <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">Not ready for a package?</p>
          <h3 className="mt-1 text-xl font-extrabold">One-Off Session</h3>
          <p className="mt-1 text-sm leading-relaxed text-white/80">
            1:1 in person at {gymLocation.name.replace(" Leicester", "")}, Leicester. Pay as you go, no commitment.
          </p>
        </div>

        <p className="flex items-end gap-2">
          <span className="text-5xl leading-none font-black">£{inPersonPricing.perSession}</span>
          <span className="pb-1 text-white/75">per session</span>
        </p>

        <div className="flex w-full flex-col items-center gap-1 sm:w-auto lg:items-end">
          <a href="#contact" className={`${btnGold} sheen w-full sm:w-auto`}>
            Enquire About a Session
          </a>
          <button
            type="button"
            onClick={show}
            className="inline-flex min-h-11 items-center px-2 text-sm font-bold text-gold-2 underline decoration-gold-2/40 underline-offset-4 transition hover:decoration-gold-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-2"
          >
            Session details
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={show}
        className="group flex w-full items-center gap-4 rounded-b-3xl border-t border-gold/30 bg-gold/10 px-6 py-3.5 text-left transition hover:bg-gold/20 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-2 sm:px-7"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold-2/70 text-gold-2">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
            <path d="M2.5 10h19" />
          </svg>
        </span>
        <span className="min-w-0 flex-1 text-sm leading-snug">
          <strong className="block text-base font-bold text-white">Gym membership perk</strong>
          <span className="text-white/80">
            Coaching clients save up to <strong className="text-gold-2">{gymMembership.saving}/month</strong> at{" "}
            {gymMembership.name}
          </span>
        </span>
        <span className="hidden shrink-0 items-center gap-1.5 text-sm font-bold text-gold-2 sm:inline-flex">
          See rates
          <svg
            viewBox="0 0 12 12"
            className="size-3 transition-transform duration-300 group-hover:translate-x-0.5"
            fill="none"
            aria-hidden
          >
            <path d="m4 2 4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby="one-off-title"
        className="info-dialog"
        onClick={(event) => {
          if (event.target === ref.current) ref.current?.close();
        }}
      >
        <div className="max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#101010] p-6 text-white ring-1 ring-gold/50 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id="one-off-title" className="text-2xl font-black">
              One-off session, £{inPersonPricing.perSession}
            </h3>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <p className="mt-5 text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">Every session includes</p>
          <ul className="mt-3 space-y-2.5">
            {inPersonIncludes.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-snug text-white/90">
                <span aria-hidden className="mt-0.5 text-gold-2">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">Gym membership perk</p>
          <div className="mt-3 rounded-2xl bg-white/5 p-4 ring-1 ring-gold/40 sm:p-5">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/85">
              <span>
                Walk-in rate <span className="font-semibold line-through">{gymMembership.walkIn}/month</span>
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
                <div key={rate.label} className="rounded-xl bg-black/50 px-3 py-4 text-center ring-1 ring-white/15">
                  <p className="text-xs font-semibold tracking-[0.14em] text-white/75 uppercase">{rate.label}</p>
                  <p className="mt-1 text-4xl leading-none font-black text-gold-2">{rate.price}</p>
                  <p className="mt-1 text-xs text-white/75">per month</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Package clients get a reduced rate at {gymMembership.name}, on the same floor you train on. Arranged
              directly with the gym, with no long-term tie-in required.
            </p>
          </div>

          <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">Where we train</p>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            {gymLocation.name}, {gymLocation.lines[0]}, {gymLocation.lines[1]}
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

          <p className="mt-5 text-sm text-white/65">Sessions are subject to availability.</p>
        </div>
      </dialog>
    </div>
  );
}
