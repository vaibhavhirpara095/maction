import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactForm from "@/components/forms/contact-form";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Request a Research Proposal",
  description:
    "Contact Maction Consulting to request a market research proposal, discuss an academic study or research partnership, or ask a general question. Offices in India and the USA.",
  path: "/contact-us",
  socialTitle: "Contact Maction Consulting",
});

export default function ContactPage() {
    return <ContactForm headingLevel="h1" />;
}