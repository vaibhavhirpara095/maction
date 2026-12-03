import { getPosts } from "@/lib/sanity/client";
import { isMockMode } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import BlogList from "@/components/sections/blog-list";
import SectionHeading from "@/components/ui/section-heading";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Market Research & Analytics Blog",
  description:
    "Practical guides on market research, survey design, segmentation, brand tracking and data analytics — written for teams that commission or run research.",
  path: "/blog",
  socialTitle: "Blog & Insights | Maction Consulting",
  // Until Sanity is connected the listing shows local placeholder posts.
  noIndex: isMockMode,
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <section className="min-h-screen bg-slate-50 py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          as="h1"
          width="wide"
          eyebrow="Maction insights"
          title="Ideas that move decisions forward"
          description="Practical perspectives on market research, analytics, strategy, and the forces shaping modern business."
        />

        <BlogList posts={posts} />
      </div>
    </section>
  );
}