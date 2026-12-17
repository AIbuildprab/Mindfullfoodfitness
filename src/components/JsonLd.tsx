import { inPersonPricing, starterPlan, ultimatePlan } from "@/lib/content";
import { site } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${site.url}#business`,
        name: site.name,
        url: site.url,
        image: `${site.url}/mff/hero-bg.webp`,
        telephone: site.phoneHref.replace("tel:", ""),
        email: site.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Leicester",
          addressCountry: "GB",
        },
        priceRange: "£40–£2750",
        makesOffer: [
          { name: starterPlan.name, price: starterPlan.price },
          { name: "Ultimate Yearly", price: ultimatePlan.billing.yearly.price },
          { name: "Ultimate Monthly", price: ultimatePlan.billing.monthly.price },
        ]
          .map((item) => ({
            "@type": "Offer",
            name: `${item.name} online coaching`,
            price: item.price.replace(/[^\d.]/g, ""),
            priceCurrency: "GBP",
          }))
          .concat([
            {
              "@type": "Offer",
              name: "One-off in-person session, Leicester",
              price: String(inPersonPricing.perSession),
              priceCurrency: "GBP",
            },
          ]),
        sameAs: [site.instagram, site.facebook, site.youtube],
      },
      {
        "@type": "Person",
        name: site.coach,
        jobTitle: "Personal Trainer & Online Coach",
        worksFor: { "@id": `${site.url}#business` },
        url: site.url,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
