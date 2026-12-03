import { MetadataRoute } from "next";
import { getPosts, getCaseStudies } from "@/lib/sanity/client";
import { SERVICES } from "@/lib/services";
import { INDUSTRIES } from "@/lib/industries";
import { SITE_URL, isMockMode } from "@/lib/env";

/**
 * Only indexable, canonical URLs belong here.
 *
 * - Static pages carry no `lastModified`: stamping them with the build time
 *   tells crawlers every page changed on every deploy, which teaches them to
 *   ignore the field. CMS content uses its real publish date.
 * - Blog and case-study URLs are omitted in mock mode: those pages render
 *   local placeholder content and are served with noindex.
 * - Excluded on purpose: /thank-you and /design-preview/* (noindex), /studio
 *   and /api (disallowed in robots.ts).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly" = "monthly",
  ) => ({ url: `${baseUrl}${path}`, changeFrequency, priority });

  const staticRoutes = [
    page("", 1.0, "weekly"),
    page("/services", 0.9),
    page("/industries", 0.9),
    page("/about", 0.8),
    page("/contact-us", 0.8),
    ...(isMockMode ? [] : [page("/blog", 0.8, "weekly"), page("/case-studies", 0.8, "weekly")]),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];

  const serviceRoutes = SERVICES.map((s) => page(`/services/${s.slug}`, 0.9));
  const industryRoutes = INDUSTRIES.map((i) => page(`/industries/${i.slug}`, 0.7));

  if (isMockMode) {
    return [...staticRoutes, ...serviceRoutes, ...industryRoutes];
  }

  const [posts, caseStudies] = await Promise.all([getPosts(), getCaseStudies()]);

  const blogRoutes = posts
    .filter((post) => !post.seo?.noIndex)
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const caseStudyRoutes = caseStudies
    .filter((cs) => !cs.seo?.noIndex)
    .map((cs) => ({
      url: `${baseUrl}/case-studies/${cs.slug}`,
      ...(cs.publishedAt ? { lastModified: new Date(cs.publishedAt) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...blogRoutes,
    ...caseStudyRoutes,
  ];
}
