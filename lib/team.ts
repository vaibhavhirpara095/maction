/**
 * Approved team members.
 *
 * Shared by the /about#team directory and the /about/team/[slug] profile pages
 * so the biography exists in exactly one place.
 *
 * SOURCING RULE: every field below is either an existing asset or a fact stated
 * in the member's own approved biography. Where a biography does not state a
 * years-of-experience figure, `experience` is "Details pending" rather than an
 * estimate. Do not invent members, photographs, dates or credentials.
 */

/** Placeholder used wherever a biography does not supply the fact. */
export const PENDING = "Details pending";

export interface TeamMember {
  slug: string;
  name: string;
  /** Short role used in listings and image alt text. */
  role: string;
  /** Full designation shown on the profile. */
  profileTitle: string;
  image: string;
  /** Source portraits are inconsistently cropped, so each one states its fit. */
  portraitFit: "contain" | "cover";
  /**
   * One- or two-sentence summary shown on the team card. Quoted VERBATIM from
   * the opening of `paragraphs[0]` — never newly written — so the card can stay
   * short without introducing copy nobody approved.
   */
  intro: string;
  /** Verbatim from the biography, or PENDING when it states no figure. */
  experience: string;
  /** Drawn only from areas the biography explicitly names. */
  expertise: string[];
  paragraphs: string[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "mahendra-chaudhary",
    name: "Mahendra Chaudhary",
    role: "Founder and Managing Director",
    profileTitle: "Founder and Managing Director",
    image: "/team/mahendra-chaudhary.png",
    portraitFit: "contain",
    intro:
      "Maction is the result of Mahendra’s conviction to achieve excellence in market research.",
    experience: "28 years",
    expertise: [
      "Market research leadership",
      "Commercial research",
      "Social and development sector research",
      "Education, automobile and telecom research",
      "Real estate, agriculture and insurance research",
      "Banking, rural and social development research",
    ],
    paragraphs: [
      "Maction is the result of Mahendra’s conviction to achieve excellence in market research. He has a solid passion for market research and 28 years of experience working on a diverse set of research projects.",
      "Before establishing Maction, he spent considerable time in both commercial and social and development sector research. He has advised world-class companies such as HUL, Reckitt Benckiser, PepsiCo, Coca-Cola, LG, HP, UNICEF and many more. He has handled projects in education, automobile, telecom, real estate, agriculture, insurance, banking, and rural and social development.",
      "Down to earth and an expert in the field of market research, he has built healthy and long-lasting relationships with clients, which is why Maction enjoys an exceptionally high rate of repeat business from its distinguished clients.",
      "Mahendra holds an MBA and is certified in Marketing Research from the University of Georgia. He enjoys spending time with his family, is an early riser and has interests in reading and yoga. He founded Maction in 2015 with a vision to provide holistic research services to clients across sectors.",
    ],
  },
  {
    slug: "yash-chaudhary",
    name: "Yash Chaudhary",
    role: "Vice President – USA Office",
    profileTitle: "Vice President – USA Office",
    image: "/team/yash-chaudhary.png",
    portraitFit: "contain",
    intro:
      "Yash is the Vice President of Maction’s USA office operations and the Branch Head.",
    // Biography states "extensive management experience" but no figure.
    experience: PENDING,
    expertise: [
      "Executive management",
      "Project control and delivery",
      "Client retention and communication",
      "Staff development",
      "Data analytics",
    ],
    paragraphs: [
      "Yash is the Vice President of Maction’s USA office operations and the Branch Head. He is an executive management professional with extensive management experience. He is committed to maintaining complete project control while delivering exceptional results and exceeding client expectations.",
      "He excels at client retention and transparent communication. Yash has developed and refined his management skills while working for the provincial government of the USA and with a major transportation company.",
      "He believes strongly in developing staff personally and professionally and in helping teams succeed together.",
      "Yash is also a self-taught programmer who enjoys data analytics projects. In his leisure time, he is an avid reader of non-fiction, with reading supporting and extending his professional skill set.",
    ],
  },
  {
    slug: "sekar-murugesan",
    name: "Sekar Murugesan",
    role: "Executive Director",
    profileTitle: "Executive Director – Insights and Analytics",
    image: "/team/sekar-murugesan.png",
    portraitFit: "contain",
    intro:
      "Sekar serves as Executive Director for Maction. He is a research and analytics professional with over 32 years of experience.",
    experience: "Over 32 years",
    expertise: [
      "Quantitative data analytics",
      "Advanced statistical analysis",
      "Primary and secondary research",
      "Qualitative research",
      "End-to-end project execution",
      "Research and analytics team leadership",
    ],
    paragraphs: [
      "Sekar serves as Executive Director for Maction. He is a research and analytics professional with over 32 years of experience. His core competencies include quantitative data analytics, advanced statistical analysis, primary and secondary research, with substantial experience in qualitative research.",
      "At Maction, he is responsible for end-to-end project execution and driving the strategic initiatives of the organization. He previously worked with various market research, analytics and consulting organizations across consumer research, business research, and the social and development sectors.",
      "Sekar is highly skilled at interpreting research findings, generating insights and translating statistical results into actionable business plans that drive organizational growth.",
      "He has extensive experience working with clients in India, Singapore, Malaysia, Canada, UAE and the USA, and has led and trained research and analytics teams.",
      "Sekar holds a postgraduate degree in Statistics and an MBA in Marketing and Systems. He enjoys spending time with his family, listening to music and learning new things.",
    ],
  },
  {
    slug: "dhaval-bundela",
    name: "Dhaval Bundela",
    role: "Assistant Manager – Operations",
    profileTitle: "Assistant Manager – Operations",
    image: "/team/dhaval-bundela.jpeg",
    portraitFit: "cover",
    intro:
      "Dhaval Bundela is a seasoned professional in field operations and quality assurance within the market research industry.",
    // Biography states "extensive experience" but no figure.
    experience: PENDING,
    expertise: [
      "Field operations management",
      "Quality assurance",
      "Large-scale fieldwork delivery",
      "Quality control protocols",
      "On-ground validation",
      "Data integrity",
    ],
    paragraphs: [
      "Dhaval Bundela is a seasoned professional in field operations and quality assurance within the market research industry. With extensive experience managing large-scale fieldwork, Dhaval specializes in ensuring that data collection processes are executed smoothly, efficiently and with the highest level of accuracy.",
      "His expertise includes supervising field teams, implementing strict quality control protocols, conducting on-ground validations and resolving operational challenges in real time. Dhaval is known for his hands-on approach, sharp attention to detail and commitment to maintaining data integrity across diverse project types and geographies.",
      "Holding a Master’s degree in Commerce (M.Com), he combines a strong understanding of business processes with practical field experience. Dhaval plays a critical role in upholding research standards, optimizing field performance and delivering reliable insights to clients through disciplined, quality-driven execution.",
    ],
  },
];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_MEMBERS.find((member) => member.slug === slug);
}
