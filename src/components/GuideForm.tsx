"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function GuideForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "");
    const website = String(data.get("website") ?? "");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "guide", email, website }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (!res.ok || !json.ok) throw new Error("failed");
      setStatus("ok");
      setMessage("Done. Your recipe book is on its way to your inbox. Check spam or promotions if it doesn’t show up.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`Something went wrong. Email ${site.email} and Paul will send you the recipe book.`);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-8 flex max-w-xl flex-col flex-wrap gap-3 sm:flex-row">
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <label className="min-w-0 flex-1">
        <span className="sr-only">Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email Address"
          className="h-12 w-full rounded-lg border border-black/10 px-4 text-base outline-none focus:border-gold"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-12 items-center justify-center rounded-lg bg-gold-deep px-5 text-sm font-semibold text-white hover:bg-gold-2 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send me the guide"}
      </button>
      {message ? (
        <p className={`basis-full text-sm ${status === "error" ? "text-red-700" : "text-neutral-600"}`}>
          {message}
        </p>
      ) : (
        <p className="basis-full text-sm text-neutral-500">You’ll get the PDF by email, plus the odd recipe and training tip from me. Unsubscribe any time.</p>
      )}
    </form>
  );
}
