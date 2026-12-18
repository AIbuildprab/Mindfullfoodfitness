import Image from "next/image";
import { AskAboutPlan } from "@/components/AskAboutPlan";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { btnGold, SectionHeading } from "@/components/Brand";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { GuideForm } from "@/components/GuideForm";
import { HeroMotion } from "@/components/HeroMotion";
import { OneOffSession } from "@/components/OneOffSession";
import { PricingPlans } from "@/components/PricingPlans";
import { LazyVideo } from "@/components/LazyVideo";
import { PromiseText } from "@/components/PromiseText";
import { PromiseCard } from "@/components/PromiseCard";
import { PromiseSlides } from "@/components/PromiseSlides";
import { Reveal } from "@/components/Reveal";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { StrategyCallButton } from "@/components/StrategyCallButton";
import { Roadmap } from "@/components/Roadmap";
import { TestimonialVideos } from "@/components/TestimonialVideos";
import { appFeatures, gallery, howItWorks, nutritionPoints, testimonialVideos, whoItsFor } from "@/lib/content";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <HeroMotion />

      <section id="gallery" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading kicker="Gallery">
            Transformations <span className="text-gold">Gallery</span>
          </SectionHeading>
          <GalleryCarousel items={gallery} />
        </div>
      </section>

      <section id="testimonials" className="bg-cream py-16 sm:py-20">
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

      <section id="about" className="bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal from="left" className="relative mx-auto w-full max-w-md">
            <div className="relative mx-auto h-[528px] w-[252px] sm:h-[624px] sm:w-[298px]">
              <div
                aria-hidden
                className="absolute z-0 rounded-[1.6rem] bg-black sm:rounded-[1.85rem]"
                style={{ left: "4.5%", right: "4.5%", top: "1.4%", bottom: "1.4%" }}
              />
              <div
                className="absolute z-20 overflow-hidden rounded-b-[1.35rem] bg-black sm:rounded-b-[1.6rem]"
                style={{ left: "6%", right: "6%", top: "5%", bottom: "2.5%" }}
              >
                <LazyVideo
                  className="absolute inset-x-0 top-1/2 aspect-[9/16] w-full -translate-y-1/2 bg-black object-cover"
                  src="/mff/Hero.mp4"
                  poster="/mff/fallback.webp"
                  aria-label="Paul McGann introducing Mindfull Food Fitness"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="none"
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
                <span className="block text-sm font-black">Michelin-star kitchen experience</span>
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
                I’m a professional chef with experience in Michelin-star kitchens across Scotland and England, where
                food, discipline and performance under pressure are the everyday standard. It made me a perfectionist,
                and I bring the same attention to detail to every client I coach.
              </p>
              <p>
                Then personal loss, and watching my own family struggle with their health, changed how I saw all of
                it. There had to be a better way. That’s what took me from the kitchen to coaching. Since 2018 I’ve
                helped clients rebuild their nutrition, energy and body through strategies that fit real life, not a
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

      <section id="who-for" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Who This Is For"
              lede={
                <>
                  <span className="md:hidden">For men and women who want to lose fat and build muscle, with real food.</span>
                  <span className="max-md:hidden">{whoItsFor.lede}</span>
                </>
              }
              className="mx-auto max-w-3xl"
            >
              Is This <span className="text-gold">For You?</span>
            </SectionHeading>
          </Reveal>
          {/* Phones: one dark panel. An MFF medallion, ticks that pop in down a drawn line, then what it is not for. */}
          <Reveal className="mt-8 md:hidden">
            <div className="relative overflow-hidden rounded-3xl bg-[#0b0b0c] px-5 pt-8 pb-6 text-white shadow-[0_18px_50px_rgba(0,0,0,0.25)] ring-1 ring-gold-2/30">
              <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 size-56 -translate-x-1/2 rounded-full bg-gold/25 blur-3xl" />

              <div className="relative flex flex-col items-center text-center">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <span aria-hidden className="who-ring absolute inset-0 rounded-full border-2 border-dashed border-gold-2/60" />
                  <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-gradient-to-b from-gold-2 to-gold-deep text-[22px] leading-none font-black text-black">
                    MFF
                  </span>
                </div>
                <p className="mt-4 text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">Sound like you?</p>
                <p className="mt-1.5 text-2xl leading-tight font-extrabold">This is for you if&hellip;</p>
              </div>

              <ul className="relative mt-8">
                {whoItsFor.points.map((point, i) => (
                  <li key={point.title} className="relative flex gap-4 pb-7 last:pb-0">
                    {i < whoItsFor.points.length - 1 ? (
                      <span
                        aria-hidden
                        style={{ "--d": `${450 + i * 350}ms` } as React.CSSProperties}
                        className="who-line absolute top-10 -bottom-0.5 left-[15.5px] w-px bg-gradient-to-b from-gold-2 to-gold-2/20"
                      />
                    ) : null}
                    <span
                      aria-hidden
                      style={{ "--d": `${250 + i * 350}ms` } as React.CSSProperties}
                      className="who-tick relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-deep text-sm leading-none font-black text-white ring-4 ring-[#0b0b0c]"
                    >
                      ✓
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <h3 className="text-base leading-snug font-extrabold">{point.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/70">{point.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="relative mt-7 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                <p className="text-xs font-bold tracking-[0.16em] text-white/60 uppercase">Not for you if you want</p>
                <ul className="mt-3 space-y-2.5">
                  {whoItsFor.notForChips.map((chip) => (
                    <li key={chip} className="flex items-center gap-3 text-[15px] text-white/80">
                      <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs leading-none text-white/70">
                        ✕
                      </span>
                      <span className="line-through decoration-white/35">{chip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <ul className="mx-auto mt-10 grid max-w-5xl gap-4 max-md:hidden md:grid-cols-3">
            {whoItsFor.points.map((point, i) => (
              <li key={point.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                    <span aria-hidden className="grid size-9 place-items-center rounded-full bg-gold-deep text-sm leading-none font-black text-white">
                      ✓
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">{point.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm font-semibold text-neutral-600 max-md:hidden">{whoItsFor.notFor}</p>
        </div>
      </section>

      <section id="how-it-works" className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading kicker="How It Works" className="mx-auto max-w-3xl">
              Four Steps <span className="text-gold">From Call to Results</span>
            </SectionHeading>
          </Reveal>
          <ol className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gold/40">
                    <span aria-hidden className="text-4xl leading-none font-black text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-lg font-extrabold">
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="programme" className="bg-forge py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="The Programme"
              tone="dark"
              lede="This isn’t a programme. It’s a rebuild, done with the precision of a professional kitchen: mindset first, then nutrition, then training."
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
              sizes="(min-width: 1024px) 460px, 100vw"
              className="w-full rounded-2xl object-cover"
            />
          </Reveal>
          <Reveal from="up" delay={80} className="text-center lg:text-left">
            <SectionHeading kicker="MFF Nutrition" align="split">
              The MFF <span className="text-gold">Nutrition System</span>
            </SectionHeading>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Most coaches hand you a meal plan. I teach you how to build meals that fit your life and your goals,
              because I’ve lived both sides: the chef and the coach.
            </p>
            <p className="mt-4 leading-relaxed text-neutral-700">
              In a Michelin kitchen, nothing leaves the pass until it’s right. Your plan is held to the same standard:
              built around you, tested against your real week and refined until it works.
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

      <section id="app" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal from="up" className="text-center lg:text-left">
            <SectionHeading
              kicker="The MFF App"
              align="split"
              lede="Your plan, your training and your progress in one place on your phone, so nothing about your coaching gets lost between check-ins."
            >
              Your Coaching, <span className="text-gold">In Your Pocket</span>
            </SectionHeading>
            <ul className="mx-auto mt-8 max-w-xl space-y-3 text-left lg:mx-0">
              {appFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                  <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gold-deep text-sm leading-none font-black text-white">
                    ✓
                  </span>
                  <span className="font-semibold text-neutral-800">{feature}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal from="right" delay={80} className="mx-auto w-full max-w-[280px] sm:max-w-[320px]">
            {/* Stand-in screenshot from the current app. Swap this file (or the src) for the new app's screens when they are ready. */}
            <Image
              src="/app/app-programs.webp"
              alt="The MFF app showing a list of training programmes"
              width={1356}
              height={2536}
              sizes="(min-width: 640px) 320px, 280px"
              className="h-auto w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.25)]"
            />
          </Reveal>
        </div>
      </section>

      <section id="pricing" className="bg-cream py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            kicker="Pricing"
            lede="Online 1:1 coaching with Paul, held to a chef’s standard. Begin with Starter, or choose Ultimate for the complete experience."
            className="mx-auto max-w-3xl"
          >
            Invest in the Result. <span className="text-gold">Not Another Quick Fix</span>
          </SectionHeading>
          <PricingPlans />

          <OneOffSession />

          <span id="book" className="block scroll-mt-28" />
          <Reveal className="mx-auto mt-10 max-w-5xl rounded-3xl bg-white p-6 text-center shadow-sm sm:p-10">
            <h3 className="text-xl font-black tracking-wide uppercase">Not sure which option is right for you?</h3>
            <p className="mx-auto mt-4 max-w-2xl">You don’t have to figure it out alone.</p>
            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <StrategyCallButton />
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

      <section id="faq" className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading kicker="FAQ" className="mx-auto max-w-3xl">
              Before You <span className="text-gold">Book</span>
            </SectionHeading>
          </Reveal>
          <Faq />
          <div className="mt-10 text-center">
            <StrategyCallButton />
          </div>
        </div>
      </section>

      <section id="promise" className="bg-ivory px-3 py-12 sm:px-8 sm:py-[70px] lg:scroll-mt-16 lg:py-10">
        {/* Phones get a scroll-driven slide show. Everyone else, and anyone who prefers reduced motion, gets the card. */}
        <div className="md:hidden motion-reduce:hidden">
          <PromiseSlides />
        </div>
        <div className="hidden md:block motion-reduce:block">
        <PromiseCard>
          <PromiseText />
        </PromiseCard>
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
            <SectionHeading kicker="Start With the Free Guide">
              High-Protein <span className="text-gold">Indian Vegan</span> Recipe Book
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
          className="mx-auto grid max-w-[1480px] overflow-hidden rounded-3xl bg-[#0b0b0c] shadow-[0_24px_70px_rgba(0,0,0,0.28)] ring-1 ring-gold-2/25 lg:grid-cols-[minmax(300px,0.8fr)_1.2fr] xl:grid-cols-[minmax(380px,0.7fr)_1.3fr]"
        >
          <div className="relative isolate flex flex-col overflow-hidden bg-[#0b0b0c] text-white lg:min-h-0 lg:justify-end">
            {/* On a phone the photo is its own band so the words never sit on his face; from lg it fills the panel behind the text. */}
            <div className="relative -z-10 h-[380px] max-lg:[mask-image:linear-gradient(to_bottom,transparent_0%,transparent_6%,rgba(0,0,0,0.45)_28%,#000_58%)] sm:h-[420px] lg:absolute lg:inset-x-0 lg:-top-24 lg:bottom-24 lg:h-auto">
              <Image
                src="/mff/download-4.webp"
                alt="Paul McGann smiling"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover object-[50%_0%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent lg:via-black/70 lg:to-black/10" />
            </div>
            <div aria-hidden className="absolute inset-x-8 top-0 z-10 flex items-center gap-3 lg:hidden">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-2/70" />
              <span className="size-1.5 rotate-45 bg-gold-2 shadow-[0_0_10px_var(--color-gold-2)]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-2/70" />
            </div>
            <div className="relative -mt-16 p-7 pt-0 sm:p-9 sm:pt-0 lg:mt-0 lg:pt-9">
            <h2 className="text-3xl leading-tight font-black text-balance sm:text-4xl lg:text-[1.7rem]">
              Ready to Feel Your Best, <span className="text-gold-2 whitespace-nowrap">in Body &amp; in Life?</span>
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
                    className="contact-row group relative flex min-h-14 items-center gap-3 overflow-hidden rounded-2xl border border-white/15 bg-black/45 px-3 py-2.5 backdrop-blur-sm sm:gap-4 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-2"
                  >
                    <span className="contact-row-icon relative grid size-10 shrink-0 place-items-center rounded-full border border-gold-2/70 text-gold-2">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        {row.icon}
                      </svg>
                    </span>
                    <span className="relative min-w-0">
                      <span className="block text-xs font-bold tracking-[0.16em] text-gold-2 uppercase">{row.label}</span>
                      <span className="block text-[clamp(12.5px,3.7vw,15px)] font-semibold whitespace-nowrap">{row.value}</span>
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className="contact-row-arrow relative ml-auto hidden size-5 shrink-0 text-gold-2 xl:block"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/80">{site.responseTime}</p>
            </div>
          </div>

          <div className="bg-forge-alt order-first p-6 sm:p-10 lg:order-none lg:p-12 xl:px-16 xl:py-14">
            <h3 className="text-3xl font-black text-white sm:text-4xl xl:text-5xl">
              Get in <span className="text-gold-2">Touch</span>
            </h3>
            <p className="mt-3 max-w-xl text-white/75">
              Tell me which package you’re looking at and I’ll come back to you. Prefer to talk first?{" "}
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-gold-2 underline decoration-gold-2/50 underline-offset-4 hover:decoration-gold-2"
              >
                {site.strategyCallLabel}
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
