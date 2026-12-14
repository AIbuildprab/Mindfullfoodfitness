"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { btnGold } from "@/components/Brand";
import { planChoices } from "@/lib/content";
import { selectPlan, usePlanState } from "@/lib/plan-store";
import { site } from "@/lib/site";

const input =
  "mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 text-base text-black outline-none transition placeholder:text-neutral-400 focus:border-gold-deep focus:ring-4 focus:ring-gold/25 user-invalid:border-red-500 user-invalid:ring-4 user-invalid:ring-red-500/15";

const label = "block text-sm font-semibold text-black";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [firstName, setFirstName] = useState("");
  const { plan, prefill, nonce } = usePlanState();
  const [message, setMessage] = useState("");
  const lastAuto = useRef("");
  const current = useRef("");
  useEffect(() => {
    current.current = message;
  }, [message]);

  // Fill the message with the chosen plan's opening line, but never overwrite words the visitor typed.
  useEffect(() => {
    if (prefill === null) {
      if (current.current === lastAuto.current) setMessage("");
      lastAuto.current = "";
      return;
    }
    if (current.current.trim() === "" || current.current === lastAuto.current) setMessage(prefill);
    lastAuto.current = prefill;
  }, [prefill, nonce]);

  // `/?plan=12-months#contact` (a link from social or email) opens the form with that plan chosen.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("plan");
    const match = planChoices.find((choice) => choice.id === wanted);
    if (match) selectPlan(match.id);
  }, []);

  // A package card sent the visitor here: pulse the form so they see where they landed.
  useEffect(() => {
    if (nonce === 0) return;
    const card = document.getElementById("contact-card");
    const timer = window.setTimeout(() => {
      if (!card) return;
      card.classList.remove("pkg-flash");
      void card.offsetWidth;
      card.classList.add("pkg-flash");
    }, 600);
    return () => window.clearTimeout(timer);
  }, [nonce]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind: "apply" }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (!res.ok || !json.ok) throw new Error("failed");
      setFirstName(String(data.name ?? "").trim().split(/\s+/)[0] ?? "");
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="panel-in mt-8 rounded-2xl bg-neutral-50 px-6 py-10 text-center ring-1 ring-gold/30">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-gold-deep text-white">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <path className="check-draw" d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-5 text-2xl font-black text-black">Thanks{firstName ? `, ${firstName}` : ""}. It’s with Paul.</h3>
        <p className="mx-auto mt-2 max-w-sm text-neutral-700">
          Check your inbox for a confirmation. Paul will come back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            selectPlan(null);
            setMessage("");
            setStatus("idle");
          }}
          className="mt-5 inline-flex min-h-11 items-center px-3 text-sm font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 grid gap-x-5 gap-y-4 sm:mt-7 sm:grid-cols-2 sm:gap-y-5 xl:grid-cols-3">
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <label className={`${label} sm:col-span-2 xl:col-span-1`}>
        Your name
        <input
          name="name"
          required
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          placeholder="Jane Smith"
          className={`${input} h-12`}
        />
      </label>
      <label className={label}>
        Email
        <input
          name="email"
          type="email"
          required
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          placeholder="you@example.com"
          className={`${input} h-12`}
        />
      </label>
      <label className={label}>
        Phone <span className="font-normal text-neutral-500">(optional)</span>
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="next"
          placeholder="07123 456789"
          className={`${input} h-12`}
        />
      </label>

      <fieldset className="col-span-full">
        <legend className={label}>Which are you asking about?</legend>
        <div role="radiogroup" className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {planChoices.map((choice) => {
            const selected = plan === choice.id;
            return (
              <label
                key={choice.id}
                className={`inline-flex min-h-[3.5rem] cursor-pointer items-center justify-center gap-2 rounded-2xl border px-2 text-center text-sm font-semibold transition duration-200 sm:min-h-11 sm:justify-start sm:rounded-full sm:px-4 ${choice.id === "not-sure" ? "col-span-2" : ""} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep ${
                  selected
                    ? "border-gold-deep bg-gold-deep text-white shadow-sm"
                    : "border-neutral-300 bg-white text-neutral-800 hover:border-gold-deep hover:text-gold-deep"
                }`}
              >
                <input
                  type="radio"
                  name="plan"
                  value={choice.value}
                  checked={selected}
                  required
                  onChange={() => selectPlan(choice.id)}
                  className="sr-only"
                />
                {selected ? (
                  <svg viewBox="0 0 12 12" className="hidden size-3 sm:block" fill="none" aria-hidden>
                    <path d="m2 6.5 2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
                <span className="flex flex-col items-center leading-tight sm:block">
                  {choice.value}
                  {choice.price ? (
                    <span className={`text-xs font-medium sm:text-sm ${selected ? "text-white/85" : "text-neutral-500"}`}>
                      <span className="hidden sm:inline"> · </span>
                      {choice.price}
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className={`${label} col-span-full`}>
        Your message <span className="font-normal text-neutral-500">(optional)</span>
        <textarea
          name="message"
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Your goals, or anything you’d like to ask about the package"
          className={`${input} resize-y py-3`}
        />
      </label>

      <div className="col-span-full flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
      <label className="flex min-h-11 items-start gap-3 py-1 text-sm text-neutral-700">
        <input name="privacy" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-gold-deep" />
        <span>
          I agree to the{" "}
          <Link href="/privacy" className="inline-block py-2 font-semibold text-black underline decoration-gold/60 underline-offset-4">
            privacy policy
          </Link>
          .
        </span>
      </label>

      <div className="xl:text-right">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${btnGold} w-full min-h-14 disabled:opacity-60 sm:min-h-12 sm:w-auto`}
        >
          {status === "sending" ? "Sending…" : "Send My Enquiry"}
        </button>
        <p aria-live="polite" className="mt-3 text-sm text-red-700">
          {status === "error" ? (
            <>
              Something went wrong. Please email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold underline">
                {site.email}
              </a>{" "}
              instead.
            </>
          ) : null}
        </p>
      </div>
      </div>
    </form>
  );
}
