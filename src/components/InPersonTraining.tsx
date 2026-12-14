"use client";

import { useState } from "react";
import { btnGold } from "@/components/Brand";
import { InfoDialog } from "@/components/InfoDialog";
import { Reveal } from "@/components/Reveal";
import { gymLocation, gymMembership, inPersonIncludes, inPersonPricing } from "@/lib/content";

const iconProps = { viewBox: "0 0 24 24", className: "size-5", fill: "none", stroke: "currentColor", strokeWidth: 1.8 } as const;

const money = (value: number) => `£${Number.isInteger(value) ? value : value.toFixed(2)}`;

const plans = [
  { id: "single", label: "Single session" },
  { id: "block", label: `${inPersonPricing.blockSessions}-session block` },
] as const;

export function InPersonTraining() {
  const [plan, setPlan] = useState<(typeof plans)[number]["id"]>("single");
  const { perSession, blockSessions, blockDiscount } = inPersonPricing;
  const blockPer = perSession * (1 - blockDiscount);
  const blockTotal = blockPer * blockSessions;
  const shown = plan === "single" ? perSession : blockPer;

  return (
    <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-black text-balance sm:text-5xl">
          Train With Me <span className="text-gold">In Person</span>
        </h2>
        <p className="mt-4 text-lg text-white/85 text-pretty">
          One-to-one sessions in Leicester. Real-time coaching, limited spaces.
        </p>
      </Reveal>

      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <Reveal from="left" className="h-full">
          <div className="flex h-full flex-col rounded-3xl bg-black/60 p-6 ring-1 ring-gold/45 sm:p-8">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-gold-deep/25 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-gold uppercase">
              <span aria-hidden className="relative flex size-2">
                <span className="live-dot absolute inline-flex size-full rounded-full bg-gold" />
                <span className="relative inline-flex size-2 rounded-full bg-gold" />
              </span>
              Limited spaces
            </p>

            <div
              role="radiogroup"
              aria-label="Session type"
              className="mt-6 inline-flex w-full rounded-full bg-white/10 p-1 sm:w-fit"
            >
              {plans.map((item) => {
                const selected = item.id === plan;
                return (
                  <label
                    key={item.id}
                    className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold whitespace-nowrap transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold sm:flex-none ${
                      selected ? "bg-gold-deep text-white shadow-sm" : "text-white/75 hover:text-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="in-person-plan"
                      value={item.id}
                      checked={selected}
                      onChange={() => setPlan(item.id)}
                      className="sr-only"
                    />
                    {item.label}
                  </label>
                );
              })}
            </div>

            <div className="mt-6 flex items-end gap-3" aria-live="polite">
              <span key={plan} className="price-swap text-7xl leading-none font-black tracking-tight sm:text-8xl">
                {money(shown)}
              </span>
              <span className="pb-2 text-lg font-semibold text-white/75">per session</span>
            </div>
            <p className="mt-3 min-h-6 text-white/85">
              {plan === "single" ? (
                <>Pay as you go, book when you’re ready.</>
              ) : (
                <>
                  <strong className="font-bold text-gold">{Math.round(blockDiscount * 100)}% off.</strong>{" "}
                  {money(blockTotal)} for {blockSessions} sessions.
                </>
              )}
            </p>

            <a href="#contact" className={`${btnGold} sheen mt-8 w-full sm:w-fit`}>
              Enquire About a Session
            </a>
            <p className="mt-3 text-sm text-white/65">Subject to availability.</p>
          </div>
        </Reveal>

        <Reveal from="right" className="h-full">
          <div className="flex h-full flex-col justify-center gap-3">
            <InfoDialog
              label="What’s included"
              hint="Everything in every session"
              title="Every session includes"
              icon={
                <svg {...iconProps} aria-hidden>
                  <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            >
              <ul className="space-y-3">
                {inPersonIncludes.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-snug text-white/90">
                    <span aria-hidden className="mt-0.5 text-gold">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </InfoDialog>

            <InfoDialog
              label="Gym membership perk"
              hint={`Coaching clients save up to ${gymMembership.saving}/month`}
              title="Discounted gym membership"
              icon={
                <svg {...iconProps} aria-hidden>
                  <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
                  <path d="M2.5 10h19" />
                </svg>
              }
            >
              <p className="text-white/80">
                Package clients get a reduced rate at {gymMembership.name}, on the same floor you train on. Standard
                walk-in rate <span className="line-through">{gymMembership.walkIn}/month</span>.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: "Cash", price: gymMembership.cash },
                  { label: "Card", price: gymMembership.card },
                ].map((rate) => (
                  <div key={rate.label} className="rounded-2xl bg-white/5 px-4 py-5 text-center ring-1 ring-white/15">
                    <p className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">{rate.label}</p>
                    <p className="mt-1 text-4xl font-black text-gold">{rate.price}</p>
                    <p className="text-sm text-white/70">per month</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-white/75">
                Arranged directly with the gym. No long-term tie-in required.
              </p>
            </InfoDialog>

            <InfoDialog
              label="Where we train"
              hint={gymLocation.name}
              title={gymLocation.name}
              lazy
              icon={
                <svg {...iconProps} aria-hidden>
                  <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
              }
            >
              <p className="leading-relaxed text-white/85">
                {gymLocation.lines[0]}
                <br />
                {gymLocation.lines[1]}
              </p>
              <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/15">
                <iframe
                  title={`Map of ${gymLocation.name}`}
                  src={gymLocation.mapEmbed}
                  className="h-56 w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={gymLocation.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnGold} mt-5 w-full`}
              >
                Get Directions
              </a>
            </InfoDialog>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
