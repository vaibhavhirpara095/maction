import { SITE_URL } from "@/lib/env";
import { ORGANIZATION_ID, SITE_NAME } from "@/lib/seo";
import JsonLdScript from "@/components/seo/json-ld-script";

interface ArticleJsonLdProps {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  modifiedAt?: string;
  authorName?: string;
  imageUrl: string;
  section: "blog" | "case-studies";
  keywords?: string[];
}

/**
 * Emits Article/BlogPosting structured data for content detail pages.
 * BreadcrumbList is emitted by the visible <Breadcrumbs> component on the same
 * page, so it is not repeated here.
 */
export default function ArticleJsonLd({
  title,
  description,
  slug,
  publishedAt,
  modifiedAt,
  authorName,
  imageUrl,
  section,
  keywords,
}: ArticleJsonLdProps) {
  const url = `${SITE_URL}/${section}/${slug}`;
  const image = imageUrl.startsWith("http") ? imageUrl : `${SITE_URL}${imageUrl}`;

  const article = {
    "@context": "https://schema.org",
    "@type": section === "blog" ? "BlogPosting" : "Article",
    headline: title,
    description,
    image,
    datePublished: publishedAt,
    dateModified: modifiedAt ?? publishedAt,
    inLanguage: "en",
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
    author: authorName
      ? { "@type": "Person", name: authorName }
      : { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
  };

  return <JsonLdScript data={article} />;
}
