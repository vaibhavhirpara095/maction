import { getCaseStudies } from "@/lib/sanity/client";
import { isMockMode } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import CaseStudiesList from "@/components/sections/case-studies-list";
import SectionHeading from "@/components/ui/section-heading";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Market Research Case Studies",
  description:
    "Case studies showing how Maction Consulting applies market research, data analytics and consulting to real business decisions.",
  path: "/case-studies",
  socialTitle: "Case Studies | Maction Consulting",
  // Until Sanity is connected the listing shows fictional placeholder clients.
  noIndex: isMockMode,
});

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();

  return (
    <section className="min-h-screen bg-slate-50 py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          as="h1"
          width="wide"
          eyebrow="Our Impact"
          title="Success Stories"
          description="Real-world evidence of how we unlock competitive advantages, optimize operational workflows, and deploy enterprise AI solutions."
        />

        <CaseStudiesList caseStudies={caseStudies} />
      </div>
    </section>
  );
}