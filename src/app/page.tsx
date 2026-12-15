import Image from "next/image";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { btnGold, SectionHeading } from "@/components/Brand";
import { ContactForm } from "@/components/ContactForm";
import { GuideForm } from "@/components/GuideForm";
import { HeroMotion } from "@/components/HeroMotion";
import { OneOffSession } from "@/components/OneOffSession";
import { PromiseCard } from "@/components/PromiseCard";
import { PlanDetails } from "@/components/PlanDetails";
import { Reveal } from "@/components/Reveal";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { Roadmap } from "@/components/Roadmap";
import { TestimonialVideos } from "@/components/TestimonialVideos";
import {
  gallery,
  included,
  nutritionPoints,
  packages,
  promisePoints,
  reviewHighlights,
  testimonialVideos,
  ultimateExtras,
  ultimateFullList,
} from "@/lib/content";
import { site } from "@/lib/site";

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.6 14.7 8.8l6.7.6-5.1 4.4 1.6 6.5L12 17.8 6.1 20.3l1.6-6.5L2.6 9.4l6.7-.6L12 2.6Z" />
    </svg>
  );
}

/** There is no hoodie emoji, so this one is drawn to sit beside the others. */
function HoodieIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8.5 4.5 3.5 7 2 13.5l3 1 1-3V20h12v-8.5l1 3 3-1L20.5 7l-5-2.5" />
      <path d="M8.5 4.5C9 2.2 15 2.2 15.5 4.5" />
      <path d="M8.5 4.5c.4 3 6.6 3 7 0" />
      <path d="M10.6 7.4v3M13.4 7.4v3" />
      <path d="M8.5 15.5h7M8.5 15.5 8 19M15.5 15.5l.5 3.5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroMotion />

      <section id="testimonials" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Client Stories"
              lede={`A few of the many people I’ve coached, in their own words. There are more stories on Instagram and ${site.reviewsCount} five-star Google reviews below.`}
              className="mx-auto max-w-3xl"
            >
              Real Clients. <span className="text-gold">Real Results</span>
            </SectionHeading>
          </Reveal>
          <TestimonialVideos items={testimonialVideos} />
          <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:mt-10 md:grid-cols-3">
            {reviewHighlights.map((item) => (
              <figure key={item.name} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <blockquote className="text-sm leading-relaxed text-neutral-800">“{item.quote}”</blockquote>
                <figcaption className="mt-3 flex items-center justify-between gap-3 text-sm font-bold">
                  {item.name}
                  <span className="text-xs font-semibold text-gold-deep">Google review</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-sm font-semibold">
            <a href="#reviews" className="inline-flex min-h-11 items-center text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep">
              Read all {site.reviewsCount} reviews
            </a>
            <span aria-hidden className="mx-2 text-neutral-400">
              ·
            </span>
            <a href="#gallery" className="inline-flex min-h-11 items-center text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep">
              See the transformations
            </a>
          </p>
        </div>
      </section>

      <section id="programme" className="bg-forge py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="The Programme"
              tone="dark"
              lede="This isn’t a programme. It’s a rebuild: mindset first, then nutrition, then training."
              className="mx-auto max-w-3xl"
            >
              MFF 12-Month Body <span className="text-gold-2">&amp; Lifestyle Transformation</span>
            </SectionHeading>
          </Reveal>
          <div className="mt-12 sm:mt-14">
            <Roadmap />
          </div>
        </div>
      </section>

      <section id="mff-nutrition" className="bg-cream py-16 sm:py-20">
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

      <section id="whats-included" className="bg-forge-alt py-12 text-white sm:py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal from="left" className="text-center lg:text-left">
            <SectionHeading kicker="Included" align="split" tone="dark">
              What&apos;s <span className="text-gold">Included</span>
            </SectionHeading>
            <p className="mt-4 text-white/70">Included in Ultimate and Ultimate Yearly:</p>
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

      <section id="gallery" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading kicker="Gallery">
            Transformations <span className="text-gold">Gallery</span>
          </SectionHeading>
          <GalleryCarousel items={gallery} />
        </div>
      </section>

      <section id="reviews" className="relative overflow-hidden bg-[#202020] py-10 text-white sm:py-[70px]">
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
            className="mt-1 hidden min-h-11 items-center justify-center text-center text-sm text-white/80 hover:text-white sm:flex"
          >
            {site.reviewsCount} five-star reviews on Google
          </a>
          <ReviewCarousel />
        </div>
      </section>

      <section id="pricing" className="bg-cream py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            kicker="Pricing"
            lede="Online 1:1 coaching with Paul, with a plan for every budget. Start lighter with Starter, or get the full Ultimate experience monthly or yearly."
            className="mx-auto max-w-3xl"
          >
            Invest In The Result. <span className="text-gold">Not Another Quick Fix</span>
          </SectionHeading>
          <div className="mx-auto mt-10 grid max-w-6xl items-stretch gap-8 lg:grid-cols-3 lg:gap-6">
            {packages.map((item) => {
              const featured = "highlighted" in item && item.highlighted;
              return (
                <article
                  key={item.id}
                  id={`package-${item.id}`}
                  className={`lift relative flex h-full flex-col rounded-3xl p-6 shadow-sm sm:p-7 lg:px-6 lg:py-6 ${
                    featured
                      ? "order-first bg-gradient-to-b from-gold/[0.14] via-white to-white ring-2 ring-gold lg:order-none"
                      : "bg-white ring-1 ring-gold/55"
                  }`}
                >
                  {"badge" in item && item.badge ? (
                    <p className="absolute top-0 left-1/2 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-gold-deep px-4 py-1.5 text-xs font-bold tracking-[0.14em] whitespace-nowrap text-white uppercase">
                      <StarIcon className="h-3.5 w-3.5" />
                      {item.badge}
                    </p>
                  ) : null}
                  <div className="text-center">
                    <p className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">{item.tag}</p>
                    <h3 className="mt-2 flex items-center justify-center gap-2.5 text-xl font-extrabold text-black">
                      <Image src={item.icon} alt="" width={48} height={48} className="h-8 w-8 brightness-0" />
                      {item.name}
                    </h3>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="flex flex-wrap items-baseline justify-center gap-x-2.5 text-4xl font-black text-black">
                      {"was" in item ? (
                        <span className="text-xl font-semibold text-neutral-500">
                          <span className="sr-only">Usual price </span>
                          <s className="decoration-red-600/70 decoration-2">{item.was}</s>
                        </span>
                      ) : null}
                      <span>
                        {item.price}
                        <span className="ml-1 text-base font-semibold text-neutral-600">{item.unit}</span>
                      </span>
                    </p>
                    {"save" in item && item.save ? (
                      <p className="mt-2 inline-flex rounded-full bg-gold-deep px-3.5 py-1 text-sm font-bold text-white">
                        {item.save}
                      </p>
                    ) : null}
                    <p className="mt-3 text-sm font-semibold">{item.lead}</p>
                    {featured ? (
                      <a
                        href="#roadmap"
                        className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 transition hover:decoration-gold-deep"
                      >
                        See your 12-month roadmap
                        <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden>
                          <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ) : null}
                  </div>
                  <ul className="mt-4 space-y-2.5 border-t border-black/10 pt-4">
                    <li className="text-xs font-bold tracking-[0.14em] text-neutral-600 uppercase">{item.intro}</li>
                    {item.features.map((feature) =>
                      featured ? (
                        <li
                          key={feature.title}
                          className="sheen relative flex items-start gap-3 rounded-2xl bg-gradient-to-r from-gold/25 via-gold/10 to-gold/25 px-4 py-2.5 ring-1 ring-gold/60"
                        >
                          {"icon" in feature && feature.icon === "hoodie" ? (
                            <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center text-black">
                              <HoodieIcon className="size-6" />
                            </span>
                          ) : "emoji" in feature && feature.emoji ? (
                            <span aria-hidden className="w-6 shrink-0 text-center text-xl leading-6">
                              {feature.emoji}
                            </span>
                          ) : (
                            <StarIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                          )}
                          <span>
                            <strong className="block text-[15px] font-extrabold text-black">{feature.title}</strong>
                            {"text" in feature && feature.text ? (
                              <span className="block text-[13px] leading-snug text-neutral-700">{feature.text}</span>
                            ) : null}
                          </span>
                        </li>
                      ) : (
                        <li key={feature.title} className="flex gap-3 text-sm font-semibold text-black">
                          {"emoji" in feature && feature.emoji ? (
                            <span aria-hidden className="w-5 shrink-0 text-center text-lg leading-5">
                              {feature.emoji}
                            </span>
                          ) : (
                            <span aria-hidden className="text-gold-deep">
                              ✓
                            </span>
                          )}
                          <span>
                            {feature.title}
                            {"text" in feature && feature.text ? (
                              <span className="block text-[13px] leading-snug font-normal text-neutral-600">
                                {feature.text}
                              </span>
                            ) : null}
                          </span>
                        </li>
                      ),
                    )}
                    {item.id === "starter"
                      ? ultimateExtras.slice(0, 3).map((feature) => (
                          <li key={feature.title} className="flex items-start gap-3 px-0.5 text-sm text-neutral-500">
                            <span aria-hidden className="mt-0.5 w-4 shrink-0 text-center">
                              —
                            </span>
                            <span>
                              <span className="line-through decoration-neutral-300">{feature.title}</span>{" "}
                              <span className="font-semibold text-gold-deep">Ultimate</span>
                            </span>
                          </li>
                        ))
                      : null}
                  </ul>
                  {"alsoNote" in item ? (
                    <p className="mt-3 flex items-center gap-3 rounded-2xl bg-gold/[0.12] px-4 py-2.5 text-sm font-bold text-black ring-1 ring-gold/40">
                      <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full bg-gold-deep text-[11px] leading-none text-white">
                        ✓
                      </span>
                      {item.alsoNote}
                    </p>
                  ) : null}
                  <div className="mt-auto pt-6">
                    <AskAboutPlan plan={item.plan} className={`${btnGold} w-full ${featured ? "sheen" : ""}`}>
                      {item.cta}
                    </AskAboutPlan>
                  </div>
                </article>
              );
            })}
          </div>

          <OneOffSession />

          <div className="mx-auto mt-6 max-w-6xl rounded-3xl bg-white px-6 py-3 shadow-sm ring-1 ring-black/5 sm:px-8">
            <PlanDetails label="Everything inside Ultimate and Ultimate Yearly">
              <ul className="grid gap-x-8 gap-y-3 pb-3 sm:grid-cols-2 lg:grid-cols-3">
                {ultimateFullList.map((point) => (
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
            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={`${btnGold} sheen`}>
                Book a Free Strategy Call
              </a>
              <AskAboutPlan
                plan="not-sure"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-gold-deep px-6 py-2.5 font-[family-name:var(--font-open-sans)] text-[15px] font-medium text-gold-deep transition hover:bg-gold-deep hover:text-white"
              >
                Or Send Paul a Message
              </AskAboutPlan>
            </div>
            <p className="mx-auto mt-5 max-w-md">
              We’ll look at where you are now, where you want to go and whether MFF is the right fit for you.
            </p>
            <p className="mx-auto mt-4 max-w-2xl">No pressure. No hard sell. Just a straight conversation.</p>
          </Reveal>
        </div>
      </section>

      <section id="promise" className="bg-ivory px-4 py-16 sm:px-8 sm:py-[70px]">
        <PromiseCard>
          <div className="bg-forge relative z-10 px-5 pt-6 pb-10 text-white sm:px-[60px] sm:py-[70px]">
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

      <section id="about" className="bg-cream py-16 sm:py-20">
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
                <span className="block text-sm font-black">17+ yrs as a professional chef</span>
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
                I spent 17+ years as a professional chef, working in Michelin-star kitchens across Scotland and
                England. Food, discipline and performance under pressure — every day.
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
              <AskAboutPlan
                plan="not-sure"
                message="Hi Paul, I read your story and I'd like to talk about working together. A bit about my goals: "
                className={`${btnGold} w-full sm:w-auto`}
              >
                Get in Touch
              </AskAboutPlan>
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

      <section id="contact" className="bg-ivory px-4 py-16 sm:px-8 sm:py-20">
        <div
          id="contact-card"
          className="mx-auto grid max-w-[1480px] overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_rgba(0,0,0,0.14)] ring-1 ring-black/5 lg:grid-cols-[minmax(300px,0.8fr)_1.2fr] xl:grid-cols-[minmax(380px,0.7fr)_1.3fr]"
        >
          <div className="relative isolate flex min-h-[360px] flex-col justify-end overflow-hidden bg-black p-7 text-white sm:p-9 lg:min-h-0">
            <Image
              src="/mff/download-3.webp"
              alt="Paul McGann"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="-z-10 object-cover object-top"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/10" />
            <h2 className="text-3xl leading-tight font-black text-balance sm:text-4xl">
              Ready To Rebuild Your <span className="text-gold-2">Body &amp; Life?</span>
            </h2>
            <ul className="mt-6 space-y-2.5">
              {[
                {
                  label: "Email",
                  value: site.email,
                  href: `mailto:${site.email}`,
                  icon: (
                    <>
                      <path strokeLinejoin="round" d="M3.5 6.5h17v11h-17z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4 7.5 8 6 8-6" />
                    </>
                  ),
                },
                {
                  label: "Call",
                  value: site.phoneDisplay,
                  href: site.phoneHref,
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                    />
                  ),
                },
                {
                  label: "WhatsApp",
                  value: "Message Paul",
                  href: site.whatsapp,
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 20l1.2-4.1A8 8 0 1 1 8.2 19L4 20Zm5-11c.3 2.6 2.4 4.7 5 5l1.2-1.2-1.6-.9-.8.6a4 4 0 0 1-1.6-1.6l.6-.8-.9-1.6L9 9Z"
                    />
                  ),
                },
              ].map((row) => (
                <li key={row.label}>
                  <a
                    href={row.href}
                    target={row.label === "WhatsApp" ? "_blank" : undefined}
                    rel={row.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                    className="group flex min-h-14 items-center gap-4 rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 backdrop-blur-sm transition duration-300 hover:border-gold-2 hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-2"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold-2/70 text-gold-2 transition duration-300 group-hover:bg-gold-2 group-hover:text-black">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        {row.icon}
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">{row.label}</span>
                      <span className="block text-[15px] font-semibold break-words">{row.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/80">{site.responseTime}</p>
          </div>

          <div className="order-first p-5 sm:p-10 lg:order-none lg:p-12 xl:px-16 xl:py-14">
            <h3 className="text-3xl font-black text-black sm:text-4xl xl:text-5xl">
              Get in <span className="text-gold-deep">Touch</span>
            </h3>
            <p className="mt-3 max-w-xl text-neutral-700">
              Tell me which package you’re looking at and I’ll come back to you. Prefer to talk first?{" "}
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep"
              >
                Book a free strategy call
              </a>
              .
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
