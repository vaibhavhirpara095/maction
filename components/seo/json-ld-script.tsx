import { serializeJsonLd } from "@/lib/seo";

/**
 * Native <script type="application/ld+json">. Structured data is not
 * executable code, so next/script is the wrong tool here (see the Next.js
 * JSON-LD guide); the payload is escaped by serializeJsonLd.
 */
export default function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
