import { site } from "@/lib/site";

/**
 * The one primary action on the page: book the free strategy call. Same words and link everywhere it appears.
 * `tone="dark"` is for use on the dark hero and footer panels, where the hover fill needs to stay readable.
 */
export function StrategyCallButton({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const hover = tone === "dark" ? "hover:bg-transparent hover:text-gold-2" : "hover:bg-transparent hover:text-gold-deep";
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`sheen inline-flex min-h-12 items-center justify-center rounded-full border-2 border-gold-deep bg-gold-deep px-5 py-3.5 text-center font-[family-name:var(--font-open-sans)] text-[15px] leading-snug font-semibold text-white transition sm:px-[30px] sm:text-base ${hover} ${className}`}
    >
      {site.strategyCallLabel}
    </a>
  );
}
