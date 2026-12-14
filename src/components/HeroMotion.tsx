import Image from "next/image";
import { btnGold, Kicker } from "@/components/Brand";
import { site } from "@/lib/site";

export function HeroMotion() {
  return (
    <section
      id="home"
      className="relative isolate -mt-[69px] min-h-[100svh] overflow-hidden bg-black pt-[min(19rem,35svh)] text-white sm:pt-[22rem] lg:-mt-[79px] lg:min-h-[calc(100dvh-2.25rem)] lg:pt-[144px]"
    >
      {/* Paul in the studio: right-hand portrait on desktop, full-bleed and dimmed on phones. */}
      <div aria-hidden className="hero-photo absolute inset-x-0 top-0 h-[60%] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[58%]">
        <Image
          src="/mff/fallback.webp"
          alt=""
          fill
          priority
          className="object-cover object-[50%_10%]"
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
        {/* Silent loop of the About-section clip; sound stays in About. Hidden for reduced motion. */}
        <video
          aria-hidden
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover object-[50%_10%] motion-reduce:hidden"
          src="/mff/hero-loop.mp4"
          poster="/mff/fallback.webp"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="auto"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #000 0%, #000 34%, rgba(0,0,0,0.78) 52%, rgba(0,0,0,0.15) 100%), linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 32%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 lg:hidden"
        style={{
          backgroundImage:
            "linear-gradient(0deg, #000 0%, #000 38%, rgba(0,0,0,0.55) 56%, rgba(0,0,0,0.1) 74%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-gold/25 blur-[120px]"
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-16 lg:pb-16">
          <div className="hero-pop mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
            <Kicker
              className="!text-white justify-center lg:justify-start"
              iconClassName="h-8 w-8"
              style={{ fontSize: "1.5rem", lineHeight: "2rem", gap: "0.75rem" }}
            >
              Mindfull Food Fitness
            </Kicker>
            <h1 className="hero-gold-in mt-4 text-balance text-[32px] leading-[1.15] font-black sm:text-[42px] sm:leading-[50px] lg:text-[56px] lg:leading-[64px]">
              The Last Coach <span className="text-gold">You&apos;ll Ever Need</span>
            </h1>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 font-[family-name:var(--font-open-sans)] text-[16px] leading-6 font-normal text-white lg:justify-start">
              {["Mindset", "Nutrition", "Training"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <svg viewBox="0 0 512 512" className="h-4 w-4 shrink-0" aria-hidden fill="#A68D41">
                    <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <div className="hero-pop-up mx-auto mt-5 max-w-[612px] space-y-3 font-[family-name:var(--font-open-sans)] text-[15px] leading-6 font-normal text-white sm:text-[17px] sm:leading-[26px] lg:mx-0">
              <p>Stop chasing quick fixes. Start building a body you understand.</p>
              <p className="hidden sm:block">
                No gimmicks. No guesswork. Just expert coaching, real food, smart training and the knowledge to own
                your results for life.
              </p>
              <p>I’ll help you transform your body — then teach you how to keep it.</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={`${btnGold} w-full sm:w-auto`}>
                Book a Free Strategy Call
              </a>
              <a
                href="#pricing"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-white/70 bg-transparent px-6 py-2.5 font-[family-name:var(--font-open-sans)] text-[15px] font-medium text-white transition hover:border-white hover:bg-white hover:text-black sm:w-auto"
              >
                See the Packages
              </a>
            </div>
          </div>
        </div>
    </section>
  );
}
