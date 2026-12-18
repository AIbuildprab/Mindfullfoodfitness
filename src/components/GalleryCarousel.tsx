"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { site } from "@/lib/site";

type Item = { before: string; after: string; banner: string };

const arrow =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-deep bg-white text-2xl text-gold-deep shadow-sm transition hover:bg-gold-deep hover:text-white disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-gold-deep";

/**
 * Transformation gallery. On phones it is a swipe row with prev/next buttons and a "3 / 12" counter, so
 * the photos can be browsed without touching them; from `sm` up it is a plain grid and the controls hide.
 * On phones a final "view more on Instagram" card closes the row.
 */
export function GalleryCarousel({ items }: { items: readonly Item[] }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const update = useCallback(() => {
    const row = rowRef.current;
    const first = row?.firstElementChild as HTMLElement | null;
    if (!row || !first) return;
    const step = first.offsetWidth + 16;
    setCurrent(Math.max(0, Math.min(items.length, Math.round(row.scrollLeft / step))));
  }, [items.length]);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    row.addEventListener("scroll", update, { passive: true });
    return () => row.removeEventListener("scroll", update);
  }, [update]);

  function go(delta: number) {
    const row = rowRef.current;
    const first = row?.firstElementChild as HTMLElement | null;
    if (!row || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: delta * (first.offsetWidth + 16), behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <>
      <div
        ref={rowRef}
        className="scroll-row -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
      >
        {items.map((item) => (
          <article
            key={item.before}
            className="w-[84%] shrink-0 snap-center overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm sm:w-auto"
          >
            <Image src="/mff/1000065805-1.webp" alt="" width={1024} height={134} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 84vw" className="h-auto w-full" />
            <BeforeAfter before={item.before} after={item.after} alt="MFF client before and after transformation" />
            <Image src={item.banner} alt="" width={1024} height={260} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 84vw" className="h-auto w-full" />
          </article>
        ))}
        <aside className="flex w-[84%] shrink-0 snap-center flex-col items-center justify-center gap-4 rounded-2xl bg-forge p-6 text-center text-white ring-1 ring-gold/60 sm:hidden">
          <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">That’s a taste</p>
          <p className="text-2xl leading-tight font-black text-balance">More transformations on Instagram</p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold-deep px-5 text-sm font-bold text-white transition hover:bg-gold-2"
          >
            View more on Instagram
          </a>
        </aside>
      </div>
      <div className="mt-4 flex flex-col items-center gap-2 sm:hidden">
        <div className="flex items-center gap-5">
          <button type="button" aria-label="Previous transformation" disabled={current === 0} onClick={() => go(-1)} className={arrow}>
            ‹
          </button>
          <p className="min-w-16 text-center text-sm font-bold text-neutral-700" aria-live="polite">
            {Math.min(current, items.length - 1) + 1} / {items.length}
          </p>
          <button
            type="button"
            aria-label="Next transformation"
            disabled={current === items.length}
            onClick={() => go(1)}
            className={arrow}
          >
            ›
          </button>
        </div>
        <p className="text-xs text-neutral-600">Swipe across, or drag the handle on a photo to compare.</p>
      </div>
    </>
  );
}
