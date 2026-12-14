import Image from "next/image";
import { BeforeAfter } from "@/components/BeforeAfter";
import { btnGold, SectionHeading } from "@/components/Brand";
import { ContactForm } from "@/components/ContactForm";
import { GuideForm } from "@/components/GuideForm";
import { HeroMotion } from "@/components/HeroMotion";
import { InPersonTraining } from "@/components/InPersonTraining";
import { PromiseCard } from "@/components/PromiseCard";
import { PlanDetails } from "@/components/PlanDetails";
import { Reveal } from "@/components/Reveal";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { Roadmap } from "@/components/Roadmap";
import { TermPicker } from "@/components/TermPicker";
import { TestimonialVideos } from "@/components/TestimonialVideos";
import {
  exclusivePerks,
  gallery,
  included,
  includedInBoth,
  nutritionPoints,
  packages,
  promisePoints,
  testimonialVideos,
} from "@/lib/content";
import { site } from "@/lib/site";

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.6 14.7 8.8l6.7.6-5.1 4.4 1.6 6.5L12 17.8 6.1 20.3l1.6-6.5L2.6 9.4l6.7-.6L12 2.6Z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroMotion />

      <section id="testimonials" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Client Stories"
              lede="Real clients, in their own words, on what changed once they stopped chasing quick fixes."
              className="mx-auto max-w-3xl"
            >
              Hear It From <span className="text-gold">My Clients</span>
            </SectionHeading>
          </Reveal>
          <TestimonialVideos items={testimonialVideos} />
        </div>
      </section>

      <section id="programme" className="bg-black py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal from="left" className="text-center lg:text-left">
            <SectionHeading
              kicker="The Programme"
              align="split"
              tone="dark"
              lede="This isn’t a programme. It’s a rebuild — the knowledge, structure and mindset to stay in control of your body for life."
            >
              MFF 12-Month Body <span className="text-gold">&amp; Lifestyle Transformation</span>
            </SectionHeading>
            <dl className="mt-8 grid gap-6 text-left sm:grid-cols-3">
              {[
                { title: "Mindset first", text: "The habits and accountability that make the rest stick." },
                { title: "Then nutrition", text: "Food you enjoy, built around your life." },
                { title: "Then training", text: "Progressive plans, at the gym or at home." },
              ].map((step) => (
                <div key={step.title} className="border-t border-gold/50 pt-4">
                  <dt className="font-bold text-gold">{step.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white/75">{step.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
              <a href="#roadmap" className={`${btnGold} w-full sm:w-auto`}>
                See Your 12-Month Roadmap
              </a>
              <a
                href="#pricing"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-white/70 px-6 py-2.5 font-[family-name:var(--font-open-sans)] text-[15px] font-medium text-white transition hover:border-white hover:bg-white hover:text-black sm:w-auto"
              >
                See the Packages
              </a>
            </div>
          </Reveal>
          <Reveal from="right" className="order-first lg:order-none">
            <div className="rise-rtl relative pr-3.5 pb-3.5 sm:pr-4 sm:pb-4">
              <div
                aria-hidden
                className="absolute top-3.5 right-0 bottom-0 left-3.5 rounded-2xl bg-gold sm:top-4 sm:left-4"
              />
              <Image
                src="/mff/img.webp"
                alt="Mindfull Food Fitness coaching"
                width={919}
                height={1024}
                className="relative z-10 w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="roadmap" className="relative overflow-hidden bg-white py-16 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url(/mff/roadmap-bg.webp)",
            backgroundRepeat: "repeat",
            backgroundPosition: "center left",
            backgroundSize: "contain",
          }}
        />
        <Roadmap />
      </section>

      <section id="mff-nutrition" className="bg-[#fafafa] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal from="left">
            <Image
              src="/mff/9954.jpg"
              alt="Food prepared for MFF nutrition coaching"
              width={819}
              height={1024}
              className="w-full rounded-2xl object-cover"
            />
          </Reveal>
          <Reveal from="up" delay={80} className="text-center lg:text-left">
            <SectionHeading kicker="MFF Nutrition" align="split">
              The MFF <span className="text-gold">Nutrition System</span>
            </SectionHeading>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Most coaches hand you a meal plan. I teach you how to build meals that fit your life and your goals —
              because I’ve lived both sides: the chef and the coach.
            </p>
            <p className="mt-4 font-semibold text-gold">You’ll learn how to:</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {nutritionPoints.map((point) => (
                <article key={point.title} className="rounded-2xl bg-white p-4 text-center shadow-sm lg:text-left">
                  <Image src={point.icon} alt="" width={48} height={48} className="mx-auto h-12 w-12 lg:mx-0" />
                  <h3 className="mt-3 text-base font-semibold">{point.title}</h3>
                </article>
              ))}
            </div>
            <p className="mt-5 text-neutral-700">
              By the end you can plan, cook and adjust your own food. That’s the part that means you never need a coach
              again.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="whats-included" className="bg-black py-12 text-white sm:py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal from="left" className="text-center lg:text-left">
            <SectionHeading kicker="Included" align="split" tone="dark">
              What&apos;s <span className="text-gold">Included</span>
            </SectionHeading>
            <p className="mt-4 text-white/70">Included in every package:</p>
            <div className="mt-4 grid gap-x-8 gap-y-3 text-left sm:grid-cols-2">
              {[included.slice(0, 4), included.slice(4)].map((column) => (
                <ul key={column[0]} className="space-y-3">
                  {column.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed">
                      <span
                        aria-hidden
                        className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-gold text-[9px] leading-none text-gold"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </Reveal>
          <Reveal from="right" className="mx-auto w-full max-w-md">
            <div className="relative h-[340px] overflow-hidden rounded-2xl sm:h-[400px]">
              <Image
                src="/mff/17019.webp"
                alt="MFF fitness and nutrition coaching support"
                fill
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="gallery" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading kicker="Gallery">
            Transformations <span className="text-gold">Gallery</span>
          </SectionHeading>
          <div className="scroll-row -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {gallery.map((item) => (
              <article key={item.before} className="w-[84%] shrink-0 snap-center overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm sm:w-auto">
                <Image src="/mff/1000065805-1.webp" alt="" width={1024} height={134} className="h-auto w-full" />
                <BeforeAfter before={item.before} after={item.after} alt="MFF client before and after transformation" />
                <Image src={item.banner} alt="" width={1024} height={260} className="h-auto w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="relative overflow-hidden bg-[#202020] py-16 text-white sm:py-[70px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            backgroundImage: "url(/mff/reviews-bg.svg)",
            backgroundRepeat: "repeat",
            backgroundPosition: "center",
            backgroundSize: "600px",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading tone="dark">
            What <span className="text-gold">Clients Say</span>
          </SectionHeading>
          <a
            href={site.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex min-h-11 items-center justify-center text-center text-sm text-white/80 hover:text-white"
          >
            {site.reviewsCount} five-star reviews on Google
          </a>
          <ReviewCarousel />
        </div>
      </section>

      <section id="pricing" className="bg-[#fafafa] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            kicker="Pricing"
            lede="Two ways in. Every phase is included in both; only the length of time together differs."
            className="mx-auto max-w-3xl"
          >
            Invest In The Result. <span className="text-gold">Not Another Quick Fix</span>
          </SectionHeading>
          <div className="mx-auto mt-8 grid max-w-5xl items-stretch gap-8 lg:grid-cols-2 lg:gap-6">
            {packages.map((item) => {
              const featured = "highlighted" in item && item.highlighted;
              return (
                <article
                  key={item.id}
                  id={`package-${item.id}`}
                  className={`lift relative flex h-full flex-col rounded-3xl p-6 shadow-sm sm:p-7 ${
                    featured
                      ? "bg-gradient-to-b from-gold/[0.12] via-white to-white ring-2 ring-gold"
                      : "bg-white ring-1 ring-gold/55"
                  }`}
                >
                  {"badge" in item && item.badge ? (
                    <p className="absolute top-0 left-1/2 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-gold-deep px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-white uppercase">
                      <StarIcon className="h-3.5 w-3.5" />
                      {item.badge}
                    </p>
                  ) : null}
                  <div className="text-center">
                    <p className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">{item.tag}</p>
                    <h3 className="mt-2 flex items-center justify-center gap-2.5 text-xl font-extrabold text-black">
                      <Image src={item.icon} alt="" width={48} height={48} className="h-8 w-8 brightness-0" />
                      {item.kicker}
                    </h3>
                    {"save" in item && item.save ? (
                      <p className="mt-1 text-sm font-semibold text-gold-deep">{item.save}</p>
                    ) : null}
                  </div>
                  {"terms" in item ? (
                    <TermPicker terms={item.terms} />
                  ) : (
                    <div className="mt-4 text-center">
                      <p className="text-3xl font-black">{item.priceLabel}</p>
                    </div>
                  )}
                  <div className="mt-4 text-center">
                    <p className="text-sm font-semibold">{item.lead}</p>
                    {"note" in item && item.note ? (
                      <p className="mt-1 text-sm text-neutral-700">{item.note}</p>
                    ) : null}
                    {featured ? (
                      <a
                        href="#roadmap"
                        className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 transition hover:decoration-gold-deep"
                      >
                        See your 12-month roadmap
                        <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden>
                          <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ) : null}
                  </div>
                  <ul className="mt-5 space-y-2.5 border-t border-black/10 pt-5">
                    <li className="flex gap-3 text-sm font-semibold text-black">
                      <span aria-hidden className="text-gold-deep">
                        ✓
                      </span>
                      All four MFF phases, start to finish
                    </li>
                    <li className="flex gap-3 text-sm font-semibold text-black">
                      <span aria-hidden className="text-gold-deep">
                        ✓
                      </span>
                      Everything in the full list below
                    </li>
                    {exclusivePerks.map((perk) =>
                      featured ? (
                        <li
                          key={perk.title}
                          className="sheen relative flex items-start gap-3 rounded-2xl bg-gradient-to-r from-gold/25 via-gold/10 to-gold/25 px-4 py-3 ring-1 ring-gold/60"
                        >
                          <StarIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                          <span>
                            <strong className="block text-[15px] font-extrabold text-black">{perk.title}</strong>
                            <span className="block text-[13px] leading-snug text-neutral-700">{perk.text}</span>
                          </span>
                        </li>
                      ) : (
                        <li key={perk.title} className="flex items-start gap-3 px-1 text-sm text-neutral-400">
                          <span aria-hidden className="mt-0.5 w-4 shrink-0 text-center">
                            —
                          </span>
                          <span>
                            <span className="line-through decoration-neutral-300">{perk.title}</span>{" "}
                            <span className="font-semibold text-gold-deep">12-month only</span>
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                  <div className="mt-auto pt-6">
                    <a
                      href={site.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btnGold} w-full ${featured ? "sheen" : ""}`}
                    >
                      {item.cta}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mx-auto mt-6 max-w-5xl rounded-3xl bg-white px-6 py-3 shadow-sm ring-1 ring-black/5 sm:px-8">
            <PlanDetails label="Everything included in both packages">
              <ul className="grid gap-x-8 gap-y-3 pb-3 sm:grid-cols-2 lg:grid-cols-3">
                {includedInBoth.map((point) => (
                  <li key={point.title} className="flex gap-2.5 text-sm leading-snug text-neutral-700">
                    <span aria-hidden className="text-gold-deep">
                      ✓
                    </span>
                    <span>
                      <strong className="font-bold text-black">{point.title}</strong>
                      {point.text ? <span className="block text-[13px] text-neutral-600">{point.text}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
            </PlanDetails>
          </div>

          <span id="book" className="block scroll-mt-28" />
          <Reveal className="mt-10 rounded-3xl bg-white p-6 text-center shadow-sm sm:p-10">
            <h3 className="text-xl font-black tracking-wide uppercase">Not sure which option is right for you?</h3>
            <p className="mx-auto mt-4 max-w-2xl">You don’t have to figure it out alone.</p>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={`${btnGold} sheen mt-5`}>
              Book a Free Strategy Call
            </a>
            <p className="mx-auto mt-5 max-w-md">
              We’ll look at where you are now, where you want to go and whether MFF is the right fit for you.
            </p>
            <p className="mx-auto mt-4 max-w-2xl">No pressure. No hard sell. Just a straight conversation.</p>
          </Reveal>
        </div>
      </section>

      <section id="in-person" className="relative isolate overflow-hidden py-16 text-white sm:py-20">
        <Image src="/mff/gym.webp" alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/[0.82]" />
        <InPersonTraining />
      </section>

      <section id="promise" className="bg-white px-4 py-16 sm:px-8 sm:py-[70px]">
        <PromiseCard>
          <div className="relative z-10 bg-black px-5 pt-6 pb-10 text-white sm:px-[60px] sm:py-[70px]">
            <h2 className="text-3xl leading-tight font-bold sm:text-4xl sm:leading-[50px]">
              The MFF <span className="text-gold">Promise</span>
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed">
              This isn’t about quick fixes, trends, or six-week plans. It’s about teaching you how to fuel your body with
              precision, train with purpose, and live with balance — for life.
            </p>
            <p className="mt-5 font-bold">You’ll learn how to:</p>
            <ul className="mt-3 space-y-2">
              {promisePoints.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <svg viewBox="0 0 512 512" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden fill="#A68D41">
                    <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-xl text-sm leading-relaxed italic">
              At the end of this journey, you won’t just have a new body — you’ll have the knowledge and mindset to stay
              in control for life. That’s the promise: you won’t need me — or anyone else — again.
            </p>
          </div>
        </PromiseCard>
      </section>

      <section id="about" className="bg-[#fafafa] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal from="left" className="relative mx-auto w-full max-w-md">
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
                  src="/mff/Hero.mp4"
                  poster="/mff/fallback.webp"
                  aria-label="Paul McGann introducing Mindfull Food Fitness"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
              <img
                src="/mff/iphone-13-e1742838277438.png"
                alt=""
                width={332}
                height={675}
                className="pointer-events-none absolute inset-0 z-30 h-full w-full"
              />
            </div>
            <div className="rise-ltr absolute top-8 left-0 z-30 flex items-center gap-3 rounded-2xl bg-gold-deep px-4 py-3 text-white shadow-lg sm:top-12">
              <Image src="/mff/muscle.png" alt="" width={40} height={40} className="h-10 w-10" />
              <p className="leading-tight">
                <span className="block text-sm font-black">17 yrs in Michelin kitchens</span>
                <span className="mt-1 block text-[11px] font-semibold tracking-wide uppercase">
                  Coaching since {site.established}
                </span>
              </p>
            </div>
          </Reveal>
          <Reveal from="right" className="text-center lg:text-left">
            <SectionHeading kicker="About Paul" align="split">
              The Story <span className="text-gold">Behind MFF</span>
            </SectionHeading>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-neutral-700">
              <p>
                For 17 years I worked in Michelin-star kitchens. Food, discipline and performance under pressure —
                every day.
              </p>
              <p>
                Then personal loss, and watching my own family struggle with their health, changed how I saw all of
                it. There had to be a better way. That’s what took me from the kitchen to coaching. Since 2018 I’ve
                helped clients rebuild their nutrition, energy and body through strategies that fit real life — not a
                diet you abandon in week six. I work in a set order: mindset first, then nutrition, then training. Get
                the first two right and the training finally sticks.
              </p>
              <p>
                <strong>My mission is simple:</strong> results that last, without extreme diets or routines you can’t
                keep.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={`${btnGold} w-full sm:w-auto`}>
                Book a Free Strategy Call
              </a>
              <a
                href="#pricing"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-gold-deep px-6 py-2.5 font-[family-name:var(--font-open-sans)] text-[15px] font-medium text-gold-deep transition hover:bg-gold-deep hover:text-white sm:w-auto"
              >
                See the Packages
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="relative flex min-h-[400px] items-center py-[70px]"
        style={{
          backgroundImage: "url(/mff/guide-bg.webp)",
          backgroundPosition: "center center",
          backgroundRepeat: "repeat",
          backgroundSize: "contain",
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#FAFAFA]/65" />
        <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-8">
          <Reveal from="pop">
            <SectionHeading kicker="Start with the free guide">
              High protein <span className="text-gold">Indian vegan</span> recipe book
            </SectionHeading>
          </Reveal>
          <Reveal delay={160}>
            <GuideForm />
          </Reveal>
        </div>
      </section>

      <section id="contact" className="bg-white px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[20px] bg-gold-deep text-white shadow-[0_0_40px_rgba(0,0,0,0.06)] lg:grid-cols-[minmax(280px,38%)_1fr]">
          <div className="relative h-full min-h-[260px] sm:min-h-[420px] lg:min-h-0">
            <Image
              src="/mff/download-3.webp"
              alt="Paul McGann"
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-black/35 lg:bg-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-center sm:p-8 lg:text-left">
              <h2 className="text-[26px] leading-[1.35] font-semibold">
                Ready To Rebuild Your
                <br />
                Body & Life?
              </h2>
              <div className="my-4 h-px w-full bg-white/30" />
              <a href={`mailto:${site.email}`} className="flex items-center justify-center gap-3 text-left lg:justify-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center text-gold">
                  <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path strokeLinejoin="round" d="M3.5 7.5h17v11h-17z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8 12 13.5 20.5 8" />
                  </svg>
                </span>
                <span>
                  <span className="block text-lg leading-none font-bold">Email Us</span>
                  <span className="mt-1 block text-sm">{site.email}</span>
                </span>
              </a>
              <p className="mt-2 flex flex-wrap items-center justify-center gap-x-5 text-sm lg:justify-start">
                <a href={site.phoneHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {site.phoneDisplay}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  WhatsApp
                </a>
              </p>
            </div>
          </div>
          <div className="px-5 py-8 text-center sm:px-10 sm:py-12 lg:px-12 lg:text-left">
            <h2 className="text-4xl leading-tight font-bold">
              Get in <span className="text-black">Touch</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/95 sm:text-base lg:mx-0">
              Only a few spaces open each quarter, so every client gets my full attention. Apply below — or book a free
              call if you’d rather talk first.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
