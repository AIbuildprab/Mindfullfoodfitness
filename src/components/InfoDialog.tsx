"use client";

import { useId, useRef, useState, type ReactNode } from "react";

/**
 * A tappable row that opens a native <dialog> with more detail. The browser handles
 * focus trapping, Esc to close and returning focus to the row; a click on the backdrop
 * also closes it. `lazy` mounts the content (e.g. a map iframe) only once first opened.
 */
export function InfoDialog({
  label,
  hint,
  icon,
  title,
  lazy = false,
  children,
}: {
  label: string;
  hint: string;
  icon: ReactNode;
  title: string;
  lazy?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [opened, setOpened] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpened(true);
          ref.current?.showModal();
        }}
        className="group flex min-h-[4.5rem] w-full items-center gap-4 rounded-2xl border border-white/15 bg-black/45 px-4 py-3 text-left transition duration-300 hover:border-gold hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/70 text-gold transition duration-300 group-hover:bg-gold-deep group-hover:text-white">
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-bold text-white">{label}</span>
          <span className="block text-sm text-white/70">{hint}</span>
        </span>
        <svg
          viewBox="0 0 12 12"
          className="size-3.5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          aria-hidden
        >
          <path d="m4 2 4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="info-dialog"
        onClick={(event) => {
          if (event.target === ref.current) ref.current?.close();
        }}
      >
        <div className="max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#101010] p-6 text-white ring-1 ring-gold/50 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id={titleId} className="text-2xl font-black">
              {title}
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
          <div className="mt-4">{!lazy || opened ? children : null}</div>
        </div>
      </dialog>
    </>
  );
}
