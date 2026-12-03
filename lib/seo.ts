import type { Metadata } from "next";
import { SITE_URL } from "@/lib/env";

export const SITE_NAME = "Maction Consulting";

/** Stable @id for the organisation node so every page's JSON-LD links to it. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Served by app/opengraph-image.tsx (1200×630). */
const DEFAULT_OG_IMAGE = "/opengraph-image";

interface PageMetadataInput {
  /** Page title. The root layout's template appends " | Maction Consulting". */
  title: string;
  /**
   * Use `title` verbatim, without the template. Needed for the homepage: the
   * template only applies to child segments, not the root segment itself.
   */
  absoluteTitle?: boolean;
  description: string;
  /** Site-relative path, e.g. "/services". Used for canonical + og:url. */
  path: string;
  /** Optional social title; defaults to "<title> | Maction Consulting". */
  socialTitle?: string;
  /** Optional social description; defaults to `description`. */
  socialDescription?: string;
  type?: "website" | "article" | "profile";
  /** Explicit OG/Twitter image. Omit to use the branded default. */
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

/**
 * Builds a complete, page-specific Metadata object.
 *
 * Next.js merges metadata shallowly: a page that sets no `openGraph` inherits
 * the root layout's (homepage) title and URL, and a page that sets a partial
 * one loses the root fields entirely. Routing every page through this helper
 * keeps canonical, og:url, og:title and twitter tags in step with the page.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  socialTitle,
  socialDescription,
  type = "website",
  image,
  publishedTime,
  modifiedTime,
  noIndex,
}: PageMetadataInput): Metadata {
  const ogTitle = socialTitle ?? (absoluteTitle ? title : `${title} | ${SITE_NAME}`);
  const ogDescription = socialDescription ?? description;
  // Setting `openGraph` on a page drops the root app/opengraph-image, so the
  // branded default is referenced explicitly whenever no page image is given.
  const images = image
    ? [{ url: image, alt: ogTitle }]
    : [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images,
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [image ?? DEFAULT_OG_IMAGE],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/**
 * Serialises JSON-LD for a native <script type="application/ld+json">.
 * Escapes "<" so CMS-supplied strings cannot close the script element
 * (per the Next.js JSON-LD guide).
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
