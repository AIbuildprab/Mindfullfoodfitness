import type { CSSProperties, ReactNode } from "react";

export function Dumbbell({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="#A68D41">
      <path d="M32 15.467h-3.147v-6.4h-3.2v-2.667h-4.267v9.067h-10.667v-9.067h-4.267v2.667h-3.2v6.4h-3.253v1.067h3.253v6.4h3.2v2.667h4.267v-9.067h10.667v9.067h4.267v-2.667h3.2v-6.4h3.147v-1.067zM4.32 21.867v-11.733h2.133v11.733h-2.133zM9.653 24.533h-2.133v-17.067h2.133v17.067zM24.587 24.533h-2.133v-17.067h2.133v17.067zM27.787 21.867h-2.133v-11.733h2.133v11.733z" />
    </svg>
  );
}

export function Kicker({
  children,
  className = "",
  iconClassName = "h-4 w-4",
  style,
}: {
  children: ReactNode;
  className?: string;
  iconClassName?: string;
  style?: CSSProperties;
}) {
  return (
    <p
      style={style}
      className={`flex items-center gap-2 text-sm font-semibold text-gold ${className}`}
    >
      <Dumbbell className={iconClassName} />
      {children}
    </p>
  );
}

/**
 * One section heading for the whole page: dumbbell kicker, display title and optional lede.
 * `align="split"` centres on phones and left-aligns from lg (for two-column sections).
 */
export function SectionHeading({
  kicker,
  children,
  lede,
  align = "center",
  tone = "light",
  className = "",
}: {
  kicker?: string;
  children: ReactNode;
  lede?: ReactNode;
  align?: "center" | "split";
  tone?: "light" | "dark";
  className?: string;
}) {
  const position = align === "center" ? "text-center" : "text-center lg:text-left";
  const justify = align === "center" ? "justify-center" : "justify-center lg:justify-start";
  return (
    <div className={`${position} ${className}`}>
      {kicker ? (
        <Kicker className={`${justify} ${tone === "dark" ? "!text-gold-2" : ""}`} iconClassName="h-6 w-6" style={{ fontSize: "1.3125rem", lineHeight: "1.875rem", gap: "0.75rem" }}>
          {kicker}
        </Kicker>
      ) : null}
      <h2 className={`${kicker ? "mt-3" : ""} text-4xl font-black text-balance sm:text-[2.75rem] sm:leading-[1.12]`}>{children}</h2>
      {lede ? (
        <p
          className={`mt-4 max-w-2xl text-pretty ${align === "center" ? "mx-auto" : "mx-auto lg:mx-0"} ${
            tone === "dark" ? "text-white/85" : "text-neutral-700"
          }`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}

export const btnGold =
  "inline-flex min-h-12 items-center justify-center rounded-full border-2 border-gold-deep bg-gold-deep px-[30px] py-[15px] font-[family-name:var(--font-open-sans)] text-base font-medium text-white transition hover:bg-transparent hover:text-gold-deep";

export const btnOutline =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-gold bg-transparent px-7 py-3 text-sm font-semibold text-gold transition hover:bg-gold-deep hover:text-white";
