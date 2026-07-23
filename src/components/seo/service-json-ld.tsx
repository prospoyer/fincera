import type { ServiceDetail } from "@/lib/service-pages";
import { servicePath } from "@/lib/service-pages";
import { absoluteUrl, businessId } from "@/lib/seo/constants";
import { JsonLdScript } from "@/components/seo/json-ld-script";

export function ServiceJsonLd({ service }: { service: ServiceDetail }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(servicePath(service.slug)),
    name: service.title,
    description: service.metaDescription,
    url: absoluteUrl(servicePath(service.slug)),
    provider: { "@id": businessId },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    serviceType: service.title,
  };

  return <JsonLdScript data={data} />;
}
