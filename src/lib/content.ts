export const phases = [
  {
    id: "phase-1",
    tab: "Phase 1",
    title: "Foundation & Fat Loss",
    summary: "The audit, the blueprint, the habits. Fat loss starts here, on a base that holds.",
    columns: [
      [
        "Complete Lifestyle Audit & Goal Alignment",
        "Personalised Training & Nutrition Blueprint",
        "The MFF Habit System (sleep, hydration, movement, mindfulness)",
      ],
      [
        "Access to the MFF App (training, nutrition & mindset tracking)",
        "Weekly Check-ins with Paul (video feedback on Ultimate)",
        "MFF Welcome Pack",
      ],
    ],
  },
  {
    id: "phase-2",
    tab: "Phase 2",
    title: "Build",
    summary:
      "Progressive training, nutrition that moves with you, and the education to understand why it’s working.",
    columns: [
      ["Progressive Training Plan", "Custom Nutrition Updates"],
      ["Fuel Source Education", "Mindset Challenges & Accountability Tasks"],
    ],
  },
  {
    id: "phase-3",
    tab: "Phase 3",
    title: "Mastery",
    summary:
      "Metabolism, hormones, biofeedback. You learn to read your own body and adjust without me.",
    columns: [
      [
        "Metabolism & Hormone Education",
        "Food Manipulation Strategies — using food, not more restriction, to keep results moving.",
      ],
      ["Biofeedback Systems", "Advanced Tracking Tools"],
    ],
  },
  {
    id: "phase-4",
    tab: "Phase 4",
    title: "Sustain",
    summary: "Reverse diet or maintenance, peak week, photoshoot, graduation. Results you keep.",
    columns: [
      [
        "Reverse Dieting or Maintenance Strategy",
        "Lifestyle Freedom Coaching",
        "Final Peak Week Plan + Professional Photoshoot (Yearly only)",
      ],
      ["Mindfull Living Graduation Session", "Lifetime Access to the MFF Community + App (Yearly only)"],
    ],
  },
] as const;

export const nutritionPoints = [
  {
    title: "Combine flavour with function",
    icon: "/mff/protein-shake-1.png",
  },
  {
    title: "Eat for fat loss without restriction or boredom",
    icon: "/mff/body-contouring.png",
  },
  {
    title: "Build muscle through fuel, not force",
    icon: "/mff/build-muscle-1.png",
  },
  {
    title: "Understand how food affects your energy and composition",
    icon: "/mff/supplementary-food-2.png",
  },
] as const;

export const included = [
  "The MFF 4-Phase System — mindset, nutrition & training",
  "Weekly check-ins with video feedback from Paul",
  "Form-correction video feedback",
  "Private 1:1 WhatsApp support — replies within 24 hours, Mon–Sat",
  "Unlimited Plan Updates",
  "24-hour access to the MFF App (Mindset, Nutrition, Training Tracking)",
  "MFF Recipe Book",
  "Monthly MFF Challenges (Steps, Mindfulness, Sleep, Consistency)",
  "MFF Private Community",
] as const;

export const gallery = [
  { before: "/mff/b1.webp", after: "/mff/b2.webp", banner: "/mff/1000065807-1.webp" },
  { before: "/mff/b3.webp", after: "/mff/a3.webp", banner: "/mff/1000065807-1.webp" },
  { before: "/mff/b5.webp", after: "/mff/a5.webp", banner: "/mff/1000065804-1.webp" },
  { before: "/mff/b6.webp", after: "/mff/a6.webp", banner: "/mff/1000065802-1.webp" },
  { before: "/mff/b7.webp", after: "/mff/a7.webp", banner: "/mff/1000065801-1.webp" },
  { before: "/mff/7b-1.webp", after: "/mff/7a-1.webp", banner: "/mff/1000065801-1.webp" },
  { before: "/mff/8aa.webp", after: "/mff/8aaa.webp", banner: "/mff/8b.webp" },
  { before: "/mff/9b.webp", after: "/mff/9a.webp", banner: "/mff/8b.webp" },
  { before: "/mff/1000065810-2.webp", after: "/mff/1000065810-3-centred.webp", banner: "/mff/1000065810-1.webp" },
  { before: "/mff/9401-2.webp", after: "/mff/9401-1.webp", banner: "/mff/9401.webp" },
  { before: "/mff/9403.webp", after: "/mff/9403-1.webp", banner: "/mff/9403-2.webp" },
  { before: "/mff/13889-1.webp", after: "/mff/13889-2.webp", banner: "/mff/13889.webp" },
] as const;

/** Client testimonial clips, shown in this order. Add a `name` (and optional `result` line) to a clip to show a caption under it. */
export const testimonialVideos = [
  { src: "/mff/17025.mp4" },
  { src: "/mff/17024.mp4" },
  { src: "/mff/17027.mp4" },
] as const;

/** Short excerpts, word for word, from the Google reviews below. Shown under the testimonial videos. */
export const reviewHighlights = [
  { name: "Mariusz Dabrowski", quote: "I started training with Paul in December, and so far I’ve lost 11 kg." },
  { name: "James Atkinson", quote: "So far I have lost over 2 stone, but more importantly I feel fitter and healthier." },
  { name: "Martin Willerton", quote: "I would 100% recommend Paul to anyone looking for a personal trainer." },
] as const;

export const reviews = [
  {
    name: "Mariusz Dabrowski",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjXo6_zyl1V7g3oF_wAiuCVY9ccqNFBxwDgrJSOE5O_LA6S-muT3=w80-h80-c-rp-mo-br100",
    quote:
      "I started training with Paul in December, and so far I’ve lost 11 kg. His knowledge, motivation, and support have made a huge difference. He knows exactly how to push me while keeping the training safe and effective. I’m really grateful for his help and excited for what’s next.",
  },
  {
    name: "Adam Bhaiyat",
    avatar: "",
    quote:
      "Not only has paul help me achieve my goals in the gym he has also helped with my meniscus injury. This has saved me from any injections or a key hole surgery. Paul is an absolutely amazing Personal Trainer who is positive and really supportive. He is always ready to answer questions you have. His training programme and diet plan has made an absolute difference to my body and my mindset. I highly recommend Paul. He is not your average PT. If you want to see real change make that move and contact Paul.",
  },
  {
    name: "Martin Willerton",
    avatar: "",
    quote:
      "Paul and I have been working together for the last 4 months. After a consultation Paul developed a personalised plan for me that helped me loose 28lb in the first 13 weeks. All this was done online. I trusted Paul and followed his nutrition and training plan to the dot. He has helped and supported every step of the way providing information on what we’re doing, why we’re doing it and what the changes in my body mean with regards to digestion, energy levels etc. I would 100% recommend Paul to anyone looking for a personal trainer.",
  },
  {
    name: "swati mistry",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocInfX7Edv1uEPEWsuR-YCfZuI40XFi02hQ9-nS8ct1TjzXWEQ=w80-h80-c-rp-mo-br100",
    quote:
      "Paul is a great coach. Even as a fussy vegetarian, he’s managed to create a great menu that supports my goals. His tips make nutrition easy to understand, and his training sessions are fun and engaging. I highly recommend him!",
  },
  {
    name: "chris larkin",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjUdaQQc0GU8GNEVRGvWhgVk3MbmQcDqMICOFdy8IWjhlLvapd4j=w80-h80-c-rp-mo-ba12-br100",
    quote:
      "Paul is my pt he is brilliant knows his stuff and helps me with food and day to day life top guy highly recommended",
  },
  {
    name: "Chad Dewar",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjUVKqFdAMWGRVi_4nTBwZ8X-JjNPWw55kXqZWwbGKNHYRwxkGFP=w80-h80-c-rp-mo-br100",
    quote:
      "Paul is a god send he helped me learn all about nutrition how to trading when I though I already knew, he’s there everytime I need him or I’m struggling he’s there to reassure me and always give me that push I require, I highly recommend Paul the best in the city without a doubt",
  },
  {
    name: "Nathan Cox",
    avatar: "",
    quote:
      "I have been with Paul for the last 6 months and I cannot thank him anymore, he has completely transformed my life I am healthier and fitter than ever. Lets keep this journey going coach. Thanks for everything.",
  },
  {
    name: "James Atkinson",
    avatar: "",
    quote:
      "After being overweight and unfit for a number of years I knew I had to sort myself out before it was too late. I had never stepped into a gym in my life. Paul created a bespoke meal and workout plan that fitted my busy schedule and pescatarian diet. So far I have lost over 2 stone, but more importantly I feel fitter and healthier.",
  },
  {
    name: "Hinal Karia",
    avatar: "",
    quote:
      "Paul is a brilliant fitness coach, he understood my challenges as a vegetarian, my lifestyle and he is currently working with me to help me achieve my goals. He has given me truly life changing nutritional advice. I have made some big lifestyle changes, learned a lot about nutrition and lost a lot of weight too.",
  },
  {
    name: "Rahim Adat",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjU1egH2QY9ObPcR_Z38I8ASlErjVftO3efUbTN5-uY9SK4dHO6cpg=w80-h80-c-rp-mo-ba12-br100",
    quote:
      "Paul is an incredible trainer, coach and advisor to help you achieve your personal goals. I have been working with Paul for 4 months and he has completely transformed my mindset and approach to training and nutrition. With the guidance he has provided, he will be the last trainer I need to achieve my goals.",
  },
] as const;

/** One line in a package card. `text` is the quiet second line. */
export type Feature = { title: string; text?: string; emoji?: string; icon?: "hoodie" };

/** Everything Starter gets. Ultimate (and Yearly) start from this list, then add their own extras. */
export const starterFeatures: readonly Feature[] = [
  { emoji: "🧠", title: "The full MFF 4-phase system", text: "mindset first, then nutrition, then training" },
  { emoji: "🥗", title: "Personalised nutrition and training plan", text: "built around food you actually enjoy" },
  { emoji: "💬", title: "WhatsApp access to Paul, Monday to Friday", text: "ask when you’re stuck" },
  { emoji: "🎙️", title: "Weekly check-in by voice note", text: "talk Paul through your week" },
];

/** What Ultimate adds on top of Starter. */
export const ultimateExtras: readonly Feature[] = [
  { emoji: "🎥", title: "Weekly check-in with video feedback", text: "Paul watches your week and replies on video" },
  { emoji: "🏋️", title: "Form-correction video feedback", text: "send your lifts, get your technique coached" },
  { emoji: "📱", title: "24-hour access to the MFF App", text: "training, nutrition and mindset tracking, any time" },
  { emoji: "💬", title: "Private 1:1 WhatsApp support", text: "replies within 24 hours, Mon–Sat" },
  { emoji: "🔄", title: "Unlimited plan updates", text: "your plan moves as your body does" },
  { emoji: "🍽️", title: "Recipe book, monthly challenges and private community", text: "steps, sleep, mindfulness and consistency" },
];

/** The extras that only come when you pay for the year up front. Shown in full on the Yearly card. */
export const yearlyBonuses: readonly Feature[] = [
  { emoji: "🎁", title: "Your 12th month free", text: "pay for 11 months, get coached for 12" },
  { icon: "hoodie", title: "Free MFF hoodie", text: "wear the result, yours when you join" },
  { emoji: "📸", title: "Free professional photoshoot", text: "a peak-week plan, then a shoot to capture your transformation" },
];

/** Everything Ultimate includes: the core system plus Ultimate's extras. Listed under the cards. */
export const ultimateFullList: readonly Feature[] = [...starterFeatures.slice(0, 2), ...ultimateExtras];

export const yearlyPricing = { was: "£3,000", price: "£2,750", save: "£250", percent: 8 } as const;

export const packages = [
  {
    id: "starter",
    name: "Starter",
    tag: "A lighter way in",
    lead: "The full MFF system with Paul, at a lower monthly price.",
    price: "£149",
    unit: "/ month",
    cta: "Start With Starter",
    plan: "starter",
    icon: "/mff/calendar.png",
    intro: "What you get:",
    features: starterFeatures,
  },
  {
    id: "ultimate",
    name: "Ultimate",
    tag: "Full coaching",
    lead: "The complete coaching experience, with video feedback and 24-hour app access.",
    price: "£250",
    unit: "/ month",
    cta: "Go Ultimate",
    plan: "ultimate",
    icon: "/mff/muscle.png",
    intro: "What Ultimate adds:",
    features: ultimateExtras,
    alsoNote: "Everything in Starter is included",
  },
  {
    id: "yearly",
    name: "Ultimate Yearly",
    tag: "Pay yearly, save more",
    lead: "The complete Ultimate year, with a free month, hoodie and photoshoot on top.",
    price: yearlyPricing.price,
    was: yearlyPricing.was,
    unit: "/ year",
    save: `Save ${yearlyPricing.save} (${yearlyPricing.percent}% off)`,
    badge: "Best value",
    cta: `Get Yearly & Save ${yearlyPricing.save}`,
    plan: "yearly",
    icon: "/mff/crown-1.png",
    intro: "Yearly-only bonuses:",
    features: yearlyBonuses,
    alsoNote: "Everything in Ultimate monthly is included",
    highlighted: true,
  },
] as const;

export const offers = packages.map((item) => ({
  id: item.id,
  name: item.name,
  fromPrice: item.price,
}));

export const roadmap = [
  {
    n: "01",
    months: "Months 1–3",
    title: "Foundation & Fat Loss",
    body: "The audit, the blueprint, the habits. Fat loss starts on a base that holds.",
  },
  {
    n: "02",
    months: "Months 4–6",
    title: "Build",
    body: "Progressive training and nutrition that adapts as you do.",
  },
  {
    n: "03",
    months: "Months 7–9",
    title: "Mastery",
    body: "Metabolism, hormones, biofeedback. Learn to read your body.",
  },
  {
    n: "04",
    months: "Months 10–12",
    title: "Sustain",
    body: "Maintenance, peak week, photoshoot, graduation. Results you keep.",
  },
] as const;

export const inPersonIncludes = [
  "One-on-one personal training (Leicester)",
  "Strength, fat loss, and fitness-focused coaching",
  "Real-time form correction & technique guidance",
  "Motivation and accountability",
  "Training tailored to your individual goals",
  "Single sessions or 10-session blocks",
] as const;

/** Per-session price; a 10-session block is 20% off (as on the original site). */
export const inPersonPricing = { perSession: 40, blockSessions: 10, blockDiscount: 0.2 } as const;

export const gymMembership = {
  name: "Fitness Factory",
  walkIn: "£50",
  cash: "£35",
  card: "£40",
  saving: "£15",
} as const;

export const gymLocation = {
  name: "Fitness Factory Leicester",
  lines: ["Tara House, Hilltop Rd", "Leicester, LE5 1TT"],
  mapEmbed: "https://maps.google.com/maps?q=52.660714,-1.076883&z=16&hl=en&output=embed",
  mapLink:
    "https://www.google.com/maps?ll=52.660714,-1.076883&z=16&t=m&hl=en&gl=GB&mapclient=embed&cid=4673350107604756873",
} as const;

export const promisePoints = [
  "Eat with intention and control your energy",
  "Train intelligently and recover effectively",
  "Build a sustainable lifestyle that lasts forever",
] as const;

/** What an enquiry can be about. Prices are read from the packages, so the form can never disagree with Pricing. */
export const planChoices = [
  { id: "starter", value: "Starter", price: `${packages[0].price}/mo` },
  { id: "ultimate", value: "Ultimate", price: `${packages[1].price}/mo` },
  { id: "yearly", value: "Ultimate Yearly", price: `${packages[2].price}/yr` },
  { id: "one-off", value: "One-off session", price: `£${inPersonPricing.perSession}` },
  { id: "not-sure", value: "Not sure yet", price: "" },
] as const;

export type PlanId = (typeof planChoices)[number]["id"];

/** Opening line dropped into the message box when a plan is chosen, so the visitor only has to finish the sentence. */
export const planMessages: Record<PlanId, string> = {
  starter: `Hi Paul, I'm interested in the Starter package (${packages[0].price} a month). My question: `,
  ultimate: `Hi Paul, I'm interested in the Ultimate package (${packages[1].price} a month). My question: `,
  yearly: `Hi Paul, I'm interested in the Ultimate Yearly package (${packages[2].price}, with the free hoodie, photoshoot and month free). My question: `,
  "one-off": `Hi Paul, I'd like to book a one-off 1:1 session (£${inPersonPricing.perSession} each). I'm thinking of ___ session(s) and my goal is: `,
  "not-sure": "Hi Paul, I'm not sure which option is right for me yet. A bit about my goals: ",
};

/** Values the contact API accepts for `plan`. */
export const planOptions: readonly string[] = planChoices.map((choice) => choice.value);

export const appFeatures = [
  "Training, nutrition and mindset tracking in the MFF app",
  "Weekly video check-ins with Paul",
  "Private WhatsApp support",
  "Unlimited plan updates",
  "MFF recipe book and private community",
] as const;
