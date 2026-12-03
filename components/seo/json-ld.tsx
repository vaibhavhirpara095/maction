import { SITE_URL } from "@/lib/env";
import { ORGANIZATION_ID, SITE_NAME, WEBSITE_ID } from "@/lib/seo";
import { OFFICES } from "@/lib/site";
import JsonLdScript from "@/components/seo/json-ld-script";

/**
 * Site-wide Organization + WebSite graph, rendered once from the root layout.
 *
 * SOURCING RULE: every value here is already shown on the site (footer
 * address and phone numbers, contact email, "since 2015"). Deliberately
 * omitted until confirmed: social profile URLs (sameAs), opening hours, and
 * map coordinates — none are published anywhere on the site.
 */
export default function JsonLd() {
  const india = OFFICES[0];
  const usa = OFFICES[1];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: "Maction",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 2172,
          height: 724,
        },
        image: `${SITE_URL}/logo.png`,
        description:
          "Market research, data analytics, business and marketing consulting, and research support services for corporate clients, research agencies and academic institutions.",
        foundingDate: "2015",
        email: "info@maction.com",
        telephone: india.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "A/1/D, Chinubhai Tower, Near HK College, Ashram Road",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: "380009",
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: india.phone,
            email: "info@maction.com",
            areaServed: "IN",
            availableLanguage: ["en"],
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: usa.phone,
            areaServed: "US",
            availableLanguage: ["en"],
          },
        ],
        knowsAbout: [
          "Market research",
          "Data analytics",
          "Business consulting",
          "Marketing consulting",
          "Survey programming",
          "Fieldwork and data collection",
          "Data processing and tabulation",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };

  return <JsonLdScript data={graph} />;
}
