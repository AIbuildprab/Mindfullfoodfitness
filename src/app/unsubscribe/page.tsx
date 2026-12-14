import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
};

type Search = { e?: string; s?: string; done?: string; error?: string };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<Search> }) {
  const { e, s, done, error } = await searchParams;
  const canConfirm = Boolean(e && s) && !done && !error;

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container className="max-w-xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Email preferences</p>

        {done ? (
          <>
            <h1 className="mt-3 text-4xl font-black">You’re unsubscribed</h1>
            <p className="mt-4 text-neutral-700">
              You won’t get any more recipe or training emails from {site.name}. If that was a mistake, you can
              sign up again from the home page at any time.
            </p>
          </>
        ) : canConfirm ? (
          <>
            <h1 className="mt-3 text-4xl font-black">Unsubscribe?</h1>
            <p className="mt-4 text-neutral-700">
              Stop emails to <strong className="break-all">{e}</strong>? You’ll keep the recipe book you already
              have, you just won’t hear from us again.
            </p>
            <form action="/api/unsubscribe" method="post" className="mt-6">
              <input type="hidden" name="e" value={e} />
              <input type="hidden" name="s" value={s} />
              <input type="hidden" name="from" value="page" />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-gold-deep px-6 text-sm font-semibold text-white hover:bg-gold-2"
              >
                Yes, unsubscribe me
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 className="mt-3 text-4xl font-black">That link didn’t work</h1>
            <p className="mt-4 text-neutral-700">
              The unsubscribe link looks incomplete or out of date. Email{" "}
              <a href={`mailto:${site.email}?subject=Unsubscribe`} className="text-gold underline">
                {site.email}
              </a>{" "}
              and we’ll remove you by hand.
            </p>
          </>
        )}

        <p className="mt-10 text-sm text-neutral-500">
          <Link href="/" className="text-gold underline">
            Back to the website
          </Link>
        </p>
      </Container>
    </section>
  );
}
