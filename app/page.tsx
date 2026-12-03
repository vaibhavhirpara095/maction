import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/hero";
import TrustedBy from "@/components/sections/trusted-by";
import GlobalPresence from "@/components/sections/global-presence";
import Services from "@/components/sections/services";
import WhyChoose from "@/components/sections/why-choose";
import Industries from "@/components/sections/industries";
import CaseStudies from "@/components/sections/case-studies";
import Faq from "@/components/sections/faq";
import ContactForm from "@/components/forms/contact-form";
import { COMPANY_FAQS } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Market Research, Data Analytics & Consulting | Maction Consulting",
  absoluteTitle: true,
  description:
    "Market research and data analytics company providing research design, fieldwork, survey programming, data processing, analytics and business consulting for corporates, agencies and academia.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <GlobalPresence />
      <Services />
      <WhyChoose />
      <Industries />
      <CaseStudies />
      {/* Company-level FAQs. Reuses the shared Faq component (unmodified) that
          the service and industry pages already use. scroll-mt-24 clears the
          sticky header when arriving via the /#faqs anchor. */}
      <Faq
        id="faqs"
        items={COMPANY_FAQS}
        title="Frequently Asked Questions"
        description="Common questions about how we work, who we work with, and what we can take on."
        className="scroll-mt-24 bg-white py-16 sm:py-20 md:py-24"
      />
      <ContactForm />
    </>
  );
}