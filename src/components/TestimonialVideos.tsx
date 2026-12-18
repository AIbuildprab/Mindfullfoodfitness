"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

/** `name` and `result` are optional: with neither, the video stands on its own with no caption. */
export type TestimonialVideo = { src: string; poster?: string; name?: string; result?: string };

export function TestimonialVideos({ items }: { items: readonly TestimonialVideo[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const videos = [...root.querySelectorAll("video")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            video.muted = true;
            void video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.6 },
    );

    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="scroll-row -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-6 sm:scroll-px-8 md:scroll-px-0 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-4 md:justify-items-center md:gap-6 md:overflow-visible md:px-0 md:pb-0"
    >
      {items.map((item, index) => (
        <figure key={item.src} className="shrink-0 snap-start text-center md:w-full">
          <div className="group relative mx-auto aspect-[9/16] w-[68vw] max-w-[270px] overflow-hidden rounded-[28px] bg-black shadow-[0_18px_50px_rgba(0,0,0,0.22)] ring-1 ring-black/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(0,0,0,0.3)] md:w-full md:max-w-[340px]">
            <video
              className="absolute inset-0 h-full w-full bg-black object-cover"
              src={item.src}
              poster={item.poster}
              aria-label={item.name ? `${item.name} testimonial video` : `Client testimonial video ${index + 1}`}
              controls
              muted
              loop
              playsInline
              preload="none"
            />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gold-2" />
          </div>
          {item.name || item.result ? (
            <figcaption className="mt-4">
              {item.name ? <span className="block text-base font-bold">{item.name}</span> : null}
              {item.result ? <span className="mt-0.5 block text-sm text-neutral-600">{item.result}</span> : null}
            </figcaption>
          ) : null}
        </figure>
      ))}
      <figure className="shrink-0 snap-start md:w-full">
        <div className="mx-auto flex aspect-[9/16] w-[68vw] max-w-[270px] flex-col items-center justify-center gap-3 rounded-[28px] bg-forge p-6 text-center text-white shadow-[0_18px_50px_rgba(0,0,0,0.22)] ring-1 ring-gold/60 md:w-full md:max-w-[340px]">
          <p className="text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">There’s more</p>
          <p className="text-2xl leading-tight font-black text-balance">More client stories</p>
          <p className="text-sm text-white/80">
            Videos, results and messages from clients, posted all the time.
          </p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-gold-deep px-4 text-sm font-bold text-white transition hover:bg-gold-2"
          >
            See more on Instagram
          </a>
          <a
            href={site.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/60 px-4 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
          >
            Read Google reviews
          </a>
        </div>
      </figure>
    </div>
  );
}
