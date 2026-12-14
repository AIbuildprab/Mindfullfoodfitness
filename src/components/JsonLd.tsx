import { packages } from "@/lib/content";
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
        priceRange: "£750–£2750",
        makesOffer: packages.flatMap((item) =>
          "terms" in item
            ? item.terms.map((term) => ({
                "@type": "Offer",
                name: `${item.name}, ${term.label}`,
                price: term.price.replace(/[^\d.]/g, ""),
                priceCurrency: "GBP",
              }))
            : [
                {
                  "@type": "Offer",
                  name: item.name,
                  price: item.price.replace(/[^\d.]/g, ""),
                  priceCurrency: "GBP",
                },
              ],
        ),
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
