import { faqs, starterFeatures, ultimateExtras, type Feature } from "@/lib/content";

function FeatureList({ items }: { items: readonly Feature[] }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((feature) => (
        <li key={feature.title} className="flex gap-2.5">
          <span aria-hidden className="text-gold-deep">
            ✓
          </span>
          <span>
            {feature.title}
            {feature.text ? <span className="text-neutral-500">: {feature.text}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Support answer, built from the same lists the pricing cards use. */
function SupportAnswer() {
  return (
    <div className="space-y-4">
      <div>
        <p className="font-bold text-black">Starter</p>
        <FeatureList items={starterFeatures} />
      </div>
      <div>
        <p className="font-bold text-black">Ultimate: everything in Starter, plus</p>
        <FeatureList items={ultimateExtras} />
      </div>
    </div>
  );
}

export function Faq() {
  const visible = faqs.filter((item) => item.id === "support" || item.answer);
  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-3">
      {visible.map((item) => (
        <details key={item.id} className="group rounded-2xl bg-white shadow-sm ring-1 ring-black/5 open:ring-gold/50">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 text-left text-base font-bold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg viewBox="0 0 12 12" className="size-3.5 shrink-0 text-gold-deep transition group-open:rotate-180" fill="none" aria-hidden>
              <path d="M2 4.5 6 8.5l4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <div className="px-5 pb-5 text-sm leading-relaxed text-neutral-700">
            {item.id === "support" ? <SupportAnswer /> : <p>{item.answer}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
