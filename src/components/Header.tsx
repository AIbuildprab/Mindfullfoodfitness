"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { askAbout } from "@/lib/plan-store";
import { nav, navGroups, site } from "@/lib/site";

function LockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </svg>
  );
}

const lockedNote = "Sign in is locked for now";

function Social({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition hover:text-gold-2"
    >
      {children}
    </a>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const [mGroup, setMGroup] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const solid = scrolled || open || pathname === "/privacy" || pathname === "/terms" || pathname === "/login" || pathname === "/dashboard" || pathname === "/signup" || pathname.startsWith("/dashboard") || pathname.startsWith("/coach") || pathname.startsWith("/account");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const bar = progressRef.current;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const ids = ["home", ...nav.map((item) => item.id)];

    const update = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      let currentTop = -Infinity;
      for (const id of ids) {
        const node = document.getElementById(id);
        if (!node) continue;
        const top = node.getBoundingClientRect().top + window.scrollY;
        if (top <= probe && top >= currentTop) {
          current = id;
          currentTop = top;
        }
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        const last = [...ids].reverse().find((id) => document.getElementById(id));
        if (last) current = last;
      }
      setActive(current);
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const close = () => {
    setOpen(false);
    setMGroup(null);
  };

  /** "Enquire" in the menu: on the home page open the form directly, elsewhere follow the link. */
  const enquire = (event: MouseEvent<HTMLAnchorElement>) => {
    close();
    if (pathname !== "/") return;
    event.preventDefault();
    window.setTimeout(() => askAbout("not-sure"), 60);
  };

  return (
    <>
      <div data-site-chrome className="hidden border-b border-gold/30 bg-[#0b0b0c] text-white lg:block">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-1">
          <div className="flex min-w-0 items-center gap-1 font-[family-name:var(--font-open-sans)] text-[13px] text-white/70">
            <a href={site.phoneHref} className="inline-flex min-h-8 items-center gap-2 rounded-full px-3 transition hover:text-gold-2">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-gold-2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
              </svg>
              {site.phoneDisplay}
            </a>
            <span aria-hidden className="h-3 w-px bg-white/15" />
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center px-3 transition hover:text-gold-2">
              WhatsApp
            </a>
            <span aria-hidden className="h-3 w-px bg-white/15" />
            <a href={`mailto:${site.email}`} className="inline-flex min-h-8 items-center px-3 transition hover:text-gold-2">
              Email
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Social href={site.facebook} label="Facebook">
              <svg viewBox="0 0 512 512" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
              </svg>
            </Social>
            <Social href={site.instagram} label="Instagram">
              <svg viewBox="0 0 448 512" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
              </svg>
            </Social>
            <Social href={site.youtube} label="YouTube">
              <svg viewBox="0 0 576 512" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
              </svg>
            </Social>
          </div>
        </div>
      </div>

      <header
        data-site-chrome
        className={`sticky top-0 z-50 border-b border-white/5 text-white transition-colors duration-300 ${
          solid ? "bg-black" : "bg-black lg:bg-black/[0.07]"
        }`}
      >
        <div
          ref={progressRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gold"
        />
        <div
          className={`mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 transition-[padding] duration-300 ${
            scrolled ? "py-2 lg:py-2.5" : "py-3 lg:py-3.5"
          }`}
        >
          <Link href="/#home" onClick={close} aria-label="Mindfull Food Fitness, home" className="inline-flex min-h-11 shrink-0 items-center">
            <Image
              src="/brand/Logo_Inverted.png"
              alt="Mindfull Food Fitness"
              width={132}
              height={32}
              className="h-7 w-auto lg:h-8"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          <nav
            className="hidden min-w-0 flex-1 items-center justify-end gap-x-3 font-[family-name:var(--font-open-sans)] text-[14px] font-medium lg:flex"
            aria-label="Menu"
          >
            {navGroups.map((entry) => {
              if ("items" in entry) {
                const current = entry.items.some((item) => item.id === active);
                const expanded = group === entry.id;
                return (
                  <div
                    key={entry.id}
                    className="relative"
                    onMouseEnter={() => setGroup(entry.id)}
                    onMouseLeave={() => setGroup(null)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setGroup(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setGroup(null);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-haspopup="true"
                      onClick={() => setGroup(expanded ? null : entry.id)}
                      className={`inline-flex items-center gap-1.5 border-b-2 px-2 py-1.5 whitespace-nowrap transition ${
                        current || expanded ? "border-gold text-gold" : "border-transparent text-white hover:text-gold"
                      }`}
                    >
                      {entry.label}
                      <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} fill="none" aria-hidden>
                        <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div
                      className={`absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-3 transition duration-200 ${
                        expanded ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                      }`}
                    >
                      <ul className="overflow-hidden rounded-xl border border-white/10 bg-black/95 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur">
                        {entry.items.map((item) => (
                          <li key={item.id}>
                            <Link
                              href={item.href}
                              onClick={() => setGroup(null)}
                              tabIndex={expanded ? undefined : -1}
                              aria-current={active === item.id ? "true" : undefined}
                              className={`block rounded-lg px-3.5 py-2.5 text-[14px] transition hover:bg-white/10 hover:text-gold ${
                                active === item.id ? "text-gold" : "text-white"
                              }`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              }
              const current = active === entry.id;
              return (
                <Link
                  key={entry.id}
                  href={entry.href}
                  aria-current={current ? "true" : undefined}
                  className={`border-b-2 px-2 py-1.5 whitespace-nowrap transition ${
                    current ? "border-gold text-gold" : "border-transparent text-white hover:text-gold"
                  }`}
                >
                  {entry.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            disabled
            title={lockedNote}
            aria-label={`Sign in (${lockedNote.toLowerCase()})`}
            className="hidden shrink-0 cursor-not-allowed items-center gap-2 rounded-full border border-white/15 px-3.5 py-2.5 font-[family-name:var(--font-open-sans)] text-[14px] font-medium text-white/45 lg:inline-flex"
          >
            <LockIcon />
            <span className="hidden xl:inline">Sign in</span>
          </button>

          <div className="ml-auto flex items-center gap-2 lg:hidden">
          <Link
            href="/#contact"
            onClick={(event) => enquire(event)}
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-gradient-to-b from-gold-2 to-gold-deep px-5 font-[family-name:var(--font-open-sans)] text-sm font-bold text-black shadow-[0_4px_16px_rgba(196,173,98,0.28)] transition active:scale-95"
          >
            Enquire
          </Link>
          <button
            type="button"
            className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
              open ? "border-gold-2 bg-gold-2/10" : "border-white/25"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-[2px] rounded-full bg-white transition-all duration-300 ${open ? "top-1/2 w-5 -translate-y-1/2 rotate-45 bg-gold-2" : "top-0 w-5"}`} />
              <span className={`absolute top-1/2 right-0 h-[2px] -translate-y-1/2 rounded-full bg-white transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
              <span className={`absolute left-0 h-[2px] rounded-full bg-white transition-all duration-300 ${open ? "top-1/2 w-5 -translate-y-1/2 -rotate-45 bg-gold-2" : "bottom-0 w-5"}`} />
            </span>
          </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="menu-in fixed inset-0 -z-10 flex flex-col overflow-y-auto bg-[#0b0b0c] px-6 pt-[4.5rem] pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:hidden"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 80% 45% at 100% 0%, rgba(196,173,98,0.22), transparent 70%), radial-gradient(ellipse 70% 40% at 0% 100%, rgba(134,113,47,0.26), transparent 72%)",
            }}
          >
            {/* Rings rising from the bottom edge, the same motif as the hero. */}
            <div
              aria-hidden
              className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-80"
              style={{
                backgroundImage: "repeating-radial-gradient(circle at 100% 110%, rgba(196,173,98,0.22) 0 1px, transparent 1px 34px)",
                WebkitMaskImage: "linear-gradient(0deg, #000, transparent 90%)",
                maskImage: "linear-gradient(0deg, #000, transparent 90%)",
              }}
            />
            <p className="menu-item flex items-center gap-3 font-[family-name:var(--font-open-sans)] text-[11px] font-semibold tracking-[0.35em] text-gold-2 uppercase" style={{ "--i": 0 } as CSSProperties}>
              Menu
              <span className="h-px flex-1 bg-gradient-to-r from-gold-2/60 to-transparent" />
            </p>
            <nav className="mt-1 font-[family-name:var(--font-open-sans)]" aria-label="Menu">
              {navGroups.map((entry, idx) => {
                const number = String(idx + 1).padStart(2, "0");
                const row = "flex min-h-[clamp(3.5rem,8.6svh,4.5rem)] w-full items-center gap-4 text-left";
                const label = "text-[28px] leading-none font-extrabold tracking-tight transition-colors";
                if ("items" in entry) {
                  const expanded = mGroup === entry.id;
                  const current = entry.items.some((item) => item.id === active);
                  return (
                    <div key={entry.id} className="menu-item border-b border-white/10" style={{ "--i": idx + 1 } as CSSProperties}>
                      <button type="button" aria-expanded={expanded} onClick={() => setMGroup(expanded ? null : entry.id)} className={row}>
                        <span className="w-6 text-xs font-semibold tabular-nums text-gold-2/80">{number}</span>
                        <span className={`${label} ${expanded || current ? "text-gold-2" : "text-white"}`}>{entry.label}</span>
                        <span className={`ml-auto grid size-8 place-items-center rounded-full border transition-all duration-300 ${expanded ? "rotate-45 border-gold-2 bg-gold-2 text-black" : "border-white/25 text-gold-2"}`}>
                          <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden>
                            <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                          </svg>
                        </span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                          <div className="flex flex-wrap gap-2 pt-0.5 pb-4 pl-10">
                            {entry.items.map((item) => (
                              <Link
                                key={item.id}
                                href={item.href}
                                onClick={close}
                                tabIndex={expanded ? undefined : -1}
                                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-[15px] font-medium transition active:scale-95 ${
                                  active === item.id
                                    ? "border-gold-2 bg-gold-2 text-black"
                                    : "border-gold-2/40 bg-white/[0.04] text-white hover:border-gold-2"
                                }`}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
                const current = active === entry.id;
                return (
                  <Link
                    key={entry.id}
                    href={entry.href}
                    onClick={close}
                    className={`menu-item border-b border-white/10 ${row}`}
                    style={{ "--i": idx + 1 } as CSSProperties}
                  >
                    <span className="w-6 text-xs font-semibold tabular-nums text-gold-2/80">{number}</span>
                    <span className={`${label} ${current ? "text-gold-2" : "text-white"}`}>{entry.label}</span>
                    <span aria-hidden className={`ml-auto size-2 rounded-full bg-gold-2 transition-opacity ${current ? "opacity-100" : "opacity-0"}`} />
                  </Link>
                );
              })}
            </nav>

            <div className="menu-item mt-auto space-y-3 pt-6" style={{ "--i": 7 } as CSSProperties}>
              <Link
                href="/#contact"
                onClick={(event) => enquire(event)}
                className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-gold-2 to-gold-deep px-6 font-[family-name:var(--font-open-sans)] text-base font-bold text-black shadow-[0_8px_26px_rgba(196,173,98,0.3)] transition active:scale-[0.98]"
              >
                Enquire Now
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={site.phoneHref}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold-2/50 bg-white/[0.04] font-[family-name:var(--font-open-sans)] text-[15px] font-medium text-white transition active:bg-white/10"
                >
                  <svg viewBox="0 0 24 24" className="size-4 text-gold-2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                  </svg>
                  Call
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25d366] font-[family-name:var(--font-open-sans)] text-[15px] font-semibold text-white transition active:scale-[0.98]"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M4 20l1.2-4.1A8 8 0 1 1 8.2 19L4 20Z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex size-10 items-center justify-center rounded-full bg-[#1877f2] text-white ring-1 ring-white/15">
                    <svg viewBox="0 0 512 512" className="size-4" fill="currentColor" aria-hidden>
                      <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
                    </svg>
                  </a>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex size-10 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)] text-white ring-1 ring-white/15"
                  >
                    <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <rect x="4" y="4" width="16" height="16" rx="4.5" />
                      <circle cx="12" cy="12" r="3.6" />
                      <circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" />
                    </svg>
                  </a>
                  <a href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex size-10 items-center justify-center rounded-full bg-[#ff0000] text-white ring-1 ring-white/15">
                    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
                      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
                    </svg>
                  </a>
                </div>
                <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-open-sans)] text-[13px] text-white/45">
                  <LockIcon className="size-3.5" />
                  Sign in locked
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
