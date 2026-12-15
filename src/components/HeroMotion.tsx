import Image from "next/image";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { btnGold } from "@/components/Brand";
import { gymLocation } from "@/lib/content";
import { site } from "@/lib/site";

const proof = [
  { value: String(site.reviewsCount), label: "Five-star Google reviews" },
  { value: "17+ yrs", label: "Professional chef, Michelin-star kitchens" },
  { value: String(site.established), label: "Coaching since" },
  { value: "1:1", label: `Online, or in person at ${gymLocation.name}` },
] as const;

export function HeroMotion() {
  return (
    <section
      id="home"
      className="bg-forge-alt relative -mt-[69px] min-h-[100svh] overflow-hidden pt-[50svh] text-white sm:pt-[52svh] lg:-mt-[79px] lg:min-h-[calc(100dvh-2.25rem)] lg:pt-[150px]"
    >
      {/* Paul, shot against a dark wall: the photo's own background melts into the page so there is no hard edge. */}
      <div
        aria-hidden
        className="hero-photo absolute inset-x-0 top-0 h-[58svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[56%]"
      >
        <Image
          src="/mff/download-3-2.webp"
          alt=""
          fill
          priority
          className="object-cover object-[50%_8%] lg:object-[50%_12%]"
          sizes="(min-width: 1024px) 56vw, 100vw"
        />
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
        className="hero-glow pointer-events-none absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[120px]"
      />

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col px-4 pb-8 lg:min-h-[calc(100dvh-2.25rem-150px)] lg:pb-10">
        <div className="hero-pop mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-[600px] lg:text-left">
          <p className="font-[family-name:var(--font-open-sans)] text-[13px] font-semibold tracking-[0.22em] text-white/70 uppercase">
            Leicester PT · Online coaching
          </p>
          <h1 className="hero-gold-in mt-3 text-balance text-[38px] leading-[1.08] font-black sm:text-[48px] lg:text-[64px] lg:leading-[1.05]">
            The Last Coach You&apos;ll Ever Need
          </h1>
          <p className="hero-pop-up mx-auto mt-5 max-w-[520px] font-[family-name:var(--font-open-sans)] text-[16px] leading-7 text-white/90 sm:text-[18px] lg:mx-0">
            Expert 1:1 coaching in mindset, nutrition and training. I&rsquo;ll help you transform your body, then teach
            you how to keep it.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <AskAboutPlan
              plan="not-sure"
              message="Hi Paul, I'd like to know how MFF coaching could work for me. A bit about my goals: "
              className={`${btnGold} w-full sm:w-auto`}
            >
              Start Your Enquiry
            </AskAboutPlan>
            <a
              href="#pricing"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-white/70 bg-transparent px-6 py-2.5 font-[family-name:var(--font-open-sans)] text-[15px] font-medium text-white transition hover:border-white hover:bg-white hover:text-black sm:w-auto"
            >
              See the Packages
            </a>
          </div>
        </div>

        <dl className="hero-pop-up mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4 lg:mt-auto">
          {proof.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse justify-end text-center sm:border-l sm:border-gold-2/40 sm:pl-6 sm:first:border-l-0 sm:first:pl-0 lg:text-left"
            >
              <dt className="mt-1.5 font-[family-name:var(--font-open-sans)] text-[12px] leading-4 font-medium tracking-[0.12em] text-white/75 uppercase">
                {item.label}
              </dt>
              <dd className="text-3xl leading-none font-black text-white sm:text-4xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
