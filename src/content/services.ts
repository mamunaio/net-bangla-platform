import { engineeringDivisions } from "./engineering-divisions";

export type VizType = 'waves' | 'funnel' | 'growth' | 'orbits' | 'grid';

export interface ServiceSubItem {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  deliverables: string[];
  whoItIsFor: string[];
  relatedServices: string[];
}

export interface ServiceDivisionFull {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  color: string;
  description: string;
  vizType: VizType;
  heroHighlight: string;
  workflow: {
    step: string;
    title: string;
    description: string;
  }[];
  engagementModels: {
    title: string;
    description: string;
    bestFor: string;
  }[];
  tools: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  services: ServiceSubItem[];
}

export const inboundCallServicePath = "/services/contact-center/inbound-call-service";

export const outboundCallServicePath = "/services/contact-center/outbound-call-service";

export const liveChatEmailServicePath = "/services/contact-center/live-chat-and-email-support";

export const multilingualSupportServicePath = "/services/contact-center/multilingual-support-options";

export const contactCenterSoftwarePath = "/services/contact-center/contact-center-software";

export const webResearchServicePath = "/services/lead-generation/web-research";

export const emailListBuildingServicePath = "/services/lead-generation/email-list-building";

export function getServicePagePath(divisionSlug: string, serviceSlug: string): string | undefined {
  const division = getDivisionBySlug(divisionSlug);
  return division?.services.some(({ slug }) => slug === serviceSlug)
    ? `/services/${divisionSlug}/${serviceSlug}`
    : undefined;
}

export const divisionsData: ServiceDivisionFull[] = [
  {
    id: "contact-center",
    slug: "contact-center",
    title: "Contact center",
    tagline: "Voice, chat and email teams that answer in your customer’s language, around the clock.",
    color: "#4776d4",
    heroHighlight: "omnichannel customer care",
    description:
      "Support customers across phone, live chat, and email with a contact center team built around your workflows, language needs, and operating hours.",
    vizType: "waves",
    workflow: [
      { step: "01", title: "Understand your needs", description: "Review why customers reach out, when demand peaks, and how requests move through your CRM." },
      { step: "02", title: "Prepare the team", description: "Train agents on your products, brand voice, and how to escalate requests." },
      { step: "03", title: "Run daily operations", description: "Handle enquiries on the agreed channels and shifts, with supervisors monitoring quality and customer satisfaction." },
      { step: "04", title: "Review performance", description: "Review resolution rates, handling times, and customer feedback to identify improvements." },
    ],
    engagementModels: [
      { title: "Dedicated Pods", description: "Full-time dedicated agents operating exclusively for your enterprise account.", bestFor: "High-volume brands and 24/7 customer support." },
      { title: "Shared Operations", description: "Cost-optimized shared agent pools for seasonal surges or off-hours coverage.", bestFor: "Scaling startups and weekend/night coverage." },
      { title: "Hybrid Tier-1/Tier-2", description: "Blended automation triage with human tier-2 escalations for technical accounts.", bestFor: "FinTech, SaaS, and telecom support." },
    ],
    tools: ["Zendesk", "Freshdesk", "Genesys Cloud", "Twilio Flex", "Intercom", "Salesforce Service Cloud"],
    faqs: [
      {
        question: "How do you ensure agent language fluency and cultural fit?",
        answer: "All agents undergo rigorous English proficiency assessments (C1/C2 CEFR equivalent) and accent neutralization, alongside deep training on North American and European customer service standards.",
      },
      {
        question: "What redundancy measures protect against downtime?",
        answer: "Our Aftabnagar headquarters operates on dual independent fiber backbones, diesel generators with automatic transfer switches, and redundant telecom PBX trunks.",
      },
      {
        question: "Can Net Bangla integrate with our existing CRM and phone systems?",
        answer: "Yes, our engineers connect directly with your existing cloud tools including Zendesk, Salesforce, HubSpot, Freshdesk, and standard SIP/VoIP endpoints.",
      },
    ],
    services: [
      {
        slug: "inbound-call-service",
        title: "Inbound call service",
        tagline: "24/7 voice care resolving inquiries with high First Contact Resolution.",
        overview:
          "Our inbound call teams serve as an authentic extension of your brand. We handle technical inquiries, billing queries, order fulfillment, and account support with structured quality assurance.",
        deliverables: [
          "24/7/365 multi-shift coverage with sub-30 second response times",
          "Custom IVR routing design and CRM account synchronization",
          "Daily call recording logs and automated CSAT sentiment scoring",
          "Weekly First Contact Resolution (FCR) and Average Handle Time (AHT) reports",
        ],
        whoItIsFor: ["E-commerce and retail brands", "Telecom and broadband providers", "FinTech and banking platforms", "Healthcare patient coordination"],
        relatedServices: ["outbound-call-service", "live-chat-and-email-support", "multilingual-support-options"],
      },
      {
        slug: "outbound-call-service",
        title: "Outbound call service",
        tagline: "Proactive customer outreach, appointment scheduling, and verification.",
        overview:
          "Professional outbound calling for customer satisfaction follow-ups, account renewals, document verification, and survey execution adhering strictly to compliance guidelines.",
        deliverables: [
          "TCPA-compliant and regulatory-certified outbound dialing systems",
          "Dedicated campaign managers monitoring connect rates and conversion",
          "Detailed call disposition tagging and automated CRM pipeline updates",
          "Bilingual lead verification and warm appointment scheduling",
        ],
        whoItIsFor: ["Telecom operators conducting field surveys", "B2B enterprise sales pipelines", "Insurance and financial renewals", "Market research institutions"],
        relatedServices: ["inbound-call-service", "contact-center-software"],
      },
      {
        slug: "live-chat-and-email-support",
        title: "Live chat and email support",
        tagline: "Rapid multi-channel written support with sub-minute response SLA.",
        overview:
          "Deliver instant live chat assistance and rigorous email ticket processing across Zendesk, Intercom, Freshdesk, and native apps.",
        deliverables: [
          "Sub-60 second average first response time on live web and app chat",
          "Comprehensive macro/template library built on your tone of voice",
          "Tier-1 triage with seamless tier-2 engineering escalation routes",
          "Multi-ticket resolution tracking with CSAT feedback capture",
        ],
        whoItIsFor: ["Global SaaS companies", "High-volume e-commerce retailers", "Consumer technology apps", "Online educational platforms"],
        relatedServices: ["inbound-call-service", "multilingual-support-options"],
      },
      {
        slug: "multilingual-support-options",
        title: "Multilingual support options",
        tagline: "Customer support tailored for regional and international markets.",
        overview:
          "Bridge linguistic barriers with multilingual support teams proficient in regional and global tongues, enabling frictionless cross-border customer success.",
        deliverables: [
          "Native and fluent bilingual agents across English, Bengali, and target markets",
          "Standardized international customer etiquette and localized terminology",
          "Real-time translation tool integrations for long-tail global languages",
          "Quality audits by native-speaking language specialists",
        ],
        whoItIsFor: ["Multinationals entering South Asian markets", "Cross-border e-commerce platforms", "International remittance and money transfer providers"],
        relatedServices: ["live-chat-and-email-support", "inbound-call-service"],
      },
      {
        slug: "contact-center-software",
        title: "Contact center software",
        tagline: "Modern cloud telephony, omnichannel routing, and analytics setup.",
        overview:
          "We deploy, configure, and maintain enterprise contact center infrastructure, telephony PBX, predictive dialers, and real-time supervisor monitoring consoles.",
        deliverables: [
          "Cloud PBX setup with local and toll-free DID numbers",
          "Skills-based routing, queue management, and automatic call distribution (ACD)",
          "Live supervisor whisper, barge-in, and screen recording capabilities",
          "Real-time analytics wallboards and executive reporting APIs",
        ],
        whoItIsFor: ["Enterprises modernizing on-premise PBX", "Growing support teams needing omnichannel routing", "Contact centers requiring BTRC compliant trunks"],
        relatedServices: ["inbound-call-service", "outbound-call-service"],
      },
    ],
  },
  {
    id: "lead-generation",
    slug: "lead-generation",
    title: "Lead generation",
    tagline: "Researched, verified prospects and campaigns that turn into booked conversations.",
    color: "#7fb2d9",
    heroHighlight: "data-driven pipeline growth",
    description:
      "Reach business buyers and consumers with audience research, verified contact lists, and targeted outreach. We tailor the campaign and CRM handoff to your goals.",
    vizType: "funnel",
    workflow: [
      { step: "01", title: "ICP Definition", description: "Map target company attributes, employee tiers, technographics, and buying committee titles." },
      { step: "02", title: "Multi-Source Research", description: "Gather verified contacts through manual web research, databases, and digital directories." },
      { step: "03", title: "Hygiene & Verification", description: "Validate mailboxes with SMTP handshakes and phone verification to ensure <2% bounce rates." },
      { step: "04", title: "Outreach & Booking", description: "Execute multi-touch cadences and deliver qualified meetings directly to your sales reps." },
    ],
    engagementModels: [
      { title: "Monthly Data Subscription", description: "Recurring deliveries of freshly researched, verified account and contact lists.", bestFor: "In-house SDR teams seeking continuous pipeline fuel." },
      { title: "Full-Funnel Appointment Setting", description: "End-to-end outbound email and LinkedIn cadences delivering confirmed calendar meetings.", bestFor: "B2B agencies and enterprise software companies." },
      { title: "Custom Research Projects", description: "Deep-dive TAM analysis and competitor customer mapping for specific expansion initiatives.", bestFor: "Private equity and expansion-stage scaleups." },
    ],
    tools: ["Apollo.io", "LinkedIn Sales Navigator", "ZoomInfo", "Clay", "HubSpot CRM", "Instantly.ai"],
    faqs: [
      {
        question: "How do you verify email and contact data accuracy?",
        answer: "Every contact goes through a dual-step validation process: automated MX and SMTP handshake testing, followed by manual human verification of LinkedIn profiles and corporate directories.",
      },
      {
        question: "What compliance standards do your outbound campaigns adhere to?",
        answer: "We strictly comply with CAN-SPAM, GDPR legitimate interest guidelines, and local outreach standards, including easy one-click opt-out mechanisms.",
      },
      {
        question: "Can leads be pushed automatically to our CRM?",
        answer: "Yes, we build automated webhook connections to Salesforce, HubSpot, Pipedrive, and Google Sheets so your SDRs receive contacts in real time.",
      },
    ],
    services: [
      {
        slug: "web-research",
        title: "Web research",
        tagline: "Precise account intelligence and custom market data gathering.",
        overview:
          "Our dedicated researchers scour corporate registries, industry directories, and web ecosystems to uncover hard-to-find account intel and organizational hierarchies.",
        deliverables: [
          "Target account mapping with executive stakeholder identification",
          "Competitive pricing intelligence and product line benchmarking",
          "Public tender, procurement, and regulatory filing compilation",
          "Clean tabular data delivered with direct reference URLs",
        ],
        whoItIsFor: ["B2B sales teams planning account-based marketing", "Market research firms", "Investment analysts and consultancies"],
        relatedServices: ["email-list-building", "ai-based-lead-gen"],
      },
      {
        slug: "email-list-building",
        title: "Email list building",
        tagline: "Custom-curated, zero-decay decision maker contact lists.",
        overview:
          "Build hyper-targeted prospect lists based on custom ICP criteria. No stale pre-packaged databases; every contact is curated and validated on demand.",
        deliverables: [
          "Direct corporate emails verified through live SMTP pings",
          "Verified direct dials, extension numbers, and LinkedIn URLs",
          "Accompanying technographic and firmographic data points",
          "Guaranteed bounce rate below 2% across all delivered batches",
        ],
        whoItIsFor: ["Outbound sales teams", "Recruitment and executive search firms", "Event organizers and webinars"],
        relatedServices: ["web-research", "email-marketing"],
      },
      {
        slug: "email-marketing",
        title: "Email marketing",
        tagline: "Plan, send, and measure targeted email campaigns throughout the customer journey.",
        overview:
          "We help you prepare email campaigns, organize subscriber segments, and review delivery and engagement after each send.",
        deliverables: [
          "Review of sending domain setup and email authentication",
          "Delivery, bounce, and unsubscribe reporting",
          "Personalized multi-touch copy variations with A/B subject testing",
          "Reply triage and agreed handoff to your team",
        ],
        whoItIsFor: ["B2B technology providers", "Corporate services firms", "Digital marketing agencies"],
        relatedServices: ["email-list-building", "crm-cx"],
      },
      {
        slug: "content-management",
        title: "Content management",
        tagline: "Sales collateral, landing page updates, and asset governance.",
        overview:
          "Plan, create, and maintain blog posts, multimedia, product pages, and sales assets in your content management system.",
        deliverables: [
          "Product catalog population and technical spec updates",
          "Blog and case study publishing with SEO formatting compliance",
          "Digital asset management and multi-format media organization",
          "Quality control checks for broken links and formatting glitches",
        ],
        whoItIsFor: ["Large e-commerce catalogs", "Media publications", "B2B brands maintaining active knowledge bases"],
        relatedServices: ["crm-cx", "web-research"],
      },
      {
        slug: "crm-cx",
        title: "CRM / CX",
        tagline: "Manage customer relationships across sales and support with organized records, communication workflows, and feedback.",
        overview:
          "We organize CRM data, configure lead and enquiry routing, and help teams track customer feedback alongside pipeline activity.",
        deliverables: [
          "CRM deduplication, contact enrichment, and pipeline audits",
          "Automated lead scoring, territory routing, and assignment rules",
          "Customer lifecycle nurture email setup and automated follow-ups",
          "Dashboards for sales activity, conversions, and customer feedback",
        ],
        whoItIsFor: ["Sales teams with messy databases", "Fast-growing venture-backed startups", "Enterprises merging CRM systems"],
        relatedServices: ["email-marketing", "ai-based-lead-gen"],
      },
      {
        slug: "ai-based-lead-gen",
        title: "AI-based lead gen",
        tagline: "Predictive prospect scoring and algorithmic outreach personalization.",
        overview:
          "Combine machine intelligence with human oversight. We use LLM models to analyze prospect annual reports, recent hiring signals, and news events to personalize outreach at scale.",
        deliverables: [
          "Automated buying signal detection (hiring, funding, tech stack changes)",
          "Dynamic AI-generated conversation starters verified by human reviewers",
          "Predictive ICP fit scoring across addressable market databases",
          "Automated follow-up adjustments based on engagement telemetry",
        ],
        whoItIsFor: ["Enterprise software sales teams", "High-growth tech firms", "Commercial real estate and equipment brokers"],
        relatedServices: ["web-research", "email-marketing"],
      },
    ],
  },
  {
    id: "seo",
    slug: "seo",
    title: "SEO",
    tagline: "Technical clarity and content depth that earn rankings, and answers in AI search.",
    color: "#8ea7d1",
    heroHighlight: "organic search authority",
    description:
      "Improve how people find your site through technical SEO, keyword research, on-page improvements, and better visibility in search, video, and AI answers.",
    vizType: "growth",
    workflow: [
      { step: "01", title: "Comprehensive Audit", description: "Scan crawl efficiency, indexation bloat, render bottlenecks, and schema gaps." },
      { step: "02", title: "Keyword & Entity Mapping", description: "Map high-intent search queries and semantic entity clusters to target URLs." },
      { step: "03", title: "On-Page & Technical Build", description: "Refactor page speed, internal link topology, meta structures, and rich snippets." },
      { step: "04", title: "Authority Growth", description: "Build editorial high-authority backlinks and track organic visibility on Google and LLM engines." },
    ],
    engagementModels: [
      { title: "Monthly Growth Retainer", description: "Full-service technical optimization, content production, and authority link acquisition.", bestFor: "Brands seeking long-term compound organic pipeline." },
      { title: "Technical Remediation Audit", description: "One-off deep technical investigation resolving indexing drops, migration risks, or algorithmic penalties.", bestFor: "Re-platforming projects and site migrations." },
      { title: "AI Search Readiness", description: "Optimizing brand entity clarity to win citations in ChatGPT, Perplexity, and Google AI Overviews.", bestFor: "Modern digital brands and SaaS products." },
    ],
    tools: ["Ahrefs", "SEMrush", "Screaming Frog", "Google Search Console", "SurferSEO", "Sitebulb"],
    faqs: [
      {
        question: "How long until we see measurable ranking improvements?",
        answer: "Technical fixes often show crawl and indexation improvements within 3 to 6 weeks. High-competition competitive rankings and organic traffic growth typically scale substantially over a 3 to 6 month window.",
      },
      {
        question: "Do you follow Google Webmaster & Helpful Content Guidelines?",
        answer: "Strictly white-hat. We prioritize high-utility content, rigorous technical health, clean site architecture, and editorial-grade link acquisition.",
      },
      {
        question: "What is AI search optimization (GEO/AEO)?",
        answer: "Generative Engine Optimization structures your company facts, technical documentation, and brand citations so LLM answer engines (like Perplexity and ChatGPT) cite Net Bangla clients as authoritative sources.",
      },
    ],
    services: [
      {
        slug: "seo-audits-and-reporting",
        title: "SEO audits and reporting",
        tagline: "Uncompromising diagnostic reviews revealing technical and content bottlenecks.",
        overview:
          "A forensic analysis of your website’s search performance. We uncover crawl errors, javascript rendering snags, thin content, and cannibalization with prioritized engineering action items.",
        deliverables: [
          "200+ point technical audit with prioritized high-impact developer tickets",
          "Information architecture and internal PageRank flow visualization",
          "Competitive share-of-voice and market gap analysis",
          "Custom executive Looker Studio dashboard tracking keyword trajectories",
        ],
        whoItIsFor: ["Companies experiencing organic traffic plateaus", "Pre-migration websites", "Investors evaluating digital assets"],
        relatedServices: ["on-page-seo", "keyword-research-and-analysis"],
      },
      {
        slug: "keyword-research-and-analysis",
        title: "Keyword research and analysis",
        tagline: "Uncovering commercial search intent that converts visitors into customers.",
        overview:
          "Go beyond search volume metrics. We analyze search intent, buyer stages, competitor vulnerability, and search query profitability to build a definitive content roadmap.",
        deliverables: [
          "Semantic topic clusters mapped to specific customer funnel stages",
          "Commercial intent scoring prioritizing revenue-driving terms",
          "Competitor keyword gap matrix highlighting immediate ranking opportunities",
          "Target query mapping document for existing and planned site URLs",
        ],
        whoItIsFor: ["B2B service firms", "Content marketing teams", "E-commerce category managers"],
        relatedServices: ["competitor-analysis", "on-page-seo"],
      },
      {
        slug: "competitor-analysis",
        title: "Competitor analysis",
        tagline: "Reverse-engineering top ranking strategies to capture market share.",
        overview:
          "Deconstruct what makes your competitors rank. We inspect their backlink velocity, content publishing frequency, site architectures, and organic conversion funnels.",
        deliverables: [
          "Competitor backlink profile breakdown and link opportunity targets",
          "Content velocity and high-performing URL inventory analysis",
          "Top organic landing pages and estimated revenue contribution",
          "Actionable differentiation strategy to surpass competing rankings",
        ],
        whoItIsFor: ["Challenger brands entering saturated verticals", "Enterprise incumbents protecting search moat"],
        relatedServices: ["keyword-research-and-analysis", "off-page-seo"],
      },
      {
        slug: "on-page-seo",
        title: "On-page SEO",
        tagline: "Maximizing relevance and Core Web Vitals performance per page.",
        overview:
          "Systematic optimization of headings, meta tags, schema markup, structured JSON-LD entities, and page experience to communicate maximum relevance to search crawlers.",
        deliverables: [
          "Structured JSON-LD schema (Organization, Product, Service, FAQPage)",
          "Meta title and description optimization with high-CTR copywriting",
          "Heading hierarchy (H1-H4) and internal link contextual anchor placement",
          "Core Web Vitals remediation (LCP, INP, CLS) collaboration with developers",
        ],
        whoItIsFor: ["Websites with strong domain authority but weak individual page rankings", "E-commerce catalogs"],
        relatedServices: ["seo-audits-and-reporting", "ai-voice-video-seo"],
      },
      {
        slug: "off-page-seo",
        title: "Off-page SEO",
        tagline: "Building authentic, domain-elevating authority backlinks.",
        overview:
          "Sustainable authority building through digital PR, industry citations, guest insights, and editorial relationships. No link farms, private blog networks, or risky schemes.",
        deliverables: [
          "High Domain Rating (DR 60+) contextual placements on verified media outlets",
          "Digital PR story pitches centered around proprietary industry data",
          "Brand mention reclamation and unlinked citation conversion",
          "Continuous toxic link monitoring and disavow maintenance",
        ],
        whoItIsFor: ["Brands looking to build domain trust", "High-competition commercial search verticals"],
        relatedServices: ["competitor-analysis", "ai-voice-video-seo"],
      },
      {
        slug: "ai-voice-video-seo",
        title: "AI voice & video SEO",
        tagline: "Winning visibility in conversational AI, smart assistants, and YouTube search.",
        overview:
          "The future of discovery is conversational. We optimize your content entity graph for ChatGPT, Perplexity, Google SGE/Gemini Overviews, and YouTube video search algorithms.",
        deliverables: [
          "Generative Engine Optimization (GEO) formatting for AI summary citations",
          "Conversational long-tail Q&A structuring tailored for voice assistants",
          "YouTube video title, description, transcript, and timestamp optimization",
          "Entity authority validation across authoritative digital knowledge bases",
        ],
        whoItIsFor: ["Forward-thinking technology brands", "Consumer products with active video marketing", "Thought leaders"],
        relatedServices: ["on-page-seo", "seo-audits-and-reporting"],
      },
    ],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital marketing",
    tagline: "Strategy, creative and paid media measured against revenue, not vanity metrics.",
    color: "#ffb54d",
    heroHighlight: "performance-first growth",
    description:
      "Plan and manage digital campaigns across social media, content, and paid advertising. Use audience research and performance reporting to see what is working.",
    vizType: "orbits",
    workflow: [
      { step: "01", title: "Audience & Unit Economics", description: "Calculate target CAC, LTV thresholds, and define high-converting buyer cohorts." },
      { step: "02", title: "Creative & Copy Lab", description: "Produce persuasive ad creative, video hooks, and high-converting landing pages." },
      { step: "03", title: "Omnichannel Flighting", description: "Deploy campaigns across Google Ads, LinkedIn, Meta, and programmatic DSPs." },
      { step: "04", title: "Attribution & Scale", description: "Track real ROAS with server-side conversion APIs and scale winning ad sets." },
    ],
    engagementModels: [
      { title: "Performance Paid Media", description: "Management fee + performance tier tied to verifiable pipeline revenue and ROAS.", bestFor: "Brands spending $10k+ monthly on paid acquisition." },
      { title: "Full-Stack Brand Growth", description: "Complete creative production, paid ads, content marketing, and community management.", bestFor: "Mid-market companies scaling market presence." },
      { title: "Account-Based Advertising (ABM)", description: "Hyper-targeted campaigns focused exclusively on specific enterprise accounts.", bestFor: "Enterprise B2B solutions with high contract values." },
    ],
    tools: ["Google Ads", "Meta Ads Manager", "LinkedIn Campaign Manager", "HubSpot", "Triple Whale", "GA4"],
    faqs: [
      {
        question: "How do you track true ROI amidst tracking privacy changes?",
        answer: "We configure server-side tracking (CAPI) and first-party attribution modeling so conversions are accurately matched back to real revenue in your CRM.",
      },
      {
        question: "Do you create the ad creative and copy internally?",
        answer: "Yes, our specialized creative team develops motion graphics, video ads, static carousels, and conversion-tested copywriting tailored to each network.",
      },
    ],
    services: [
      {
        slug: "digital-marketing-solution",
        title: "Digital marketing solution",
        tagline: "Unified omnichannel acquisition strategies aligned with commercial targets.",
        overview:
          "A holistic growth marketing engine combining search, social, display, and retention channels into one synchronized acquisition system.",
        deliverables: [
          "Omnichannel digital strategy roadmap and budget allocation framework",
          "Conversion funnel mapping from first touch through closed deal",
          "Competitive ad intelligence and messaging differentiation matrix",
          "Cross-channel budget rebalancing to maximize blended CAC efficiency",
        ],
        whoItIsFor: ["Companies outgrowing siloed freelancers", "Businesses launching new product divisions"],
        relatedServices: ["advertising-campaign-management", "comprehensive-analytics"],
      },
      {
        slug: "social-media-management",
        title: "Social media management",
        tagline: "Corporate presence, executive thought leadership, and brand authority.",
        overview:
          "Turn your corporate social channels into credibility assets. We handle editorial calendars, visual asset design, community engagement, and executive LinkedIn positioning.",
        deliverables: [
          "Monthly editorial calendar with industry insights and company milestones",
          "Custom visual designs, carousels, and short-form video content",
          "Active community engagement, inbox management, and comment moderation",
          "Executive profile ghostwriting establishing industry leadership",
        ],
        whoItIsFor: ["B2B enterprises building investor and client trust", "Tech scaleups recruiting top talent"],
        relatedServices: ["content-creation-marketing", "audience-research-segmentation"],
      },
      {
        slug: "audience-research-segmentation",
        title: "Audience research & segmentation",
        tagline: "Precision cohort modeling for higher engagement and lower acquisition costs.",
        overview:
          "Understand who your best customers really are. We segment your market by behavior, transaction history, technographic signals, and psychographic intent.",
        deliverables: [
          "Customer lifetime value (LTV) cohort analysis and churn triggers",
          "First-party data clustering for tailored remarketing and lookalike audiences",
          "Detailed buyer persona dossiers with core friction points and buying triggers",
          "Segment-specific messaging playbooks for marketing and sales alignment",
        ],
        whoItIsFor: ["E-commerce stores with multiple customer demographics", "B2B SaaS with multi-tier pricing"],
        relatedServices: ["digital-marketing-solution", "comprehensive-analytics"],
      },
      {
        slug: "content-creation-marketing",
        title: "Content creation & marketing",
        tagline: "High-conviction whitepapers, case studies, and editorial assets.",
        overview:
          "Content that commands attention from decision makers. We write technical whitepapers, in-depth industry reports, product explainers, and customer case studies.",
        deliverables: [
          "Industry benchmark whitepapers and ungated authority assets",
          "Customer success case study interviews and written narratives",
          "Technical blog essays demonstrating deep subject matter mastery",
          "Infographics and downloadable executive summary briefs",
        ],
        whoItIsFor: ["Complex B2B tech and industrial enterprises", "Financial services and consultancies"],
        relatedServices: ["social-media-management", "advertising-campaign-management"],
      },
      {
        slug: "advertising-campaign-management",
        title: "Advertising & campaign management",
        tagline: "Laser-focused paid acquisition across Search, Social, and Display.",
        overview:
          "Hands-on day-to-day campaign optimization across Google Ads, Meta, LinkedIn, and YouTube. Continuous creative testing, negative keyword pruning, and bid management.",
        deliverables: [
          "Full campaign setup, keyword structuring, and audience exclusions",
          "Continuous A/B testing of ad hooks, value propositions, and CTA buttons",
          "Bid strategy adjustments optimized for Target ROAS or Target CPA",
          "Weekly performance debriefs with transparent spend breakdowns",
        ],
        whoItIsFor: ["Companies scaling ad spend past $15,000/month", "B2B brands needing high-value leads"],
        relatedServices: ["digital-marketing-solution", "comprehensive-analytics"],
      },
      {
        slug: "digital-messaging-sms",
        title: "Digital Messaging SMS",
        tagline: "Send timely text messages for customer updates, reminders, and opted-in campaigns.",
        overview: "Plan how SMS fits into your customer workflows, from order and billing notifications to appointment reminders and promotional updates.",
        deliverables: [
          "Message templates and a send schedule",
          "Recipient lists with consent and opt-out handling",
          "Delivery status and campaign reporting",
        ],
        whoItIsFor: ["Customer service teams", "Marketing teams with opted-in audiences", "Businesses sending billing or appointment reminders"],
        relatedServices: ["audience-research-segmentation", "comprehensive-analytics"],
      },
      {
        slug: "comprehensive-analytics",
        title: "Comprehensive analytics",
        tagline: "Full-funnel attribution dashboards that replace guesswork with certainty.",
        overview:
          "Eliminate reporting black boxes. We configure GA4, server-side tracking, and executive BI dashboards that connect marketing clicks directly to closed revenue.",
        deliverables: [
          "Google Tag Manager and server-side Conversion API (CAPI) implementation",
          "Executive Looker Studio / Power BI dashboards with real-time updates",
          "Multi-touch attribution modeling (first touch, linear, data-driven)",
          "Monthly insights review identifying high-leverage growth opportunities",
        ],
        whoItIsFor: ["CMOs and CFOs demanding transparent marketing ROI", "Multi-channel e-commerce brands"],
        relatedServices: ["advertising-campaign-management", "audience-research-segmentation"],
      },
    ],
  },
  {
    id: "data-back-office",
    slug: "data-back-office",
    title: "Data & back office",
    tagline: "Clean data, dashboards and back-office hands so decisions stop waiting on spreadsheets.",
    color: "#d99a5b",
    heroHighlight: "operational excellence",
    description:
      "Keep back-office work moving with data entry and processing, reporting and dashboards, and finance and accounting support.",
    vizType: "grid",
    workflow: [
      { step: "01", title: "Workflow Standardization", description: "Map operational steps, exception cases, security boundaries, and SLA thresholds." },
      { step: "02", title: "Security & Access", description: "Configure role-based VPN access, NDA covenants, and compliance isolation." },
      { step: "03", title: "Dual-Pass Execution", description: "Execute high-volume tasks with dual-pass verification ensuring 99.8%+ accuracy." },
      { step: "04", title: "Executive Dashboards", description: "Automate daily reconciliation summaries and live status tracking for leadership." },
    ],
    engagementModels: [
      { title: "Managed Operations Team", description: "Dedicated back-office staff managed by our bilingual project leads with strict daily quotas.", bestFor: "High-volume operational scaling." },
      { title: "Transaction-Based Pricing", description: "Cost per document, per record, or per transaction with flexible seasonal volume scaling.", bestFor: "Seasonal tax, auditing, or document digitization." },
      { title: "Embedded Finance Support", description: "Certified bookkeepers and accountants operating directly inside your ERP system.", bestFor: "Mid-market companies streamlining accounting overhead." },
    ],
    tools: ["Power BI", "Tableau", "QuickBooks", "Xero", "NetSuite", "Excel Advanced VBA", "Alteryx"],
    faqs: [
      {
        question: "How do you guarantee data confidentiality and security?",
        answer: "All staff work on isolated VLANs with strict clean-desk policies, disabled USB ports, biometric access at our Aftabnagar facility, and signed NDAs enforceable under international law.",
      },
      {
        question: "What is your data entry accuracy guarantee?",
        answer: "We employ double-entry verification and automated algorithmic parity checking to maintain an audited accuracy rate exceeding 99.85%.",
      },
      {
        question: "What accounting standards do your Finance & Accounting staff adhere to?",
        answer: "Our accountants are trained in GAAP and IFRS standards, with hands-on proficiency in NetSuite, QuickBooks, Xero, and enterprise ERP platforms.",
      },
    ],
    services: [
      {
        slug: "data-visualization-consulting",
        title: "Data visualization consulting",
        tagline: "Transforming complex datasets into clear, actionable executive dashboards.",
        overview:
          "Convert unwieldy database tables into dynamic, interactive BI dashboards in Power BI, Tableau, or Looker that give leadership immediate operational clarity.",
        deliverables: [
          "Custom executive dashboards with real-time KPI alerts",
          "Data model architecture and clean semantic layer development",
          "User experience design tailored for non-technical leadership and board members",
          "Automated daily/weekly email snapshot reports sent to executive teams",
        ],
        whoItIsFor: ["Executive teams overwhelmed by disconnected reports", "Logistics and supply chain networks"],
        relatedServices: ["analytics-services-bi", "data-analysis-visualization"],
      },
      {
        slug: "data-processing",
        title: "Data processing",
        tagline: "High-volume ETL pipelines, data standardization, and enrichment.",
        overview:
          "Clean, parse, normalize, and reconcile massive volumes of unstructured or semi-structured records. We ensure data readiness for core business systems.",
        deliverables: [
          "Automated ETL pipeline setup converting raw feeds into structured formats",
          "Deduplication, syntax standardization, and missing field enrichment",
          "OCR document conversion, text extraction, and digital validation",
          "Automated anomaly and outlier flagging prior to database ingestion",
        ],
        whoItIsFor: ["Telecom networks processing call records", "Financial institutions handling high-frequency statements"],
        relatedServices: ["data-entry", "analytics-services-bi"],
      },
      {
        slug: "analytics-services-bi",
        title: "Analytics services & BI",
        tagline: "Deep exploratory data analysis and predictive operational modeling.",
        overview:
          "Uncover hidden patterns in customer churn, operational cost drivers, and product margins. We turn historical business records into predictive intelligence.",
        deliverables: [
          "Cohort retention and revenue churn predictive modeling",
          "Customer lifetime value (CLV) and product margin regression analysis",
          "Inventory forecasting models preventing stockouts and excess warehousing",
          "Comprehensive monthly analytical summary briefs with recommended actions",
        ],
        whoItIsFor: ["Fast-scaling e-commerce businesses", "B2B SaaS companies", "Corporate finance teams"],
        relatedServices: ["data-visualization-consulting", "data-analysis-visualization"],
      },
      {
        slug: "data-entry",
        title: "Data entry",
        tagline: "Fast, double-verified manual and digitized record processing.",
        overview:
          "Process invoices, applications, claims, and catalog records using manual entry or document conversion, with validation tailored to the workflow.",
        deliverables: [
          "Review checks for completeness, formatting, and accuracy",
          "Batch sizes and delivery schedules agreed during scoping",
          "Direct entry into your proprietary ERP, CRM, or cloud database",
          "Document handling and access requirements agreed during scoping",
        ],
        whoItIsFor: ["Healthcare networks with patient records", "Legal and insurance claims processing", "Real estate directories"],
        relatedServices: ["data-processing", "finance-accounting"],
      },
      {
        slug: "data-analysis-visualization",
        title: "Data analysis & visualization",
        tagline: "Actionable statistical reporting that drives informed strategic bets.",
        overview:
          "Bridge the gap between raw numbers and business decisions. Our analysts produce clear periodic performance reports that illuminate what is working and what needs adjustment.",
        deliverables: [
          "Weekly operational health scorecards across department KPIs",
          "Scenario planning and financial sensitivity modeling",
          "Customer feedback sentiment clustering and visual heatmaps",
          "Executive presentation slide deck generation backed by verified data",
        ],
        whoItIsFor: ["Operations leaders", "Private equity portfolio managers", "Marketing directors"],
        relatedServices: ["data-visualization-consulting", "analytics-services-bi"],
      },
      {
        slug: "finance-accounting",
        title: "Finance & accounting (F&A)",
        tagline: "Dependable general ledger, accounts payable/receivable, and payroll.",
        overview:
          "Get support for bookkeeping, closing, invoice reconciliation, payroll inputs, and financial reporting under the procedures agreed with your finance team.",
        deliverables: [
          "Daily bookkeeping, journal entries, and bank account reconciliations",
          "Accounts Payable (AP) matching, three-way invoice verification, and payment prep",
          "Accounts Receivable (AR) invoicing, collections follow-ups, and aging reports",
          "Monthly financial statement preparation (Balance Sheet, P&L, Cash Flow)",
        ],
        whoItIsFor: ["Growing businesses seeking to reduce accounting overhead", "International subsidiaries needing local bookkeeping", "E-commerce retailers"],
        relatedServices: ["data-entry", "data-analysis-visualization"],
      },
    ],
  },
  ...engineeringDivisions,
];

// Helper to look up any division
export function getDivisionBySlug(slug: string): ServiceDivisionFull | undefined {
  return divisionsData.find((d) => d.slug === slug);
}

// Helper to look up any service across all divisions
export function getServiceBySlug(
  divisionSlug: string,
  serviceSlug: string
): { division: ServiceDivisionFull; service: ServiceSubItem } | undefined {
  const division = getDivisionBySlug(divisionSlug);
  if (!division) return undefined;
  const service = division.services.find((s) => s.slug === serviceSlug);
  if (!service) return undefined;
  return { division, service };
}


export interface BentoCardItem {
  id: string;
  href: string;
  title: string;
  description: string;
  tags: string[];
  vizType: VizType;
  color: string;
  span: 's4' | 's2';
  isFeaturedGradient?: boolean;
}

export const megaMenuData = {
  announcement: {
    badge: "New",
    text: "AI Automation – agents that take over repetitive support and outreach, trained on your playbook.",
    learnMoreHref: "/ai-automation",
    consultationHref: "/sales-enquiry",
  },
  divisions: divisionsData.map((d) => ({
    id: d.id,
    title: d.title,
    color: d.color,
    description: d.description,
    services: d.services.map(({ slug, title }) => ({ slug, title })),
    vizType: d.vizType,
  })),
};

export const bentoCapabilities: BentoCardItem[] = [
  {
    id: "contact-center-cx",
    href: "/services/contact-center",
    title: "Contact Center & CX",
    description: "Omnichannel customer care, inbound and outbound support.",
    tags: ["Voice", "Chat", "CRM"],
    vizType: "waves",
    color: "#4776d4",
    span: "s4",
  },
  {
    id: "finance-accounting",
    href: "/services/data-back-office/finance-accounting",
    title: "Finance & Accounting",
    description: "Accurate back-office support for everyday financial operations.",
    tags: ["Accounts", "Payroll", "Reconciliation"],
    vizType: "grid",
    color: "#d99a5b",
    span: "s2",
  },
  {
    id: "ai-data-intelligence",
    href: "/ai-automation",
    title: "AI & Data Intelligence",
    description: "Analytics, automation and connected workflows.",
    tags: ["BI", "Automation", "Data"],
    vizType: "orbits",
    color: "#ffffff",
    span: "s2",
    isFeaturedGradient: true,
  },
  {
    id: "software-cloud",
    href: "/ai-automation#automation-solutions",
    title: "Software & Cloud",
    description: "Digital platforms and infrastructure built around your operations.",
    tags: ["Applications", "Cloud", "Integrations"],
    vizType: "growth",
    color: "#7fb2d9",
    span: "s4",
  },
];
