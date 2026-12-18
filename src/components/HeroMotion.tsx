import Image from "next/image";
import { StrategyCallButton } from "@/components/StrategyCallButton";
import { site } from "@/lib/site";

const GoogleG = () => (
  <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.1z" />
    <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
  </svg>
);

/** The blue "verified" seal, drawn as a scalloped badge with a tick. */
const VerifiedBadge = () => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0 sm:size-6" role="img" aria-label="Verified">
    <path
      fill="#1D9BF0"
      d="M22.5 12c0-1.2-.7-2.2-1.7-2.8.4-1.1.2-2.4-.7-3.3-.9-.9-2.2-1.1-3.3-.7C16.2 4.2 15.2 3.5 14 3.5c-1.2 0-2.2.7-2.8 1.7-1.1-.4-2.4-.2-3.3.7-.9.9-1.1 2.2-.7 3.3C6.2 9.8 5.5 10.8 5.5 12c0 1.2.7 2.2 1.7 2.8-.4 1.1-.2 2.4.7 3.3.9.9 2.2 1.1 3.3.7.6 1 1.6 1.7 2.8 1.7 1.2 0 2.2-.7 2.8-1.7 1.1.4 2.4.2 3.3-.7.9-.9 1.1-2.2.7-3.3 1-.6 1.7-1.6 1.7-2.8z"
      transform="translate(-2 0)"
    />
    <path d="m9 12.2 2.2 2.2 4.3-4.6" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" transform="translate(-2 0)" />
  </svg>
);

const Stars = () => (
  <span className="text-[11px] leading-none tracking-[0.18em] text-gold-2" aria-hidden>
    ★★★★★
  </span>
);

/** Hand-drawn gold line icons for the ticker, so they match the brand instead of the system emoji set. */
function LineIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] text-gold-2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

const OneToOneIcon = () => (
  <LineIcon>
    <circle cx="10.5" cy="8.5" r="3.2" />
    <path d="M4 20c.6-3.7 3.2-5.6 6.5-5.6s5.9 1.9 6.5 5.6" />
    <path d="M19 3.5v4M17 5.5h4" />
  </LineIcon>
);

const CalendarIcon = () => (
  <LineIcon>
    <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
    <path d="M4 10.2h16M8.2 3.5v4M15.8 3.5v4M9.2 15l2 2 3.8-3.8" />
  </LineIcon>
);

const PinIcon = () => (
  <LineIcon>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.4" />
  </LineIcon>
);

/** Phones get a slow ticker instead of the four stat cards; the Google proof is already up in the photo chip. */
const ticker = [
  { icon: <span className="text-lg leading-none">👨‍🍳</span>, text: "Michelin-star kitchen experience", featured: true },
  { icon: <OneToOneIcon />, text: "1:1 personal coaching", featured: false },
  { icon: <CalendarIcon />, text: `Coaching since ${site.established}`, featured: false },
  { icon: <PinIcon />, text: "Online and in Leicester", featured: false },
] as const;

function TickerRun({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ticker.map((item) => (
        <li key={item.text} className="flex shrink-0 items-center pr-5 text-[13px] font-semibold tracking-wide whitespace-nowrap text-white/90">
          {item.featured ? (
            <span className="ticker-featured relative flex items-center gap-2.5 overflow-hidden rounded-full border border-gold-2/70 bg-gradient-to-r from-gold-deep/60 via-gold/25 to-gold-deep/60 py-1 pr-4 pl-1 text-white shadow-[0_0_20px_rgba(196,173,98,0.4)]">
              <span className="grid size-9 place-items-center rounded-full bg-black/40 ring-1 ring-gold-2/70">{item.icon}</span>
              <span className="flex flex-col leading-none">
                <span aria-hidden className="text-[10px] tracking-[0.25em] text-gold-2">★★★</span>
                <span className="mt-1 text-[13px] font-bold">{item.text}</span>
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-gold-2/10 ring-1 ring-gold-2/50">{item.icon}</span>
              {item.text}
            </span>
          )}
          <span aria-hidden className="ml-5 text-gold-2">◆</span>
        </li>
      ))}
    </ul>
  );
}

const ChefHatIcon = () => (
  <LineIcon>
    <path d="M7.5 19v-4.3a3.8 3.8 0 0 1-1.3-7 4.6 4.6 0 0 1 8.3-1.4 3.8 3.8 0 0 1 3.3 5.4 3.8 3.8 0 0 1-1.8 3V19z" />
    <path d="M7.5 16.8h9" />
  </LineIcon>
);

/** The desktop proof points: one gold line icon, a big figure and a small caption each. */
const proof = [
  { value: "Michelin", label: "Star kitchen experience", icon: <ChefHatIcon />, stars: true },
  { value: "1:1", label: "Personal coaching, online or in Leicester", icon: <OneToOneIcon />, stars: false },
  { value: String(site.established), label: "Coaching clients since", icon: <CalendarIcon />, stars: false },
  { value: String(site.reviewsCount), label: "Five-star Google reviews", icon: <GoogleG />, stars: false, verified: true },
] as const;

/** One pass of the desktop proof bar. It repeats the four points twice so a single run is always wider than the screen. */
function StatRun({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {[0, 1].flatMap((copy) =>
        proof.map((item, i) => {
          const featured = i === 0;
          return (
            <li key={`${copy}-${item.label}`} className="flex shrink-0 items-center">
              <div
                className={`relative flex items-center gap-3.5 overflow-hidden whitespace-nowrap ${
                  featured
                    ? "ticker-featured rounded-full border border-gold-2/60 bg-gradient-to-r from-gold-deep/50 via-gold/15 to-transparent py-1.5 pr-7 pl-1.5 shadow-[0_0_28px_-8px_rgba(196,173,98,0.6)]"
                    : "px-1"
                }`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-gold-2/20 to-black/40 ring-1 ring-gold-2/60 [&_svg]:size-5">
                  {item.icon}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="flex items-center gap-2 bg-gradient-to-b from-white via-white to-gold-2 bg-clip-text text-[1.55rem] leading-none font-black tracking-tight text-transparent">
                    {item.value}
                    {"verified" in item ? <VerifiedBadge /> : null}
                    {item.stars ? <span className="bg-none text-[10px] tracking-[0.25em] text-gold-2 [-webkit-text-fill-color:var(--color-gold-2)]">★★★</span> : null}
                  </span>
                  <span className="flex items-center gap-2 font-[family-name:var(--font-open-sans)] text-[10px] font-semibold tracking-[0.16em] text-white/70 uppercase">
                    {item.label}
                    {"verified" in item ? <Stars /> : null}
                  </span>
                </span>
              </div>
              <span aria-hidden className="mx-9 flex h-9 items-center">
                <span className="h-full w-px bg-gradient-to-b from-transparent via-gold-2/60 to-transparent" />
                <span className="-ml-[3px] size-1.5 rotate-45 bg-gold-2" />
              </span>
            </li>
          );
        }),
      )}
    </ul>
  );
}

export function HeroMotion() {
  return (
    <section
      id="home"
      className="hero-root bg-forge-alt relative -mt-[69px] min-h-[100svh] overflow-hidden pt-[30svh] text-white max-sm:flex max-sm:flex-col sm:pt-[52svh] lg:-mt-[79px] lg:min-h-[calc(100dvh-2.25rem)] lg:pt-[150px]"
    >
      {/* Paul, shot against a dark wall: the photo's own background melts into the page so there is no hard edge. */}
      <div
        aria-hidden
        className="hero-photo hero-photo-box absolute inset-x-0 top-0 h-[58svh] max-lg:top-9 max-lg:h-[46svh] max-sm:h-[56svh] max-lg:[mask-image:linear-gradient(to_bottom,transparent,black_70px)] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[56%]"
      >
        <Image
          src="/mff/download-3-2.webp"
          alt=""
          fill
          priority
          className="object-cover object-[50%_0%] lg:object-[50%_12%]"
          sizes="(min-width: 1024px) 56vw, 100vw"
        />
      </div>
      <div className="hero-pop-up absolute top-[88px] left-3 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 py-1.5 pr-3 pl-1.5 shadow-lg backdrop-blur-md lg:hidden">
        <span className="grid size-7 place-items-center rounded-full bg-white">
          <GoogleG />
        </span>
        <span className="flex flex-col leading-none">
          <Stars />
          <span className="mt-1.5 text-[11px] font-semibold tracking-wide text-white">
            {site.reviewsCount} reviews
          </span>
        </span>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #0b0b0c 0%, #0b0b0c 36%, rgba(11,11,12,0.72) 48%, rgba(11,11,12,0) 72%), linear-gradient(0deg, #0b0b0c 0%, rgba(11,11,12,0) 28%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 lg:hidden"
        style={{
          backgroundImage:
            "linear-gradient(0deg, #0b0b0c 0%, #0b0b0c 40%, rgba(11,11,12,0.85) 50%, rgba(11,11,12,0) 66%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 sm:hidden"
        style={{
          backgroundImage: "repeating-radial-gradient(circle at 50% 135%, rgba(196,173,98,0.28) 0 1px, transparent 1px 30px)",
          WebkitMaskImage: "linear-gradient(0deg, #000 0%, transparent 85%)",
          maskImage: "linear-gradient(0deg, #000 0%, transparent 85%)",
        }}
      />
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[120px]"
      />

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col px-4 pb-8 max-sm:flex-1 max-sm:justify-end max-sm:pb-4 lg:min-h-[calc(100dvh-2.25rem-150px-5rem)] lg:pb-10">
        <div className="hero-pop mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-[600px] lg:text-left">
          <p className="font-[family-name:var(--font-open-sans)] text-[13px] font-semibold tracking-[0.22em] text-white/70 uppercase max-sm:hidden max-lg:mx-auto max-lg:inline-flex max-lg:items-center max-lg:gap-2 max-lg:rounded-full max-lg:border max-lg:border-gold-2/40 max-lg:bg-black/40 max-lg:px-3.5 max-lg:py-1.5 max-lg:text-[11px] max-lg:tracking-[0.14em] max-lg:backdrop-blur-sm sm:max-lg:text-xs">
            <span aria-hidden className="size-1.5 rounded-full bg-gold-2 shadow-[0_0_8px_var(--color-gold-2)] lg:hidden" />
            <span>Michelin-kitchen chef turned coach · Online &amp; Leicester</span>
          </p>
          <h1 className="hero-gold-in hero-title mt-3 text-balance max-lg:mt-4 max-sm:mt-0 text-[32px] leading-[1.1] font-black sm:text-[44px] lg:text-[54px] lg:leading-[1.06]">
            LOOK BETTER IN YOUR 40s THAN YOU DID IN YOUR 20s.
          </h1>
          <p className="hero-pop-up mt-3 text-lg leading-snug font-extrabold text-balance text-gold-2 sm:mt-4 sm:text-2xl">
            Lose body fat. Build muscle. Transform your health.
          </p>
          <p className="hero-pop-up hero-lede mx-auto mt-3 max-w-[520px] sm:mt-4 font-[family-name:var(--font-open-sans)] text-[15px] leading-6 text-white/90 sm:text-[18px] sm:leading-7 lg:mx-0">
            <span className="sm:hidden">1:1 coaching from Paul McGann, ex-chef. Lose fat without giving up food you love.</span>
            <span className="max-sm:hidden">
              1:1 coaching from Paul McGann, ex-chef. Eat food you actually enjoy, train with a plan, and lose fat
              without giving up your life.
            </span>
          </p>
          <div className="hero-cta mt-6 flex flex-col items-center gap-1 sm:mt-7 lg:items-start">
            <StrategyCallButton tone="dark" className="w-full sm:w-auto" />
            <a
              href="#pricing"
              className="inline-flex min-h-11 items-center max-sm:hidden font-[family-name:var(--font-open-sans)] text-sm font-medium text-white/75 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
            >
              See the Packages
            </a>
          </div>
        </div>

        <div className="hero-pop-up ticker-mask hero-ticker -mx-4 mt-6 overflow-hidden border-y border-white/10 bg-white/[0.04] py-3 sm:hidden">
          <div className="ticker-track flex w-max">
            <TickerRun />
            <TickerRun hidden />
          </div>
        </div>

        {/* Phones: a gold seam and a scroll cue sit under the ticker, with rings rising from the bottom edge. */}
        <div aria-hidden className="hero-cue mt-4 flex flex-col items-center sm:hidden">
          <span className="flex w-full items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-2/60" />
            <span className="size-1.5 rotate-45 bg-gold-2" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-2/60" />
          </span>
          <span className="hero-cue-label mt-3 text-[10px] font-semibold tracking-[0.35em] text-white/60 uppercase">Scroll</span>
          <span className="mt-1 flex flex-col items-center text-gold-2">
            {[0, 1].map((i) => (
              <svg
                key={i}
                viewBox="0 0 24 24"
                className="-mt-1.5 size-5 motion-safe:animate-pulse"
                style={{ animationDelay: `${i * 0.35}s`, opacity: i === 0 ? 0.5 : 1 }}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            ))}
          </span>
        </div>
      </div>

      {/* Tablets and desktops: the four proof points live in one slow moving bar along the foot of the hero. Hover pauses it. */}
      <div className="hero-pop-up ticker-mask ticker-pause relative hidden h-[5rem] items-center overflow-hidden border-t border-gold-2/30 bg-gradient-to-b from-black/60 to-black/90 backdrop-blur-sm sm:flex">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-2/70 to-transparent" />
        <div className="ticker-track flex w-max" style={{ animationDuration: "70s" }}>
          <StatRun />
          <StatRun hidden />
        </div>
      </div>
    </section>
  );
}
