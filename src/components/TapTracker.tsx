"use client";

import { useEffect } from "react";

const WHATSAPP = /^https?:\/\/(wa\.me|wa\.link|api\.whatsapp\.com)\//i;

/** Names a tap by where it happened: the floating button, the header, the footer, or the page section it sits in. */
function sourceOf(link: HTMLAnchorElement) {
  const tagged = link.closest<HTMLElement>("[data-tap-source]")?.dataset.tapSource;
  if (tagged) return tagged;
  if (link.hasAttribute("data-site-chrome")) return "floating-button";
  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";
  return link.closest("section[id]")?.id || "page";
}

/**
 * Counts taps on WhatsApp links in the background. One listener for the whole site, so every WhatsApp
 * button is covered, including ones added later. It uses sendBeacon so the tap is logged even as the
 * chat opens, and it never blocks or changes the link.
 */
export function TapTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || !WHATSAPP.test(link.href)) return;
      try {
        const payload = JSON.stringify({ channel: "whatsapp", source: sourceOf(link), page: location.pathname });
        if (!navigator.sendBeacon?.("/api/track", new Blob([payload], { type: "text/plain" }))) {
          void fetch("/api/track", { method: "POST", body: payload, keepalive: true }).catch(() => {});
        }
      } catch {
        // Tracking is best effort; the link still opens.
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
