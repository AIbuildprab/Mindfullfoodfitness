const iconProps = { viewBox: "0 0 24 24", className: "size-6", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const pillars = [
  {
    tag: "Fuel",
    icon: (
      <svg {...iconProps}>
        <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H13L13 2Z" />
      </svg>
    ),
  },
  {
    tag: "Train",
    icon: (
      <svg {...iconProps}>
        <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
      </svg>
    ),
  },
  {
    tag: "Live",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21v-8M12 13c0-4 2.5-6.5 7-7 0 4.5-2.5 7-7 7ZM12 15c0-3-2-5-6-5.4 0 3.600 2 5.400 6 5.400Z" />
      </svg>
    ),
  },
] as const;

/** Highlights the three words the promise is built on. */
export function Body({ text }: { text: string }) {
  return (
    <>
      {text.split(/(precision|purpose|balance)/).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-semibold text-gold-2">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** A phrase that gets struck through by a gold line once its slide is on show. */
export function Struck({ children, on, delay }: { children: string; on: boolean; delay: number }) {
  return (
    <span
      className="bg-[linear-gradient(#C4AD62,#C4AD62)] bg-[position:0_60%] bg-no-repeat whitespace-nowrap text-white/50 transition-[background-size] duration-700 ease-out"
      style={{ backgroundSize: on ? "100% 3px" : "0% 3px", transitionDelay: on ? `${delay}ms` : "0ms" }}
    >
      {children}
    </span>
  );
}

