"use client";

import { useEffect, useRef } from "react";

/** `name` and `result` are optional: with neither, the phone stands on its own with no caption. */
export type TestimonialVideo = { src: string; name?: string; result?: string };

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
      className="scroll-row -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-6 sm:scroll-px-8 md:scroll-px-0 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:justify-items-center md:gap-6 md:overflow-visible md:px-0 md:pb-0"
    >
      {items.map((item, index) => (
        <figure key={item.src} className="shrink-0 snap-start text-center">
          <div className="relative mx-auto h-[440px] w-[210px] sm:h-[520px] sm:w-[248px]">
            <div
              aria-hidden
              className="absolute z-0 rounded-[1.6rem] bg-black sm:rounded-[1.85rem]"
              style={{ left: "4.5%", right: "4.5%", top: "1.4%", bottom: "1.4%" }}
            />
            <div
              className="absolute z-20 overflow-hidden rounded-b-[1.35rem] bg-black sm:rounded-b-[1.6rem]"
              style={{ left: "6%", right: "6%", top: "5%", bottom: "2.5%" }}
            >
              <video
                className="absolute inset-x-0 top-1/2 aspect-[9/16] w-full -translate-y-1/2 bg-black object-cover"
                src={item.src}
                aria-label={item.name ? `${item.name} testimonial video` : `Client testimonial video ${index + 1}`}
                controls
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mff/iphone-13-e1742838277438.png"
              alt=""
              width={332}
              height={675}
              className="pointer-events-none absolute inset-0 z-30 h-full w-full"
            />
          </div>
          {item.name || item.result ? (
            <figcaption className="mt-4">
              {item.name ? <span className="block text-base font-bold">{item.name}</span> : null}
              {item.result ? <span className="mt-0.5 block text-sm text-neutral-600">{item.result}</span> : null}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
