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
        "Weekly Video Check-ins with Paul",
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
        "Final Peak Week Plan + Professional Photoshoot",
      ],
      ["Mindfull Living Graduation Session", "Lifetime Access to the MFF Community + App"],
    ],
  },
] as const;

export const spotlightQuotes = [
  {
    name: "Nathan Cox",
    quote:
      "I have been with Paul for the last 6 months and I cannot thank him anymore, he has completely transformed my life I am healthier and fitter than ever. Lets keep this journey going coach. Thanks for everything 🙌💯💪",
  },
  {
    name: "swati mistry",
    quote:
      "Paul is a great coach. Even as a fussy vegetarian, he’s managed to create a great menu that supports my goals. His tips make nutrition easy to understand, and his training sessions are fun and engaging. I highly recommend him!",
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
  "Weekly Video Check-ins",
  "Private 1:1 WhatsApp support — replies within 24 hours, Mon–Sat",
  "Unlimited Plan Updates",
  "Access to the MFF App (Mindset, Nutrition, Training Tracking)",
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
  { before: "/mff/1000065810-2.webp", after: "/mff/1000065810-3.webp", banner: "/mff/1000065810-1.webp" },
  { before: "/mff/9401-2.webp", after: "/mff/9401-1.webp", banner: "/mff/9401.webp" },
  { before: "/mff/9403.webp", after: "/mff/9403-1.webp", banner: "/mff/9403-2.webp" },
  { before: "/mff/13889-1.webp", after: "/mff/13889-2.webp", banner: "/mff/13889.webp" },
] as const;

/** Client testimonial clips. Swap "Client N" for real names (and an optional `result` line) when ready. */
export const testimonialVideos = [
  { src: "/mff/17024.mp4", name: "Client 1" },
  { src: "/mff/17025.mp4", name: "Client 2" },
  { src: "/mff/17027.mp4", name: "Client 3" },
] as const;

export const reviews = [
  {
    name: "Mariusz Dabrowski",
    when: "6 months ago",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjXo6_zyl1V7g3oF_wAiuCVY9ccqNFBxwDgrJSOE5O_LA6S-muT3=w80-h80-c-rp-mo-br100",
    quote:
      "I started training with Paul in December, and so far I’ve lost 11 kg. His knowledge, motivation, and support have made a huge difference. He knows exactly how to push me while keeping the training safe and effective. I’m really grateful for his help and excited for what’s next.",
  },
  {
    name: "Adam Bhaiyat",
    when: "6 months ago",
    avatar: "",
    quote:
      "Not only has paul help me achieve my goals in the gym he has also helped with my meniscus injury. This has saved me from any injections or a key hole surgery. Paul is an absolutely amazing Personal Trainer who is positive and really supportive. He is always ready to answer questions you have. His training programme and diet plan has made an absolute difference to my body and my mindset. I highly recommend Paul. He is not your average PT. If you want to see real change make that move and contact Paul.",
  },
  {
    name: "Martin Willerton",
    when: "12 months ago",
    avatar: "",
    quote:
      "Paul and I have been working together for the last 4 months. After a consultation Paul developed a personalised plan for me that helped me loose 28lb in the first 13 weeks. All this was done online. I trusted Paul and followed his nutrition and training plan to the dot. He has helped and supported every step of the way providing information on what we’re doing, why we’re doing it and what the changes in my body mean with regards to digestion, energy levels etc. I would 100% recommend Paul to anyone looking for a personal trainer.",
  },
  {
    name: "swati mistry",
    when: "13 months ago",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocInfX7Edv1uEPEWsuR-YCfZuI40XFi02hQ9-nS8ct1TjzXWEQ=w80-h80-c-rp-mo-br100",
    quote:
      "Paul is a great coach. Even as a fussy vegetarian, he’s managed to create a great menu that supports my goals. His tips make nutrition easy to understand, and his training sessions are fun and engaging. I highly recommend him!",
  },
  {
    name: "chris larkin",
    when: "13 months ago",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjUdaQQc0GU8GNEVRGvWhgVk3MbmQcDqMICOFdy8IWjhlLvapd4j=w80-h80-c-rp-mo-ba12-br100",
    quote:
      "Paul is my pt he is brilliant knows his stuff and helps me with food and day to day life top guy highly recommended",
  },
  {
    name: "Chad Dewar",
    when: "1 year ago",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjUVKqFdAMWGRVi_4nTBwZ8X-JjNPWw55kXqZWwbGKNHYRwxkGFP=w80-h80-c-rp-mo-br100",
    quote:
      "Paul is a god send he helped me learn all about nutrition how to trading when I though I already knew, he’s there everytime I need him or I’m struggling he’s there to reassure me and always give me that push I require, I highly recommend Paul the best in the city without a doubt",
  },
  {
    name: "Nathan Cox",
    when: "1 year ago",
    avatar: "",
    quote:
      "I have been with Paul for the last 6 months and I cannot thank him anymore, he has completely transformed my life I am healthier and fitter than ever. Lets keep this journey going coach. Thanks for everything.",
  },
  {
    name: "James Atkinson",
    when: "1 year ago",
    avatar: "",
    quote:
      "After being overweight and unfit for a number of years I knew I had to sort myself out before it was too late. I had never stepped into a gym in my life. Paul created a bespoke meal and workout plan that fitted my busy schedule and pescatarian diet. So far I have lost over 2 stone, but more importantly I feel fitter and healthier.",
  },
  {
    name: "Hinal Karia",
    when: "1 year ago",
    avatar: "",
    quote:
      "Paul is a brilliant fitness coach, he understood my challenges as a vegetarian, my lifestyle and he is currently working with me to help me achieve my goals. He has given me truly life changing nutritional advice. I have made some big lifestyle changes, learned a lot about nutrition and lost a lot of weight too.",
  },
  {
    name: "Rahim Adat",
    when: "1 year ago",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjU1egH2QY9ObPcR_Z38I8ASlErjVftO3efUbTN5-uY9SK4dHO6cpg=w80-h80-c-rp-mo-ba12-br100",
    quote:
      "Paul is an incredible trainer, coach and advisor to help you achieve your personal goals. I have been working with Paul for 4 months and he has completely transformed my mindset and approach to training and nutrition. With the guidance he has provided, he will be the last trainer I need to achieve my goals.",
  },
] as const;

export const packages = [
  {
    id: "3-month",
    name: "3-Month Foundation",
    kicker: "3-Month Foundation",
    lead: "Prefer to start smaller?",
    summary:
      "The Foundation block. For people who want to start properly: the audit, the plan, the habits — and 12 weeks of coaching to make them stick.",
    features: [
      "Complete lifestyle audit and goal-setting call — mindset, nutrition and training.",
      "Personalised nutrition blueprint, built around food you actually like, with training-day and rest-day versions",
      "Personalised training plan — gym or home",
      "The MFF Habit System: sleep, hydration, movement, mindfulness",
      "Weekly video check-in with Paul",
      "Private 1:1 WhatsApp support",
      "Unlimited plan updates as your body changes",
      "Access to the MFF App — training, nutrition and mindset tracking",
      "MFF Welcome Pack and MFF Recipe Book",
    ],
    place: "Where it sits in the system: Phase 1 — Foundation & Fat Loss, first 12 weeks.",
    price: "£750",
    priceLabel: "£750 Paid in Full",
    icon: "/mff/calendar.png",
  },
  {
    id: "6-month",
    name: "6-Month Build",
    kicker: "6-Month Build",
    lead: "Build on those foundations with longer-term coaching, progressive training and nutrition adjustments.",
    summary: "",
    features: [
      "Phase 1 — Foundation & Fat Loss — completed in full",
      "Into Phase 2 — Build: a progressive training plan that increases as you do",
      "Custom nutrition updates as you move from fat loss into building",
      "Fuel Source Education — what to eat, when, and why it matters for your body",
      "Mindset challenges and accountability tasks",
      "Mid-point progress review and plan reset",
    ],
    place:
      "Where it sits in the system: Phases 1–2 — Foundation & Fat Loss complete, then into Build.",
    price: "£1,500",
    priceLabel: "£1,500 Paid in Full",
    icon: "/mff/signal-1.png",
  },
  {
    id: "12-month",
    name: "12-Month Transformation",
    kicker: "12 Months — The Complete Transformation",
    lead: "One year. One complete system. One body you finally understand.",
    summary:
      "This is personalised coaching designed to take you from where you are now to a body, lifestyle and level of confidence you can actually maintain.",
    note: "You can choose to pay in full or spread the investment into manageable monthly payments.",
    badge: "Best value",
    save: "Save £250 + Professional Photoshoot",
    features: [
      "Personalised nutrition & training",
      "Weekly 1:1 video check-ins with Paul",
      "Private WhatsApp support",
      "MFF coaching app",
      "Unlimited plan adjustments",
      "Mindset, nutrition & training coaching",
      "Fat-loss → muscle-building progression",
      "Metabolism & nutrition education",
      "Maintenance / reverse-diet strategy",
      "Final transformation photoshoot",
      "Lifetime MFF community & app access",
    ],
    closer: "You don't just get a plan. You learn how to run your own body.",
    price: "£2,750",
    priceLabel: "£2,750 Paid in Full",
    icon: "/mff/crown-1.png",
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
    title: "Foundation & Fat Loss",
    body: "The audit, the blueprint, the habits. Fat loss starts here, on a base that holds.",
  },
  {
    n: "02",
    title: "Build",
    body: "Progressive training, nutrition that adapts, and the education to understand why it works.",
  },
  {
    n: "03",
    title: "Mastery",
    body: "Metabolism, hormones, biofeedback. Learn to read your body and adjust without me.",
  },
  {
    n: "04",
    title: "Sustain",
    body: "Reverse diet or maintenance, peak week, photoshoot, graduation. Results you keep.",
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

export const promisePoints = [
  "Eat with intention and control your energy",
  "Train intelligently and recover effectively",
  "Build a sustainable lifestyle that lasts forever",
] as const;

export const planOptions = ["3 Months", "6 Months", "12 Months", "Not sure yet"] as const;

export const appFeatures = [
  "Training, nutrition and mindset tracking in the MFF app",
  "Weekly video check-ins with Paul",
  "Private WhatsApp support",
  "Unlimited plan updates",
  "MFF recipe book and private community",
] as const;
