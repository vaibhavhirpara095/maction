import { ORGANIZATION_ID } from "@/lib/seo";
import JsonLdScript from "@/components/seo/json-ld-script";

interface ServiceJsonLdProps {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}

export default function ServiceJsonLd({
  name,
  description,
  url,
  serviceType = "Business consulting service",
}: ServiceJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    serviceType,
    // Links to the Organization node emitted by the root layout.
    provider: { "@id": ORGANIZATION_ID },
    url,
  };

  return <JsonLdScript data={jsonLd} />;
}
