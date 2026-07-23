import { serviceDetails, servicePath } from "@/lib/service-pages";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, businessId } from "@/lib/seo/constants";
import { JsonLdScript } from "@/components/seo/json-ld-script";

export function ServicesJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} Accounting Services`,
    url: absoluteUrl("/services"),
    numberOfItems: serviceDetails.length,
    itemListElement: serviceDetails.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": absoluteUrl(servicePath(service.slug)),
        name: service.title,
        description: service.description,
        url: absoluteUrl(servicePath(service.slug)),
        provider: { "@id": businessId },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
      },
    })),
  };

  return <JsonLdScript data={data} />;
}
