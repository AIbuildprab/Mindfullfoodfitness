export const site = {
  name: "Mindfull Food Fitness",
  short: "MFF",
  coach: "Paul McGann",
  tagline: "The Last Coach You'll Ever Need",
  hero: "Stop chasing quick fixes. Start building a body you understand.",
  description:
    "No gimmicks. No guesswork. Expert coaching, real food, smart training and the knowledge to own your results for life. Online coaching with Paul McGann, plus 1:1 training in Leicester.",
  url: "https://mindfullfoodfitness.com",
  bookingUrl: "https://calendly.com/mff-2018/freestrategycall",
  whatsapp: "https://wa.link/rb80kp",
  instagram: "https://www.instagram.com/paulmcgann_mff",
  facebook: "http://facebook.com/Mindfullfoodandfitness",
  youtube: "https://www.youtube.com/@mindfullfoodfitness",
  googleReviews: "https://maps.app.goo.gl/U4XqemSiPvApqzgL6",
  email: "paul@mindfullfoodfitness.com",
  phoneDisplay: "07516 336826",
  phoneHref: "tel:+447516336826",
  whatsappNumber: "447516336826",
  location: "Leicester, UK",
  reviewsCount: 33,
  established: 2018,
  responseTime: "I’ll come back to you within 24 hours.",
  footerStory:
    "At 30, my world shifted. My sister was diagnosed with cancer, and after five years of fighting she passed away. Losing her — and watching the rest of my family struggle with their health — changed how I saw everything. I left the kitchen to learn how food, training and mindset actually work, so I could help people take control of their health while they still can.",
} as const;

export const nav = [
  { href: "/#testimonials", id: "testimonials", label: "Client Stories" },
  { href: "/#programme", id: "programme", label: "The Programme" },
  { href: "/#mff-nutrition", id: "mff-nutrition", label: "MFF Nutrition" },
  { href: "/#whats-included", id: "whats-included", label: "What’s Included" },
  { href: "/#gallery", id: "gallery", label: "Gallery" },
  { href: "/#reviews", id: "reviews", label: "Reviews" },
  { href: "/#pricing", id: "pricing", label: "Pricing" },
  { href: "/#in-person", id: "in-person", label: "In-Person Training" },
  { href: "/#promise", id: "promise", label: "Promise" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;

/** Compact header navigation: groups fold the page sections into five choices. */
export type NavGroup =
  | { label: string; href: string; id: string }
  | { label: string; id: string; items: readonly { href: string; id: string; label: string }[] };

export const navGroups: readonly NavGroup[] = [
  {
    label: "Programme",
    id: "programme-group",
    items: [
      { href: "/#programme", id: "programme", label: "The Programme" },
      { href: "/#mff-nutrition", id: "mff-nutrition", label: "MFF Nutrition" },
      { href: "/#whats-included", id: "whats-included", label: "What’s Included" },
    ],
  },
  {
    label: "Results",
    id: "results-group",
    items: [
      { href: "/#testimonials", id: "testimonials", label: "Client Stories" },
      { href: "/#gallery", id: "gallery", label: "Gallery" },
      { href: "/#reviews", id: "reviews", label: "Reviews" },
    ],
  },
  {
    label: "Pricing",
    id: "pricing-group",
    items: [
      { href: "/#pricing", id: "pricing", label: "Packages" },
      { href: "/#in-person", id: "in-person", label: "In-Person Training" },
    ],
  },
  {
    label: "About",
    id: "about-group",
    items: [
      { href: "/#about", id: "about", label: "About Paul" },
      { href: "/#promise", id: "promise", label: "Our Promise" },
    ],
  },
  { label: "Contact", href: "/#contact", id: "contact" },
];
