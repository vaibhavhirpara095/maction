import type { Industry } from "./industries";

/**
 * Deep, sector-specific content for each /industries/[slug] page.
 *
 * Split out of lib/industries.ts purely for file size — it is merged into
 * INDUSTRIES_BY_SLUG there and has no other consumer. `import type` keeps this
 * a compile-time-only dependency, so there is no runtime import cycle.
 *
 * SOURCING RULE: describes capability and method only. No country counts,
 * project counts, client counts, client names, awards, timelines or outcome
 * metrics — none of those are verified. Keep it that way.
 */
export const INDUSTRY_CONTENT: Record<string, Partial<Industry>> = {
  "healthcare-pharmaceuticals": {
    h1: "Healthcare and pharmaceutical market research",
    servicesHeading: "Where healthcare research earns its keep.",
    executionLead:
      "Healthcare research lives or dies on reaching the right respondent and documenting how you reached them. We build studies around verified professional samples and consent-aware patient recruitment, then keep an audit trail from first contact through to the final table.",
    executionSteps: [
      {
        title: "Study design and ethics framing",
        body: "We define the clinical or commercial decision first, then design instruments that specialists will actually complete — screeners that confirm specialty and caseload, question logic that respects clinical nuance, and consent language appropriate to patient-facing work.",
      },
      {
        title: "Physician and patient recruitment",
        body: "Healthcare samples are small and time-poor. We recruit against specialty, practice setting and patient volume rather than broad demographics, and schedule around clinical hours so participation does not depend on a clinician's goodwill alone.",
      },
      {
        title: "Data collection and validation",
        body: "Interviews and surveys are monitored while in field. We check specialty claims, flag inconsistent treatment-pathway answers for review, and verify open-ended clinical responses rather than accepting them at face value.",
      },
      {
        title: "Processing, coding and analysis",
        body: "Clinical verbatims are coded to a reviewed frame, therapy-area terminology is standardised, and results are analysed by segment — specialty, setting, prescribing behaviour — so findings map onto the decisions medical and commercial teams actually face.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Pharmaceutical, device and healthcare delivery teams use our work for launch planning, positioning, market access and tracking how a product is received across care pathways.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies partner with us for healthcare fieldwork and data processing capacity — specialist recruitment, scripting, coding and tabulation delivered to their specification and under their client relationship.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Research groups and public-health programmes use our fieldwork and data management for structured studies where sampling discipline and documentation matter as much as the result.",
      },
    ],
    faqs: [
      {
        question: "How do you reach physicians and other healthcare professionals?",
        answer:
          "We recruit against verified professional criteria — specialty, practice setting, years in practice and patient caseload — rather than general consumer profiles. Interviews are scheduled around clinical commitments, and screening responses are checked before a participant enters the study.",
      },
      {
        question: "Can you run patient research responsibly?",
        answer:
          "Yes. Patient-facing studies are built with informed consent, clear data-handling terms and question design reviewed for sensitivity. We collect only what the research question requires, and participants can decline specific questions without leaving the study.",
      },
      {
        question: "What kinds of healthcare decisions does this research support?",
        answer:
          "Typically product positioning, launch readiness, market access, treatment-pathway understanding, patient adherence barriers and communication testing. The design follows the decision — a market-access question and an adherence question call for different instruments.",
      },
      {
        question: "Do you combine patient and provider perspectives in one study?",
        answer:
          "Often, yes. Where a decision depends on both sides of a care pathway, we field parallel instruments and analyse them together so gaps between what clinicians intend and what patients experience become visible.",
      },
    ],
  },

  fmcg: {
    h1: "FMCG market research and consumer insights",
    // Editorial fields live here because FMCG's other rich content sits in the
    // base array; without these the page rendered an empty H1.
    editorialEyebrow: "Consumer choice / category growth",
    editorialHero: "Make the next",
    editorialAccent: "choice obvious.",
    editorialTopics: ["Consumer behaviour", "Brand and category", "Pricing and packaging"],
    editorialSectionHeading: "Clear insight for fast-moving categories.",
    editorialSectionLead:
      "FMCG decisions are made against a moving shelf. We connect consumer, shopper and category evidence so brand, product and commercial teams can act on the same picture.",
    editorialTensionHeading: "The shelf keeps changing.",
    editorialOpportunityHeading: "Evidence makes the call.",
    servicesHeading: "Where consumer evidence changes the decision.",
    executionLead:
      "Fast-moving categories punish slow research and reward representative sampling. We run consumer and shopper fieldwork across the channels where the category is actually bought, and process the data so brand, pricing and retail questions can be answered from one dataset.",
    executionSteps: [
      {
        title: "Category and sample framing",
        body: "We define category buyers by real purchase behaviour — frequency, basket role, channel — rather than demographics alone, so the sample reflects who actually drives volume rather than who is easiest to reach.",
      },
      {
        title: "Consumer and shopper fieldwork",
        body: "Studies run across the settings that matter to the category: in-home and online for usage and attitudes, in-store and at-shelf for shopper behaviour, and digital channels for discovery and comparison.",
      },
      {
        title: "Data processing and quality control",
        body: "Responses are de-duplicated, speeders and straight-liners removed, and open-ended answers coded to a category-specific frame. Price and concept data are checked for internal consistency before any model is built.",
      },
      {
        title: "Analysis and commercial read-out",
        body: "Segmentation, concept scores, price sensitivity and brand measures are analysed together, so a packaging result can be read against the pricing result instead of arriving as separate, unconnected reports.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Brand, insights and category teams use our work for concept and packaging decisions, pricing, brand tracking and understanding how shoppers behave across channels.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use us for consumer and shopper fieldwork, survey programming, data processing and tabulation — executed to their design and delivered in their required output format.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Consumer behaviour and marketing researchers use our fieldwork and data preparation for studies that need structured sampling and clean, documented datasets.",
      },
    ],
  },

  "retail-ecommerce": {
    h1: "Retail and e-commerce market research",
    servicesHeading: "Where the journey breaks, and why.",
    executionLead:
      "Retail questions rarely sit in one channel. We combine observed behaviour with stated reasoning so teams can see not just where shoppers drop out, but what would have kept them — across store, site and app.",
    executionSteps: [
      {
        title: "Journey scoping",
        body: "We map the purchase journey for the specific category before fielding, so the study measures the stages that matter — discovery, comparison, checkout, delivery, return — rather than a generic funnel.",
      },
      {
        title: "Omnichannel fieldwork",
        body: "Shopper research runs where the behaviour happens: intercepts and accompanied shops in store, task-based testing online, and post-purchase follow-up to capture fulfilment and returns experience.",
      },
      {
        title: "Behavioural and survey data processing",
        body: "Self-reported data is cleaned and reconciled against observed task outcomes, so a stated preference that contradicts observed behaviour is flagged rather than averaged away.",
      },
      {
        title: "Conversion and segment analysis",
        body: "Friction points are quantified by segment and channel, and ranked by how many shoppers they affect — turning a long list of usability observations into a prioritised commercial agenda.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Retail, digital and customer-experience teams use our work to diagnose conversion loss, understand channel differences, and test pricing, promotion and loyalty decisions.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our shopper fieldwork, intercept capability and data processing to extend their own retail programmes without adding fixed operational overhead.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Retail and consumer-behaviour researchers use our data collection and processing for studies on purchase decision-making and channel behaviour.",
      },
    ],
    faqs: [
      {
        question: "Can you research in-store and online behaviour in the same study?",
        answer:
          "Yes. A single programme can cover both, using store intercepts or accompanied shops alongside online task-based testing. The value is in comparing them — the same shopper often behaves differently by channel, and that gap is usually where the commercial opportunity sits.",
      },
      {
        question: "How do you identify where shoppers abandon a purchase?",
        answer:
          "By combining observed task behaviour with follow-up questioning at the point of abandonment. Observation shows where people stop; questioning establishes whether it was price, trust, delivery terms, information gaps or simply a better alternative elsewhere.",
      },
      {
        question: "Can research inform pricing and promotion decisions?",
        answer:
          "Yes. Pricing studies can establish perceived value, acceptable ranges and sensitivity by segment, and promotional mechanics can be tested before rollout so margin is not given away where it changes no behaviour.",
      },
      {
        question: "Do you measure the post-purchase experience?",
        answer:
          "Where it affects the decision being made, yes. Delivery, returns and service recovery shape repeat purchase, so a retention question usually needs post-purchase evidence rather than purchase-moment evidence alone.",
      },
    ],
  },

  "information-technology": {
    h1: "Information technology market research",
    servicesHeading: "Where technology buyers actually decide.",
    executionLead:
      "Technology purchases are made by committees, not individuals. We recruit against role in the buying decision rather than job title alone, so the research reflects how evaluation, budget and veto power are really distributed.",
    executionSteps: [
      {
        title: "Buying-centre mapping",
        body: "Before fielding we establish who participates in the decision — evaluator, economic buyer, technical approver, end user — and sample against those roles so no single perspective is mistaken for the whole account view.",
      },
      {
        title: "B2B respondent recruitment",
        body: "Technical and senior commercial respondents are hard to reach and quick to disengage. We screen on verifiable responsibility and environment, and keep instruments tight enough to respect their time.",
      },
      {
        title: "Data validation",
        body: "Claimed technical environments and budget authority are checked for internal consistency, and low-effort responses are removed before analysis — small B2B samples cannot absorb poor-quality completes.",
      },
      {
        title: "Analysis by role and account",
        body: "Findings are analysed by decision role and, where sample allows, rolled up to an account view, so product and marketing teams can see where a proposition convinces the evaluator but fails the approver.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Product, marketing and strategy teams use our work for proposition testing, competitive positioning, pricing and packaging, and understanding adoption barriers.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our B2B recruitment, survey programming and data processing capacity for technology studies that need specialist respondents.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying technology adoption and organisational decision-making use our fieldwork and data preparation for structured, documented datasets.",
      },
    ],
    faqs: [
      {
        question: "How do you reach senior technical decision-makers?",
        answer:
          "By screening on demonstrable responsibility — systems owned, budget influence, evaluation involvement — rather than self-declared seniority. Instruments are kept short and scheduled flexibly, because the main barrier with this audience is time rather than willingness.",
      },
      {
        question: "Can you research a technical product category we are new to?",
        answer:
          "Yes. We start with a briefing and desk phase to establish the category's vocabulary, evaluation criteria and competitive set, so the instrument uses language buyers recognise instead of imposing unfamiliar framing.",
      },
      {
        question: "Can you test pricing and packaging for software or services?",
        answer:
          "Yes. Pricing research can cover tier structure, feature bundling, contract terms and perceived value by segment — useful where the commercial question is how to package rather than simply what to charge.",
      },
      {
        question: "Do you cover both buyers and end users?",
        answer:
          "Where the decision requires it. Purchase and daily use are frequently separate populations with different priorities, and renewal risk often sits with users whose experience never reached the buyer.",
      },
    ],
  },

  telecommunications: {
    h1: "Telecommunications market research",
    servicesHeading: "Where subscribers decide to stay or go.",
    executionLead:
      "Telecom decisions turn on experience over time rather than a single moment. We design research that separates perception of network quality from measured service reality, and that distinguishes genuine switching intent from routine dissatisfaction.",
    executionSteps: [
      {
        title: "Subscriber sample design",
        body: "Samples are built to reflect plan type, tenure, usage intensity and service area, so results are not dominated by whichever subscriber group is easiest to survey.",
      },
      {
        title: "Experience and perception fieldwork",
        body: "We field across the touchpoints that shape opinion — service usage, support contact, billing and upgrade moments — because a subscriber's view of a network is usually formed by its worst interaction.",
      },
      {
        title: "Data processing",
        body: "Responses are cleaned, duplicate accounts identified, and perception measures aligned to tenure and plan so comparisons across subscriber groups are genuinely like-for-like.",
      },
      {
        title: "Churn and driver analysis",
        body: "We separate the factors that correlate with dissatisfaction from those that predict actual switching, so retention effort goes where it changes behaviour rather than where complaints are loudest.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Operator and service-provider teams use our work for churn diagnostics, plan and pricing research, brand tracking and service-experience measurement.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our subscriber fieldwork, scripting and data processing capacity for telecom tracking and ad-hoc studies.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying communications access, digital inclusion and service adoption use our data collection and processing support.",
      },
    ],
    faqs: [
      {
        question: "Can research explain why subscribers churn?",
        answer:
          "It can identify the drivers that precede switching and separate them from general dissatisfaction. The distinction matters: many subscribers complain without leaving, while others leave over a specific, fixable failure they never raised as a complaint.",
      },
      {
        question: "How do you measure perceived network quality?",
        answer:
          "Through structured subscriber assessment tied to usage context and location type, kept distinct from technical performance data. Perception and measured performance often diverge, and that gap is itself a finding worth acting on.",
      },
      {
        question: "Can you support plan and pricing decisions?",
        answer:
          "Yes. Research can test plan structures, data allowances, bundling and upgrade paths, establishing which elements subscribers value enough to pay for and which are assumed to be included.",
      },
      {
        question: "Do you run continuous tracking as well as one-off studies?",
        answer:
          "Both. Tracking suits brand and experience measures where direction over time is the point; ad-hoc studies suit specific decisions such as a plan restructure or a proposition launch.",
      },
    ],
  },

  "financial-services-banking": {
    h1: "Financial services and banking market research",
    servicesHeading: "Where trust decides the outcome.",
    executionLead:
      "Financial research deals with sensitive subject matter and guarded respondents. We design instruments that establish trust early, ask about money in language people actually use, and handle the resulting data with appropriate restraint.",
    executionSteps: [
      {
        title: "Instrument design for sensitive topics",
        body: "Questions on income, debt, savings and financial stress are sequenced and framed to reduce withdrawal and social-desirability bias, and we collect the minimum detail the research question genuinely needs.",
      },
      {
        title: "Customer and prospect fieldwork",
        body: "We sample across product holding, channel preference and life stage, and field through channels appropriate to the audience — digital-first for some segments, assisted or in-person where confidence with digital tools is lower.",
      },
      {
        title: "Data handling and processing",
        body: "Sensitive responses are processed with restricted handling, financial figures are range-checked, and verbatims mentioning personal circumstances are reviewed before coding.",
      },
      {
        title: "Segment and journey analysis",
        body: "Results are analysed by product holding and life stage so a finding about digital friction is not read as universal when it belongs to one segment.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Banking, insurance and fintech teams use our work for customer experience measurement, product concept testing, digital journey research and brand tracking.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our financial-services fieldwork and data processing for studies requiring careful handling of sensitive subject matter.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers working on financial inclusion, household finance and consumer behaviour use our fieldwork and data preparation.",
      },
    ],
    faqs: [
      {
        question: "How do you research sensitive financial topics?",
        answer:
          "By establishing purpose and confidentiality before sensitive questions appear, using language respondents recognise rather than product jargon, and collecting only the detail the question requires. Ranges usually serve the analysis as well as exact figures and materially improve response rates.",
      },
      {
        question: "Can you research both digital and branch-based customers?",
        answer:
          "Yes, and keeping both in scope matters. Digital-only sampling systematically excludes customers whose experience is most likely to reveal service gaps, which biases results toward the already-satisfied.",
      },
      {
        question: "What kinds of decisions does financial research support?",
        answer:
          "Product and proposition design, pricing and fee structures, digital journey improvement, customer experience measurement, segmentation and brand positioning.",
      },
      {
        question: "Can you test a new financial product before launch?",
        answer:
          "Yes. Concept research can assess comprehension, perceived value, trust and likely adoption — with comprehension often the decisive factor, since a product customers cannot explain back is rarely one they will buy.",
      },
    ],
  },

  "social-rural-research": {
    h1: "Social and rural market research",
    servicesHeading: "Where distance and language shape the data.",
    executionLead:
      "Social and rural studies succeed on fieldwork discipline. We plan for distance, language and literacy from the outset, and build quality control that works when supervision cannot be continuous.",
    executionSteps: [
      {
        title: "Community-aware study design",
        body: "Instruments are designed for oral administration where literacy varies, and translated and back-checked so meaning survives the move between languages rather than only the words.",
      },
      {
        title: "On-ground data collection",
        body: "Field teams work with local context and language, with routes and timing planned around community availability and seasonal patterns rather than researcher convenience.",
      },
      {
        title: "Field quality control",
        body: "Supervision includes spot checks, back-checks on a share of completed interviews and review of interviewer-level patterns — the most reliable way to detect problems where remote monitoring is limited.",
      },
      {
        title: "Processing and evaluation analysis",
        body: "Multilingual responses are translated and coded to a consistent frame, and analysis is structured for programme and evaluation use, including comparison against baseline where one exists.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Organisations with rural and semi-urban markets or community programmes use our work for needs assessment, access studies and programme evaluation.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our on-ground fieldwork, multilingual capability and data processing for social research requiring in-person collection.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Development and social science researchers use our field execution and data management for studies where sampling discipline and documentation are central to credibility.",
      },
    ],
    faqs: [
      {
        question: "How do you collect reliable data in rural areas?",
        answer:
          "Through in-person fieldwork by teams working in the local language, with routes and timing planned around community availability. Quality rests on supervision — spot checks, back-checks on a share of interviews, and review of interviewer-level patterns rather than relying on the completed form alone.",
      },
      {
        question: "Can you run research in multiple languages?",
        answer:
          "Yes. Instruments are translated and back-checked so that question intent survives translation, and responses are translated and coded consistently so results remain comparable across language groups.",
      },
      {
        question: "Do you support programme evaluation?",
        answer:
          "Yes. Evaluation work can cover needs assessment, baseline measurement, implementation review and outcome assessment, structured so findings are usable by programme teams rather than only by researchers.",
      },
      {
        question: "How do you handle low literacy among respondents?",
        answer:
          "Instruments are designed for oral administration, with question wording and response scales that work when read aloud and visual aids where a scale would otherwise be difficult to convey.",
      },
    ],
  },

  education: {
    h1: "Education market research",
    servicesHeading: "Where the learner journey actually turns.",
    executionLead:
      "Education research involves several populations with different stakes in the same decision. We design studies that keep learners, parents and institutional staff distinct, and that respect the duty of care owed to younger respondents.",
    executionSteps: [
      {
        title: "Stakeholder-aware design",
        body: "Enrolment and satisfaction questions are built separately for learners, parents and staff, because the person choosing, the person paying and the person delivering rarely weigh the same factors.",
      },
      {
        title: "Fieldwork across the academic calendar",
        body: "Timing is planned around the academic year — enrolment decisions, term pressure and assessment periods all affect who is reachable and how they answer.",
      },
      {
        title: "Responsible data collection",
        body: "Where research involves younger participants, consent and safeguarding requirements are established before fieldwork begins, and instruments are reviewed for age-appropriate language.",
      },
      {
        title: "Processing and institutional reporting",
        body: "Open-ended feedback is coded to a consistent frame and results are analysed by programme, cohort and stage so institutions can act at the level where change is possible.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Education providers and EdTech teams use our work for demand assessment, product research, satisfaction tracking and understanding enrolment decisions.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our education fieldwork and data processing for studies requiring access to learner, parent and institutional audiences.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Institutions and education researchers use our fieldwork, survey programming and data preparation for structured studies and internal evaluation.",
      },
    ],
    faqs: [
      {
        question: "Can you research learners, parents and institutions together?",
        answer:
          "Yes, and it is usually necessary. The person choosing a programme, the person funding it and the person delivering it apply different criteria, so a single combined sample tends to average away the disagreement that matters most.",
      },
      {
        question: "How do you assess demand for a new programme or course?",
        answer:
          "By testing the proposition with prospective learners and influencers, examining alternatives under consideration, and establishing the factors driving choice — cost, format, duration, recognition and expected outcome.",
      },
      {
        question: "Do you support student satisfaction and experience tracking?",
        answer:
          "Yes. Tracking can cover teaching, support services, facilities and overall experience, analysed by programme and stage so institutions can act where responsibility actually sits.",
      },
      {
        question: "Can you research younger participants responsibly?",
        answer:
          "Where consent and safeguarding requirements are established in advance, yes. Instruments are reviewed for age-appropriate language, and participation is arranged through the appropriate institutional and parental permissions.",
      },
    ],
  },

  automotive: {
    h1: "Automotive market research",
    servicesHeading: "Where the purchase decision is really made.",
    executionLead:
      "Automotive purchases are long, considered and heavily influenced by the dealer and ownership experience. We research across the full cycle rather than the showroom moment alone, because the decision is usually settled before arrival and revisited long after.",
    executionSteps: [
      {
        title: "Purchase-cycle scoping",
        body: "We establish where the decision currently sits for the audience in question — consideration, shortlisting, purchase or renewal — and design to that stage instead of surveying the whole journey shallowly.",
      },
      {
        title: "Buyer and owner fieldwork",
        body: "Research covers intenders, recent buyers and existing owners, including dealer interaction and service experience, which shape repurchase more reliably than the original sale.",
      },
      {
        title: "Data processing",
        body: "Vehicle, variant and ownership details are standardised so comparisons hold across models and markets, and claimed intent is checked against stated budget and timing before it enters the analysis.",
      },
      {
        title: "Segment and feature analysis",
        body: "Feature preference, price sensitivity and brand consideration are analysed by buyer segment, separating features that genuinely drive choice from those that merely interest people when asked.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Manufacturer and distributor teams use our work for product and feature research, brand tracking, buyer segmentation and dealer experience measurement.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our automotive fieldwork and data processing for buyer, owner and dealer studies.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers working on mobility, transport behaviour and technology adoption use our data collection and processing support.",
      },
    ],
    faqs: [
      {
        question: "Can you research electric vehicle adoption?",
        answer:
          "Yes. EV research can cover consideration drivers and barriers, charging access and anxiety, running-cost perception and the trade-offs buyers make against conventional alternatives. Perceived barriers often differ sharply from actual ownership experience, which is why both populations are worth including.",
      },
      {
        question: "Do you research the dealer and ownership experience?",
        answer:
          "Yes. Service, support and the dealer relationship shape repurchase and recommendation at least as much as the vehicle, so retention questions generally require ownership evidence rather than purchase-moment evidence.",
      },
      {
        question: "How do you test vehicle features and configurations?",
        answer:
          "Through structured preference and trade-off research that forces prioritisation. Asking whether a feature is desirable yields agreement from nearly everyone; asking what buyers would give up to have it produces a usable answer.",
      },
      {
        question: "Can research support pricing decisions?",
        answer:
          "Yes. Pricing work can establish acceptable ranges, variant and trim value perception, and sensitivity by buyer segment, including how price interacts with specification choices.",
      },
    ],
  },

  agriculture: {
    h1: "Agriculture market research",
    servicesHeading: "Where decisions follow the season.",
    executionLead:
      "Agricultural research has to meet farmers where they are, on their schedule. We plan fieldwork around crop calendars and field locations, and design instruments that work in conversation rather than on paper.",
    executionSteps: [
      {
        title: "Seasonal study planning",
        body: "Fieldwork is scheduled against the crop cycle — sowing, growing, harvest and post-harvest periods shape both availability and the answers given, so timing is a design decision rather than a logistical one.",
      },
      {
        title: "On-farm and channel data collection",
        body: "We collect from growers in their own context and from the channel around them — dealers, distributors and input retailers — because what is recommended at the counter frequently decides what is bought.",
      },
      {
        title: "Field validation",
        body: "Farm size, crop and input claims are checked for internal consistency, and field teams are supervised with back-checks to confirm interviews took place as recorded.",
      },
      {
        title: "Processing and demand analysis",
        body: "Responses are standardised across regional units and local terminology, then analysed by farm size, crop and region so recommendations hold for the grower segments they describe.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Agricultural input, equipment and agritech teams use our work for product research, adoption studies, channel intelligence and demand assessment.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our on-ground agricultural fieldwork and data processing for grower and channel studies requiring in-person collection.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Agricultural economics and rural development researchers use our field execution and data management for structured studies.",
      },
    ],
    faqs: [
      {
        question: "How do you reach farmers for research?",
        answer:
          "Through in-person fieldwork at farm and village level, conducted in the local language and scheduled around the crop calendar. Timing is a methodological choice — the same question asked at sowing and after harvest can produce materially different answers.",
      },
      {
        question: "Can you research both growers and the supply channel?",
        answer:
          "Yes, and the combination is usually more informative than either alone. Dealer and retailer recommendation often carries more weight at the point of purchase than brand preference formed beforehand.",
      },
      {
        question: "What kinds of agricultural decisions does research support?",
        answer:
          "Input and equipment product decisions, adoption barriers for new practices or technology, channel and distribution strategy, pricing, and demand assessment by crop and region.",
      },
      {
        question: "How do you handle varied local terminology and units?",
        answer:
          "Instruments use locally recognised terms and measures during collection, and responses are standardised during processing so results remain comparable across regions without distorting what respondents actually said.",
      },
    ],
  },

  chemicals: {
    h1: "Chemicals market research",
    servicesHeading: "Where specification meets commercial reality.",
    executionLead:
      "Chemicals is a technical B2B category where the specifier, the buyer and the end user are often three different people. We recruit across those roles and design instruments that hold up to technical scrutiny.",
    executionSteps: [
      {
        title: "Technical scoping",
        body: "A briefing and desk phase establishes the application, specification language and competitive set, so the instrument uses terminology specifiers recognise rather than generic category wording.",
      },
      {
        title: "Specifier and buyer fieldwork",
        body: "We interview across the technical and commercial sides of the decision — formulators, process engineers, procurement and distribution — since specification and purchase authority rarely sit with the same person.",
      },
      {
        title: "Data validation",
        body: "Claimed applications, volumes and specification responsibility are checked for consistency, and technically implausible responses are reviewed rather than silently retained.",
      },
      {
        title: "Analysis by application",
        body: "Findings are analysed by application and customer type, because a product's position can be strong in one application and weak in another for reasons that an aggregate result conceals.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Chemical producers and distributors use our work for application research, customer needs assessment, competitive positioning and pricing.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our technical B2B recruitment and data processing for chemicals studies requiring specialist respondents.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying industrial markets and supply chains use our fieldwork and data preparation.",
      },
    ],
    faqs: [
      {
        question: "Can you research technical and specialist chemical audiences?",
        answer:
          "Yes. We recruit formulators, process engineers, technical buyers and procurement specialists, screening on application responsibility rather than job title, since titles vary widely between organisations for the same actual role.",
      },
      {
        question: "How do you handle highly technical subject matter?",
        answer:
          "With a briefing and desk phase before instrument design, so questions use the specification language the audience works in. Technical respondents disengage quickly from instruments that misuse their terminology.",
      },
      {
        question: "Can research support competitive positioning?",
        answer:
          "Yes. Research can establish how products are evaluated against alternatives on performance, consistency, supply reliability, technical support and total cost in use — with supply reliability frequently outranking price.",
      },
      {
        question: "Do you research across different applications?",
        answer:
          "Yes, and we analyse them separately. The same product often competes against different alternatives and on different criteria depending on the application.",
      },
    ],
  },

  "industrials-manufacturing": {
    h1: "Industrial and manufacturing market research",
    servicesHeading: "Where plant realities shape the decision.",
    executionLead:
      "Industrial research depends on reaching people whose time is tied to production. We design around plant schedules and screen on operational responsibility, because the job title on a card rarely describes who actually decides.",
    executionSteps: [
      {
        title: "Operational scoping",
        body: "We establish the plant context — process type, scale, equipment base — before designing, so questions reflect the operating reality rather than an idealised production environment.",
      },
      {
        title: "Plant and procurement fieldwork",
        body: "Interviews cover operations, maintenance, engineering and procurement, scheduled around shift patterns and production commitments.",
      },
      {
        title: "Data processing",
        body: "Equipment, capacity and process descriptions are standardised so results can be compared across plants of different scale and configuration.",
      },
      {
        title: "Analysis by plant profile",
        body: "Findings are segmented by plant type and scale, since purchase criteria and tolerance for downtime differ sharply between a continuous process operation and a batch one.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Manufacturers and industrial suppliers use our work for customer needs research, product and equipment evaluation, competitive benchmarking and pricing.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our industrial B2B fieldwork and data processing for plant-level and procurement studies.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying manufacturing, operations and industrial supply chains use our data collection and processing.",
      },
    ],
    faqs: [
      {
        question: "How do you reach plant and operations decision-makers?",
        answer:
          "By screening on operational responsibility — equipment owned, process managed, budget influence — and scheduling around shift patterns. Titles are inconsistent across manufacturers, so responsibility is the more reliable screening criterion.",
      },
      {
        question: "Can you benchmark us against competitors?",
        answer:
          "Yes. Benchmarking can cover product performance, reliability, service and support, delivery and total cost of ownership, assessed by customers who have genuine experience of the alternatives rather than general awareness of them.",
      },
      {
        question: "What drives industrial purchase decisions?",
        answer:
          "It varies by plant profile, which is why we segment rather than aggregate. Downtime risk, service response, parts availability and total cost in use frequently outweigh unit price, particularly in continuous operations.",
      },
      {
        question: "Can research support new equipment or product development?",
        answer:
          "Yes. Research can establish unmet operational needs, evaluate concepts against current practice, and identify the switching barriers that make technically superior products fail commercially.",
      },
    ],
  },

  "construction-infrastructure": {
    h1: "Construction and infrastructure market research",
    servicesHeading: "Where long projects meet shifting decisions.",
    executionLead:
      "Construction decisions involve many parties across a long timeline. We map who influences specification at each stage and field accordingly, because the decision made at design is frequently revisited on site.",
    executionSteps: [
      {
        title: "Project-stage mapping",
        body: "We establish which stage the decision sits in — design, tender, procurement or build — and who holds influence there, since specification authority moves between parties as a project progresses.",
      },
      {
        title: "Stakeholder fieldwork",
        body: "Research covers architects, contractors, specifiers, procurement and site teams, scheduled around project pressure rather than a standard fielding window.",
      },
      {
        title: "Data processing",
        body: "Project types, scales and roles are standardised so findings can be compared across residential, commercial and infrastructure work without conflating them.",
      },
      {
        title: "Specification analysis",
        body: "We analyse where specifications hold and where they are substituted on site, which is usually where the commercial opportunity or loss actually occurs.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Building product manufacturers, contractors and infrastructure organisations use our work for specifier research, product evaluation and market assessment.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our construction-sector fieldwork and data processing for specifier and contractor studies.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying the built environment, infrastructure and construction practice use our data collection and processing.",
      },
    ],
    faqs: [
      {
        question: "Who should be included in construction research?",
        answer:
          "It depends on the stage. Architects and specifiers shape early decisions, contractors and procurement shape purchase, and site teams often decide what is finally installed. A study covering only one group tends to miss where the decision is actually lost.",
      },
      {
        question: "Can you research why products get substituted on site?",
        answer:
          "Yes, and it is one of the more valuable questions in the sector. Substitution usually reflects availability, lead time, installation practicality or cost pressure rather than a considered rejection of the specified product.",
      },
      {
        question: "Do you research infrastructure as well as building projects?",
        answer:
          "Yes. Infrastructure work involves different stakeholders, approval processes and timescales from commercial or residential building, so studies are designed and analysed separately.",
      },
      {
        question: "How do you handle long project timelines?",
        answer:
          "By scoping to a defined decision stage rather than attempting to cover an entire project lifecycle in one study, which keeps the instrument answerable and the findings usable.",
      },
    ],
  },

  "professional-business-services": {
    h1: "Professional and business services market research",
    servicesHeading: "Where reputation converts into appointment.",
    executionLead:
      "Professional services are bought on trust, referral and demonstrated expertise. We research how firms are actually evaluated and shortlisted, which is rarely the process clients describe when asked directly.",
    executionSteps: [
      {
        title: "Decision scoping",
        body: "We establish how the appointment is made — referral, panel, tender or incumbent renewal — because the evaluation criteria differ substantially between those routes.",
      },
      {
        title: "Client and prospect fieldwork",
        body: "Research covers existing clients, lapsed clients and prospects, with lapsed clients often the most informative and the most frequently omitted group.",
      },
      {
        title: "Data processing",
        body: "Firm size, sector and relationship length are standardised, and open-ended feedback on service experience is coded to a consistent frame.",
      },
      {
        title: "Positioning analysis",
        body: "We analyse perceived strengths against the criteria that actually drive appointment, separating what clients admire from what makes them hire.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Professional services firms use our work for client satisfaction research, brand and positioning studies, win-loss analysis and market assessment.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our B2B fieldwork and data processing for professional services studies requiring senior respondents.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying professional services markets and organisational buying use our data collection and processing.",
      },
    ],
    faqs: [
      {
        question: "Can you research why we win or lose work?",
        answer:
          "Yes. Win-loss research examines decisions where you were shortlisted, establishing what separated the appointed firm from the rest. Independent fieldwork tends to surface reasons that are not shared directly with the firm involved.",
      },
      {
        question: "Should we research lapsed clients as well as current ones?",
        answer:
          "Generally yes. Current clients explain why a relationship works; lapsed clients explain why it stopped. Satisfaction research limited to active clients systematically samples out the most instructive feedback.",
      },
      {
        question: "How do you research senior business respondents?",
        answer:
          "With short, well-targeted instruments and flexible scheduling. Senior respondents will engage with research that is clearly relevant to them, but disengage quickly from long or generic questioning.",
      },
      {
        question: "Can research support brand and positioning decisions?",
        answer:
          "Yes. Research can establish how a firm is perceived relative to competitors on expertise, sector knowledge, responsiveness and value, and which of those perceptions actually influences appointment.",
      },
    ],
  },

  engineering: {
    h1: "Engineering market research",
    servicesHeading: "Where technical merit meets procurement.",
    executionLead:
      "Engineering buyers evaluate on evidence and are quick to dismiss research that misunderstands their work. We invest in technical framing before fielding so the instrument earns the respondent's attention.",
    executionSteps: [
      {
        title: "Technical framing",
        body: "A desk and briefing phase establishes the application, standards and evaluation criteria in play, so questions reflect how engineers actually assess a solution.",
      },
      {
        title: "Engineer and procurement fieldwork",
        body: "We interview across technical specification and commercial procurement, since the engineer who specifies and the buyer who contracts weigh different risks.",
      },
      {
        title: "Data validation",
        body: "Technical claims, project types and specification responsibility are checked for consistency before analysis, which matters disproportionately in the small samples typical of specialist engineering audiences.",
      },
      {
        title: "Analysis by application",
        body: "Results are analysed by application and project type, because a solution's competitive position commonly varies by use case in ways an aggregate figure hides.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Engineering firms and solution providers use our work for technical buyer research, adoption studies, competitive positioning and pricing.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our technical B2B recruitment and data processing for engineering studies requiring specialist respondents.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying engineering practice and technology adoption use our fieldwork and data preparation.",
      },
    ],
    faqs: [
      {
        question: "Can you research specialist engineering audiences?",
        answer:
          "Yes. We recruit design engineers, project engineers, technical specifiers and procurement specialists, screening on project and specification responsibility rather than title alone.",
      },
      {
        question: "How do you make technical research credible to engineers?",
        answer:
          "By establishing the application, standards and evaluation criteria before designing the instrument. Engineering respondents assess the questionnaire as critically as the product, and an instrument that misuses terminology loses them early.",
      },
      {
        question: "Can research explain slow adoption of a technically superior solution?",
        answer:
          "Often, yes. Adoption usually stalls on switching cost, validation effort, standards compliance or perceived project risk rather than on technical merit — reasons that only surface when asked about specifically.",
      },
      {
        question: "Do you cover both technical and commercial decision-makers?",
        answer:
          "Where the decision involves both. Technical approval and commercial authorisation are frequently separate gates, and a proposition can clear one while failing the other.",
      },
    ],
  },

  "oil-gas": {
    h1: "Oil and gas market research",
    servicesHeading: "Where long horizons meet present decisions.",
    executionLead:
      "Energy sector research involves specialist audiences, long investment horizons and significant commercial sensitivity. We design studies that respect confidentiality while still producing usable evidence.",
    executionSteps: [
      {
        title: "Sector scoping",
        body: "We establish where the question sits across upstream, midstream and downstream activity, since stakeholders, timescales and evaluation criteria differ substantially between them.",
      },
      {
        title: "Specialist stakeholder fieldwork",
        body: "Research covers operators, suppliers, contractors and technical specialists, with instruments designed to gather useful evidence without requiring commercially sensitive disclosure.",
      },
      {
        title: "Confidential data handling",
        body: "Responses are handled with restricted access and reported at a level of aggregation that prevents individual organisations from being identified from the findings.",
      },
      {
        title: "Analysis and scenario framing",
        body: "Findings are analysed against the planning horizons the sector works to, and presented so they inform investment and positioning decisions rather than only describing current sentiment.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Energy operators and suppliers use our work for stakeholder research, supplier positioning, demand assessment and market understanding.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies use our specialist B2B fieldwork and data processing for energy sector studies.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying energy markets, transition and industrial policy use our data collection and processing support.",
      },
    ],
    faqs: [
      {
        question: "Can you research commercially sensitive energy topics?",
        answer:
          "Yes, with appropriate design. Instruments are built to gather useful evidence without requiring disclosure that respondents cannot give, and findings are reported at a level of aggregation that protects individual organisations.",
      },
      {
        question: "Do you cover upstream, midstream and downstream?",
        answer:
          "Yes, and we scope to the relevant part rather than treating the sector as one market. Stakeholders, decision timescales and evaluation criteria differ considerably across the value chain.",
      },
      {
        question: "Can research support energy transition decisions?",
        answer:
          "Yes. Research can examine stakeholder expectations, customer and partner positioning, and how organisations are weighing transition options against existing commitments and infrastructure.",
      },
      {
        question: "How do you reach specialist energy respondents?",
        answer:
          "Through targeted recruitment screening on operational and commercial responsibility, with scheduling that accommodates operational commitments and site-based working.",
      },
    ],
  },

  "media-advertising": {
    h1: "Media and advertising market research",
    servicesHeading: "Where attention turns into action.",
    executionLead:
      "Media research has to separate what people say they notice from what they actually recall and act on. We design studies that measure attention and effect rather than claimed exposure.",
    executionSteps: [
      {
        title: "Measurement design",
        body: "We define what the campaign is meant to change — awareness, consideration, perception or action — and design measurement against that, since a campaign optimised for reach and one optimised for consideration need different evidence.",
      },
      {
        title: "Audience fieldwork",
        body: "Research is fielded across the platforms the audience genuinely uses, with exposure established through recognition and recall rather than self-reported viewing, which is consistently unreliable.",
      },
      {
        title: "Data processing",
        body: "Exposed and unexposed groups are matched on relevant characteristics so measured differences can be attributed to the campaign rather than to underlying differences between the groups.",
      },
      {
        title: "Creative and effectiveness analysis",
        body: "Creative is assessed on memorability, comprehension and brand linkage, and results are analysed by audience segment and platform so investment decisions have a basis.",
      },
    ],
    clientSupport: [
      {
        audience: "Corporate clients",
        detail:
          "Brand and marketing teams use our work for campaign evaluation, creative testing, audience research and brand tracking.",
      },
      {
        audience: "International research agencies",
        detail:
          "Agencies and media partners use our audience fieldwork, survey programming and data processing for campaign and brand measurement.",
      },
      {
        audience: "Academic institutions",
        detail:
          "Researchers studying media consumption, attention and communication effects use our data collection and processing.",
      },
    ],
    faqs: [
      {
        question: "How do you measure whether a campaign worked?",
        answer:
          "By comparing exposed and unexposed audiences matched on relevant characteristics, against the specific outcome the campaign was designed to shift. Without a comparison group, a measured change cannot reasonably be attributed to the campaign.",
      },
      {
        question: "Can you test creative before launch?",
        answer:
          "Yes. Pre-launch testing can assess comprehension, memorability, brand linkage and likely response. Brand linkage is the most common failure point — work that is well remembered but misattributed to a competitor.",
      },
      {
        question: "How do you measure attention rather than exposure?",
        answer:
          "Through recognition and recall measures tied to specific creative elements, rather than asking whether someone saw a campaign. Self-reported exposure is unreliable in both directions, so it is treated as a prompt rather than as data.",
      },
      {
        question: "Can you research audiences across multiple platforms?",
        answer:
          "Yes. Studies can cover audience behaviour across platforms and compare how the same creative performs in different contexts, which frequently varies more than the platform-level plan assumes.",
      },
    ],
  },
};
