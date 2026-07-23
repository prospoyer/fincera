import { pricingTiers, siteConfig } from "@/lib/site-config";
import { absoluteUrl, businessId } from "@/lib/seo/constants";
import { JsonLdScript } from "@/components/seo/json-ld-script";

function parsePrice(price: string) {
  const match = price.match(/\$([\d,]+)/);
  return match ? Number(match[1].replace(/,/g, "")) : undefined;
}

export function PricingJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${siteConfig.name} Pricing Plans`,
    url: absoluteUrl("/pricing"),
    itemListElement: pricingTiers.map((tier) => {
      const price = parsePrice(tier.price);
      return {
        "@type": "Offer",
        name: tier.name,
        description: tier.description,
        priceCurrency: "USD",
        ...(price ? { price } : {}),
        url: absoluteUrl("/book"),
        seller: { "@id": businessId },
        availability: "https://schema.org/InStock",
      };
    }),
  };

  return <JsonLdScript data={data} />;
}
