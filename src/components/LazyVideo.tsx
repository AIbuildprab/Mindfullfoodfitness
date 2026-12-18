"use client";

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";

/**
 * A video that only starts downloading once it is about to scroll into view.
 * A plain autoPlay video fetches its whole file the moment the page loads, even when it sits far down the page.
 */
export function LazyVideo({ src, ...rest }: VideoHTMLAttributes<HTMLVideoElement> & { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={near ? src : undefined} {...rest} />;
}
