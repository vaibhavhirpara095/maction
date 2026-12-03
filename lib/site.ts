/**
 * Single source of truth for company-level facts reused across pages
 * (homepage hero, About page, footer). Keep marketing numbers here so they
 * never drift between sections.
 */

/**
 * Only verifiable facts belong here.
 *
 * "Projects Completed", "Countries Served" and "Enterprise Clients" counts were
 * removed because no source could be produced for them. "Since 2015" was
 * corroborated by the founder biography (formerly lib/team.ts; see git history). Do not add a figure
 * back without a source.
 */
export const COMPANY_STATS = [
  { value: "Since 2015", label: "Delivering research" },
] as const;

export const OFFICES = [
  {
    country: "India",
    flag: "/in.svg",
    address: ["A/1/D, Chinubhai Tower,", "Near HK College, Ashram Road,", "Ahmedabad - 380009, India"],
    phone: "+91 756 729 6146",
    phoneHref: "tel:+917567296146",
  },
  {
    country: "USA",
    flag: "/us.svg",
    address: [],
    phone: "+1 (515) 344-1068",
    phoneHref: "tel:+15153441068",
  },
] as const;

/**
 * Credential assets only — deliberately no membership or validity wording.
 *
 * The labels below state what each asset itself shows and nothing more:
 *   - /iso.png  reads "ISO 20252:2019"
 *   - /eso.png  is the ESOMAR mark
 *   - /msri.png is the Market Research Society of India mark
 *
 * UNCONFIRMED: whether each accreditation/membership is currently active has
 * not been verified. Do not reintroduce "Member" or "Certified" wording, an
 * issuing body, a certificate number or an expiry date without confirmation.
 * Insights Association and D&B were removed at the client's instruction.
 */
export const ACCREDITATIONS = [
  { src: "/iso.png", alt: "ISO 20252:2019", name: "ISO 20252:2019" },
  { src: "/eso.png", alt: "ESOMAR", name: "ESOMAR" },
  { src: "/msri.png", alt: "Market Research Society of India", name: "MRSI" },
] as const;

/**
 * Company-level FAQs for the homepage.
 *
 * Deliberately distinct from SERVICE_FAQS (lib/services.ts, shown on the four
 * service pages) and from the per-sector FAQs in lib/industries-content.ts, so
 * no question is answered twice across the site.
 *
 * SOURCING RULE: every answer restates something already established elsewhere
 * on this site — the service catalogue, the approved About copy, the industry
 * briefs, the footer contact details, or the contact form's enquiry types. No
 * counts, countries, client names, timelines, credential status or guarantees.
 */
export const COMPANY_FAQS = [
  {
    question: "What does Maction Consulting do?",
    answer:
      "Maction provides market research, data analytics, business and marketing consulting, and research support services. Engagements range from a single focused study through to end-to-end programmes covering research design, fieldwork, data processing, analysis and reporting.",
  },
  {
    question: "Who does Maction work with?",
    answer:
      "We work with corporate clients, international research agencies and academic institutions. Corporate teams typically commission research to inform a commercial decision, agencies partner with us for execution capacity under their own client relationship, and academic researchers use our fieldwork and data management for structured studies.",
  },
  {
    question: "Which industries do you cover?",
    answer:
      "We publish sector briefs for 17 industries, spanning FMCG, healthcare and retail through to agriculture, engineering, construction and energy. Each brief sets out the research services available for that sector, the questions they answer, and how the work is executed. You can browse them all on the Industries page.",
  },
  {
    question: "Can you run fieldwork and data collection, or only analysis?",
    answer:
      "Both. We handle data collection as well as the analysis that follows — survey programming and scripting, fieldwork and panel management, data processing and coding, transcription and translation, and tabulation and charting.",
  },
  {
    question: "Do you support research agencies that need execution capacity only?",
    answer:
      "Yes. Agencies partner with us for fieldwork, survey programming, data processing and tabulation delivered to their own design and specification, in their required output format and under their client relationship. Our Research Support Services line exists for exactly this kind of work.",
  },
  {
    question: "Do you combine qualitative and quantitative research?",
    answer:
      "Yes. Many engagements pair quantitative work, which sizes and measures, with qualitative depth, which explains the reasoning behind the numbers. The balance follows the decision being made rather than a fixed house methodology.",
  },
  {
    question: "Where is Maction based?",
    answer:
      "Maction has operated since 2015. Maction is headquartered in Ahmedabad and operates data collection offices. Contact numbers for India and the United States are listed in the footer of every page.",
  },
  {
    question: "How do we start a project with Maction?",
    answer:
      "Send an enquiry through the contact form and choose the option that fits — request a proposal, academic research enquiry, research partnership enquiry, or general business enquiry. It helps to outline the decision you are trying to make, the market or audience involved, and any constraints on scope.",
  },
];

export const COMPANY_VALUES = [
  {
    title: "Methodological Rigour",
    description:
      "Every engagement is grounded in validated research design, representative sampling, and statistically defensible analysis.",
  },
  {
    title: "Actionable Insight",
    description:
      "We translate data into decisions — clear recommendations leadership teams can act on, not dashboards that gather dust.",
  },
  {
    title: "Global, Local Expertise",
    description:
      "International field capability paired with deep on-the-ground understanding of regional consumer behaviour.",
  },
  {
    title: "Technology-Led",
    description:
      "Modern analytics and data pipelines applied where they add genuine analytical leverage — not novelty for its own sake.",
  },
] as const;
