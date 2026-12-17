"use client";

import Image from "next/image";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { btnGold } from "@/components/Brand";
import { starterPlan, ultimateExtras, ultimatePlan, yearlyBonuses, type Feature } from "@/lib/content";
import { setBilling, usePlanState } from "@/lib/plan-store";

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.6 14.7 8.8l6.7.6-5.1 4.4 1.6 6.5L12 17.8 6.1 20.3l1.6-6.5L2.6 9.4l6.7-.6L12 2.6Z" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </svg>
  );
}

/** There is no hoodie emoji, so this one is drawn to sit beside the others. */
function HoodieIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 4.5 3.5 7 2 13.5l3 1 1-3V20h12v-8.5l1 3 3-1L20.5 7l-5-2.5" />
      <path d="M8.5 4.5C9 2.2 15 2.2 15.5 4.5" />
      <path d="M8.5 4.5c.4 3 6.6 3 7 0" />
      <path d="M10.6 7.4v3M13.4 7.4v3" />
      <path d="M8.5 15.5h7M8.5 15.5 8 19M15.5 15.5l.5 3.5" />
    </svg>
  );
}

function Glyph({ feature, className = "w-6 text-xl leading-6" }: { feature: Feature; className?: string }) {
  if (feature.icon === "hoodie") {
    return (
      <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center text-black">
        <HoodieIcon className="size-6" />
      </span>
    );
  }
  if (feature.emoji) {
    return (
      <span aria-hidden className={`shrink-0 text-center ${className}`}>
        {feature.emoji}
      </span>
    );
  }
  return <StarIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />;
}

/** A normal included line. */
function Row({ feature }: { feature: Feature }) {
  return (
    <li className="flex gap-3 text-sm font-semibold text-black">
      <Glyph feature={feature} className="w-5 text-lg leading-5" />
      <span>
        {feature.title}
        {feature.text ? (
          <span className="block text-[13px] leading-snug font-normal text-neutral-600">{feature.text}</span>
        ) : null}
      </span>
    </li>
  );
}

/** A yearly-only bonus, included. */
function Bonus({ feature }: { feature: Feature }) {
  return (
    <li className="flex items-start gap-3 rounded-2xl bg-gradient-to-r from-gold/25 via-gold/10 to-gold/25 px-4 py-2.5 ring-1 ring-gold/60">
      <Glyph feature={feature} />
      <span>
        <strong className="block text-[15px] font-extrabold text-black">{feature.title}</strong>
        {feature.text ? <span className="block text-[13px] leading-snug text-neutral-700">{feature.text}</span> : null}
      </span>
    </li>
  );
}

/** The same bonus, as it looks to someone paying monthly: there, and out of reach. */
function Missing({ feature }: { feature: Feature }) {
  return (
    <li className="flex items-start gap-3 px-0.5 text-sm text-neutral-500">
      <LockIcon className="mt-0.5 size-4 shrink-0" />
      <span>
        <span className="sr-only">Not included when paying monthly: </span>
        <span className="line-through decoration-neutral-300">{feature.title}</span>{" "}
        <span className="font-semibold text-gold-deep">Yearly only</span>
      </span>
    </li>
  );
}

function Price({ price, unit, was }: { price: string; unit: string; was?: string }) {
  return (
    <p className="flex flex-wrap items-baseline justify-center gap-x-2.5 text-3xl font-black text-black">
      {was ? (
        <span className="text-xl font-semibold text-neutral-500">
          <span className="sr-only">Usual price </span>
          <s className="decoration-red-600/70 decoration-2">{was}</s>
        </span>
      ) : null}
      <span>
        {price}
        <span className="ml-1 text-base font-semibold text-neutral-600">{unit}</span>
      </span>
    </p>
  );
}

function PlanHead({ tag, name, icon }: { tag: string; name: string; icon: string }) {
  return (
    <div className="text-center">
      <p className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">{tag}</p>
      <h3 className="mt-2 flex items-center justify-center gap-2.5 text-xl font-extrabold text-black">
        <Image src={icon} alt="" width={48} height={48} className="h-8 w-8 brightness-0" />
        {name}
      </h3>
    </div>
  );
}

/**
 * Ultimate first, as one wide card paid yearly (the full offer) or monthly (without the yearly-only extras);
 * Starter sits under it as a slimmer card. Both use the full width on desktop, so neither is a tall column.
 */
export function PricingPlans() {
  const { billing } = usePlanState();
  const yearly = billing === "yearly";
  const option = ultimatePlan.billing[billing];

  return (
    <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:gap-8">
      <article
        id="package-ultimate"
        className="relative flex flex-col rounded-3xl bg-gradient-to-b from-gold/[0.14] via-white to-white p-6 shadow-sm ring-2 ring-gold sm:p-7 lg:grid lg:grid-cols-[0.9fr_1fr_1fr] lg:gap-x-0 lg:p-0"
      >
        <p
          aria-hidden={!yearly}
          className={`absolute top-0 left-1/2 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-gold-deep px-4 py-1.5 text-xs font-bold tracking-[0.14em] whitespace-nowrap text-white uppercase transition duration-300 ${
            yearly ? "opacity-100" : "opacity-0"
          }`}
        >
          <StarIcon className="h-3.5 w-3.5" />
          Best value
        </p>

        {/* On a phone these four blocks stack in this order: choose, what you get, bonuses, button. On desktop they become three columns. */}
        <div className="order-1 lg:col-start-1 lg:row-start-1 lg:px-8 lg:pt-8">
          <PlanHead tag={ultimatePlan.tag} name={ultimatePlan.name} icon={ultimatePlan.icon} />

          <div role="radiogroup" aria-label="How would you like to pay for Ultimate?" className="mx-auto mt-4 grid w-full max-w-sm grid-cols-2 rounded-full bg-neutral-100 p-1 ring-1 ring-black/10">
            {(["yearly", "monthly"] as const).map((key) => {
              const selected = billing === key;
              return (
                <label
                  key={key}
                  className={`flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-full px-3 text-center transition duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep ${
                    selected ? "bg-gold-deep text-white shadow-sm" : "text-neutral-700 hover:text-black"
                  }`}
                >
                  <input
                    type="radio"
                    name="ultimate-billing"
                    value={key}
                    checked={selected}
                    onChange={() => setBilling(key)}
                    className="sr-only"
                  />
                  <span className="text-sm font-bold">{ultimatePlan.billing[key].label}</span>
                  {key === "yearly" ? (
                    <span className={`text-[11px] leading-none font-semibold tracking-wide uppercase ${selected ? "text-white/85" : "text-gold-deep"}`}>
                      Best value
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <div key={billing} className="price-swap">
              <Price price={option.price} unit={option.unit} was={"was" in option ? option.was : undefined} />
            </div>
            <p className="mt-3 text-sm font-semibold text-balance">{ultimatePlan.lead}</p>
            <a
              href="#roadmap"
              className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 transition hover:decoration-gold-deep"
            >
              See your 12-month roadmap
              <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden>
                <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="order-4 pt-6 lg:col-start-1 lg:row-start-2 lg:self-end lg:px-8 lg:pb-8">
          <AskAboutPlan plan={option.plan} className={`${btnGold} sheen w-full`}>
            {option.cta}
          </AskAboutPlan>
        </div>

        <div className="order-2 mt-5 border-t border-black/10 pt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:border-t-0 lg:border-l lg:px-8 lg:py-8">
          <ul className="space-y-2.5">
            <li className="text-xs font-bold tracking-[0.14em] text-neutral-600 uppercase">{ultimatePlan.intro}</li>
            {ultimatePlan.features.map((feature) => (
              <Row key={feature.title} feature={feature} />
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-3 rounded-2xl bg-gold/[0.12] px-4 py-2.5 text-sm font-bold text-black ring-1 ring-gold/40">
            <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full bg-gold-deep text-[11px] leading-none text-white">
              ✓
            </span>
            {ultimatePlan.alsoNote}
          </p>
        </div>

        <div className="order-3 mt-5 border-t border-black/10 pt-4 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:border-t-0 lg:border-l lg:px-8 lg:py-8">
          <p className="text-xs font-bold tracking-[0.14em] text-neutral-600 uppercase">
            {yearly ? "Yearly-only bonuses:" : "Yearly-only, not in monthly:"}
          </p>
          <ul key={billing} className="panel-in mt-3 space-y-2.5">
            {yearlyBonuses.map((feature) =>
              yearly ? <Bonus key={feature.title} feature={feature} /> : <Missing key={feature.title} feature={feature} />,
            )}
          </ul>
          {yearly ? null : (
            <p className="panel-in mt-4 rounded-2xl bg-neutral-100 px-4 py-3 text-sm leading-snug text-neutral-700">
              Monthly gives you the coaching. Paying for the year gives you the coaching, your 12th month free, the
              hoodie and the photoshoot.
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className="mt-1 flex min-h-11 items-center font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
              >
                Switch to yearly
              </button>
            </p>
          )}
        </div>
      </article>

      <article
        id="package-starter"
        className="flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gold/55 sm:p-7 lg:grid lg:grid-cols-[0.9fr_1fr_1fr] lg:gap-x-0 lg:p-0"
      >
        <div className="lg:col-start-1 lg:row-start-1 lg:px-8 lg:pt-8">
          <PlanHead tag={starterPlan.tag} name={starterPlan.name} icon={starterPlan.icon} />
          <div className="mt-4 text-center">
            <Price price={starterPlan.price} unit={starterPlan.unit} />
            <p className="mt-3 text-sm font-semibold text-balance">{starterPlan.lead}</p>
          </div>
        </div>

        <div className="pt-6 lg:col-start-1 lg:row-start-2 lg:self-end lg:px-8 lg:pb-8">
          <AskAboutPlan plan="starter" className={`${btnGold} w-full`}>
            {starterPlan.cta}
          </AskAboutPlan>
        </div>

        <div className="mt-5 border-t border-black/10 pt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:border-t-0 lg:border-l lg:px-8 lg:py-8">
          <ul className="space-y-2.5">
            <li className="text-xs font-bold tracking-[0.14em] text-neutral-600 uppercase">{starterPlan.intro}</li>
            {starterPlan.features.map((feature) => (
              <Row key={feature.title} feature={feature} />
            ))}
          </ul>
        </div>

        <div className="mt-5 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:border-l lg:border-black/10 lg:px-8 lg:py-8">
          <ul className="space-y-2.5">
            <li className="text-xs font-bold tracking-[0.14em] text-neutral-600 uppercase">Not in Starter:</li>
            {ultimateExtras.slice(0, 3).map((feature) => (
              <li key={feature.title} className="flex items-start gap-3 px-0.5 text-sm text-neutral-500">
                <span aria-hidden className="mt-0.5 w-4 shrink-0 text-center">
                  —
                </span>
                <span>
                  <span className="line-through decoration-neutral-300">{feature.title}</span>{" "}
                  <span className="font-semibold text-gold-deep">Ultimate</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-2xl bg-neutral-100 px-4 py-3 text-sm leading-snug text-neutral-700">
            Want Paul’s video feedback on your weekly check-ins and your form, plus 24-hour access to the MFF App?
            <a
              href="#package-ultimate"
              className="mt-1 flex min-h-11 items-center font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
            >
              See Ultimate
            </a>
          </p>
        </div>
      </article>
    </div>
  );
}
