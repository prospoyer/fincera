import { founder, siteConfig } from "@/lib/site-config";
import { JsonLdScript } from "@/components/seo/json-ld-script";

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    description: founder.bio,
    worksFor: {
      "@type": "AccountingService",
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    knowsAbout: founder.specializations,
  };

  return <JsonLdScript data={data} />;
}
