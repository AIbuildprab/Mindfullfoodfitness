"use client";

import Link from "next/link";
import { FocusEvent, FormEvent, useEffect, useRef, useState } from "react";
import { btnGold } from "@/components/Brand";
import { planChoices } from "@/lib/content";
import { selectPlan, usePlanState } from "@/lib/plan-store";
import { site } from "@/lib/site";

/** Soft filled fields with a label that floats up once there is something to read. */
const field =
  "peer w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 text-base text-white outline-none transition placeholder:text-transparent hover:border-white/30 focus:border-gold-2 focus:bg-white/10 focus:ring-4 focus:ring-gold-2/20 user-invalid:border-red-400 user-invalid:ring-4 user-invalid:ring-red-400/20";

const floating =
  "pointer-events-none absolute left-4 top-[1.1rem] origin-left text-base text-white/55 transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-gold-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:text-gold-2/90";

const MAX_MESSAGE_HEIGHT = 240;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [firstName, setFirstName] = useState("");
  const { plan, prefill, nonce } = usePlanState();
  const [message, setMessage] = useState("");
  const messageBox = useRef<HTMLTextAreaElement>(null);
  const lastAuto = useRef("");
  const current = useRef("");
  useEffect(() => {
    current.current = message;
  }, [message]);

  // The message box grows with what is typed, so the card stays steady and only scrolls inside once it is tall.
  useEffect(() => {
    const box = messageBox.current;
    if (!box) return;
    box.style.height = "auto";
    const next = Math.min(box.scrollHeight, MAX_MESSAGE_HEIGHT);
    box.style.height = `${next}px`;
    box.style.overflowY = box.scrollHeight > MAX_MESSAGE_HEIGHT ? "auto" : "hidden";
  }, [message, status]);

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

  // `/?plan=yearly#contact` (a link from social or email) opens the form with that plan chosen.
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

  /**
   * On a phone the keyboard covers the lower half of the screen and the browser only nudges the field to just
   * above it. Once the keyboard is up, lift the field to sit right under the header so it and the next one or two
   * fields stay in view while typing.
   */
  function liftField(event: FocusEvent<HTMLFormElement>) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    if (target.type === "checkbox" || target.type === "radio") return;
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    window.setTimeout(() => {
      if (document.activeElement !== target) return;
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      const wrap = target.parentElement ?? target;
      const top = wrap.getBoundingClientRect().top - (window.visualViewport?.offsetTop ?? 0);
      window.scrollTo({ top: window.scrollY + top - header - 20, behavior: "smooth" });
    }, 380);
  }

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
      <div role="status" className="panel-in mt-8 rounded-2xl bg-white/[0.06] px-6 py-10 text-center ring-1 ring-gold-2/40">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-gold-2 text-black">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <path className="check-draw" d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-5 text-2xl font-black text-white">Thanks{firstName ? `, ${firstName}` : ""}. It’s with Paul.</h3>
        <p className="mx-auto mt-2 max-w-sm text-white/75">
          Check your inbox for a confirmation. Paul will come back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            selectPlan(null);
            setMessage("");
            setStatus("idle");
          }}
          className="mt-5 inline-flex min-h-11 items-center px-3 text-sm font-bold text-gold-2 underline decoration-gold-2/50 underline-offset-4 hover:decoration-gold-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onFocus={liftField} className="mt-5 grid gap-x-5 gap-y-4 sm:mt-7 sm:grid-cols-2 sm:gap-y-5 xl:grid-cols-3">
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="relative sm:col-span-2 xl:col-span-1">
        <input
          id="cf-name"
          name="name"
          required
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          placeholder=" "
          className={`${field} h-14 pt-5 pb-1`}
        />
        <label htmlFor="cf-name" className={floating}>
          Your name
        </label>
      </div>
      <div className="relative">
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          placeholder=" "
          className={`${field} h-14 pt-5 pb-1`}
        />
        <label htmlFor="cf-email" className={floating}>
          Email
        </label>
      </div>
      <div className="relative">
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="next"
          placeholder=" "
          className={`${field} h-14 pt-5 pb-1`}
        />
        <label htmlFor="cf-phone" className={floating}>
          Phone (optional)
        </label>
      </div>

      <fieldset className="col-span-full">
        <legend className="block text-sm font-semibold text-white">Which are you asking about?</legend>
        <div role="radiogroup" className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {planChoices.map((choice) => {
            const selected = plan === choice.id;
            return (
              <label
                key={choice.id}
                className={`inline-flex min-h-[3.5rem] cursor-pointer items-center justify-center gap-2 rounded-2xl border px-2 text-center text-sm font-semibold transition duration-200 sm:min-h-11 sm:justify-start sm:rounded-full sm:px-4 ${choice.id === "not-sure" ? "col-span-2" : ""} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-2 ${
                  selected
                    ? "border-gold-2 bg-gradient-to-b from-gold-2 to-gold-deep text-black shadow-[0_6px_18px_rgba(196,173,98,0.3)]"
                    : "border-white/20 bg-white/[0.06] text-white hover:border-gold-2 hover:text-gold-2"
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
                <span>{choice.value}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="relative col-span-full">
        <textarea
          id="cf-message"
          ref={messageBox}
          name="message"
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder=" "
          className={`${field} min-h-28 resize-none overflow-hidden pt-7 pb-3 leading-relaxed`}
        />
        <label htmlFor="cf-message" className={floating}>
          Your message (optional)
        </label>
      </div>

      <div className="col-span-full flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
      <label className="flex min-h-11 items-center gap-3 py-1 text-sm leading-none text-white/75">
        <input name="privacy" type="checkbox" required className="size-5 shrink-0 accent-gold-2" />
        <span>
          I agree to the{" "}
          <Link href="/privacy" className="inline-block py-1 font-semibold text-white underline decoration-gold-2/60 underline-offset-4">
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
        <p aria-live="polite" className="mt-3 text-sm text-red-300">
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
