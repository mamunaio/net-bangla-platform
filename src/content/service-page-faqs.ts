import type { FaqItem } from "@/components/ui/FaqAccordion";
import { engineeringFaqs } from "./engineering-divisions";

/**
 * FAQs written for each service page, so no two pages repeat the same set.
 * Answers stay within what each page already describes: no new metrics,
 * turnaround times or guarantees.
 */

/** The Services overview page. */
export const servicesHubFaq: FaqItem[] = [
  {
    question: "How are your services organized?",
    answer: "Our services are grouped into eight divisions: contact center, lead generation, SEO, digital marketing, data and back-office support, IT enabled services, solar power solutions, and safety and security. AI and automation has its own page. Each division page lists the individual services it includes.",
  },
  {
    question: "Can we combine services from different divisions?",
    answer: "Yes. Many projects combine work such as customer support, lead research, and reporting. We agree one scope that covers each service and how the work connects.",
  },
  {
    question: "Which service is the right starting point for us?",
    answer: "Start with the outcome you want, such as handling more customer enquiries or improving your reporting. Tell us your goals and we will suggest the services that fit and the order to start them in.",
  },
  {
    question: "Can we start with a small pilot?",
    answer: "Yes. A pilot can cover one service, channel, or team so you can review the results before deciding on a wider rollout.",
  },
  {
    question: "What should we share to get a proposal?",
    answer: "Share your goals, the work you need help with, the systems you use today, and your target timeline. We use this to prepare a proposal and discuss the scope with you.",
  },
];

/** Individual service pages, keyed by service slug. */
export const servicePageFaqs: Record<string, FaqItem[]> = {
  ...engineeringFaqs,

  // Contact center
  "contact-center-software": [
    {
      question: "Can you work with the contact center tools we already use?",
      answer: "Yes. We start by reviewing your current platform, phone setup, and CRM, then plan the configuration around the tools you already use and the workflows you want to improve.",
    },
    {
      question: "Which channels can the setup cover?",
      answer: "We can plan voice, live chat, and email workflows so requests can move between channels with their context intact.",
    },
    {
      question: "How do you handle call recordings and access to data?",
      answer: "We define user roles, recording and retention settings, and reporting access based on your platform and project requirements before launch.",
    },
    {
      question: "What happens after the system goes live?",
      answer: "We test call flows and integrations with your team before launch, then agree on support and maintenance coverage and how often to review results.",
    },
  ],
  "multilingual-support-options": [
    {
      question: "Which languages can you support?",
      answer: "We confirm the languages and regional variants you need for each channel during planning, based on the markets you serve.",
    },
    {
      question: "How are customers routed to the right language?",
      answer: "We define how to identify a customer’s language preference and route the request, with a fallback for when the right agent is unavailable.",
    },
    {
      question: "Can you translate our help content and templates?",
      answer: "Yes. We can translate help articles, response templates, and other customer materials using consistent product terminology.",
    },
    {
      question: "How do you check the quality of multilingual support?",
      answer: "We review sample conversations for clarity, terminology, and tone, and use the findings to update templates and coach agents.",
    },
  ],

  // Lead generation
  "web-research": [
    {
      question: "What sources do you use for web research?",
      answer: "We work from public web sources. Each finding includes its source URL so your team can trace it back and check it.",
    },
    {
      question: "What kinds of research can you carry out?",
      answer: "We support market research, competitor analysis, academic research support, and data mining from public sources, based on the brief you share.",
    },
    {
      question: "How is the research delivered?",
      answer: "We standardize the agreed fields, remove duplicate entries, and deliver the findings in the format you request. Missing or conflicting information is flagged for review.",
    },
    {
      question: "Can you research specific accounts or procurement opportunities?",
      answer: "Yes. We can map target accounts, stakeholders, and public procurement opportunities against your brief.",
    },
  ],
  "email-list-building": [
    {
      question: "Do you build lists from opt-in subscribers?",
      answer: "Yes. We help you collect opt-in subscribers through signup forms on your website and landing pages, and preserve the opt-in records.",
    },
    {
      question: "Can you clean our existing email list?",
      answer: "Yes. We check email formats, remove duplicates, and flag incomplete or outdated records so your team can review them before sending.",
    },
    {
      question: "How are subscribers segmented?",
      answer: "We group subscribers by relevant interests, preferences, or activity so each segment receives appropriate content.",
    },
    {
      question: "In what format will we receive the list?",
      answer: "We deliver a structured list with segment labels, ready to import into your email platform. Entries with missing permission details are flagged.",
    },
  ],
  "email-marketing": [
    {
      question: "What does your email marketing support include?",
      answer: "We help plan and schedule campaigns, organize subscriber segments, and review delivery and engagement after each send.",
    },
    {
      question: "Can you help with email deliverability?",
      answer: "Yes. We review your sending domain setup and email authentication, and report on delivery, bounces, and unsubscribes.",
    },
    {
      question: "Do you test subject lines and messages?",
      answer: "Yes. We can prepare personalized copy variations and run A/B tests on subject lines to guide future campaigns.",
    },
    {
      question: "How are replies and unsubscribes handled?",
      answer: "We triage replies and hand them off to your team as agreed, and use suppression lists to handle unsubscribes consistently across campaigns.",
    },
  ],
  "content-management": [
    {
      question: "Which content can you manage for us?",
      answer: "We can publish and maintain product pages, case studies, articles, blog posts, multimedia, and sales assets in your content management system.",
    },
    {
      question: "Can you keep our product catalog up to date?",
      answer: "Yes. We can populate product catalogs and update technical specifications, imagery, and sales materials across your site.",
    },
    {
      question: "How do you check content before it goes live?",
      answer: "We check formatting, links, metadata, and accessibility before changes are published.",
    },
    {
      question: "Do you follow our brand guidelines?",
      answer: "Yes. Content is developed around your brand guidelines and publishing schedule.",
    },
  ],
  "crm-cx": [
    {
      question: "Can you clean up our existing CRM data?",
      answer: "Yes. We can deduplicate records, enrich contact details, and audit your pipeline so teams work from consistent information.",
    },
    {
      question: "Can you set up lead routing and follow-ups?",
      answer: "Yes. We can configure lead scoring, routing and assignment rules, and automated follow-ups for each stage of the customer lifecycle.",
    },
    {
      question: "How do you track customer feedback?",
      answer: "We help collect customer feedback and track it alongside pipeline activity, so gaps in the customer experience are easier to spot.",
    },
    {
      question: "What reporting will we have?",
      answer: "We can set up dashboards for sales activity, conversions, and customer feedback.",
    },
  ],
  "ai-based-lead-gen": [
    {
      question: "How is AI used in lead generation?",
      answer: "We use AI to analyze signals such as hiring activity, company news, and reports, and to help score and personalize outreach. People review the results before they are used.",
    },
    {
      question: "Do people review AI-generated outreach?",
      answer: "Yes. Conversation starters and recommendations are verified by human reviewers, and your team reviews the lead scoring recommendations.",
    },
    {
      question: "How are prospects prioritized?",
      answer: "We use agreed signals and your ideal customer profile to rank prospects, so your team can focus on the best-fit accounts first.",
    },
    {
      question: "What happens when a prospect responds?",
      answer: "Follow-up sequences are prepared in advance, and qualified responses are routed to the appropriate sales team.",
    },
  ],

  // SEO
  "seo-audits-and-reporting": [
    {
      question: "What does an SEO audit cover?",
      answer: "The audit covers technical, on-page, and off-page factors, including crawlability, indexing, redirects, performance, content, and the site’s backlink profile.",
    },
    {
      question: "How are the audit findings prioritized?",
      answer: "Issues are documented in priority order, with action items your developers and content team can work through.",
    },
    {
      question: "Will we see how our site compares with competitors?",
      answer: "Yes. The audit includes a review of competitive search visibility and market gaps.",
    },
    {
      question: "How do you report progress after the audit?",
      answer: "We can set up a dashboard to track keyword trends and search performance over time.",
    },
  ],
  "keyword-research-and-analysis": [
    {
      question: "How is your keyword research different from a list of search volumes?",
      answer: "We look at search intent and buyer stage alongside volume, so the keywords you target match what potential customers are looking for.",
    },
    {
      question: "Will we know which pages should target which keywords?",
      answer: "Yes. We provide a query mapping document that links target keywords to existing and planned pages on your site.",
    },
    {
      question: "Do you look at competitors’ keywords?",
      answer: "Yes. A keyword gap analysis highlights terms competitors rank for that your site could target.",
    },
    {
      question: "How does the research feed into our content plan?",
      answer: "Keywords are grouped into topic clusters mapped to stages of your customer journey, which you can use as a content roadmap.",
    },
  ],
  "competitor-analysis": [
    {
      question: "What do you look at in a competitor analysis?",
      answer: "We review competitors’ backlink profiles, content publishing, site structure, and top organic landing pages.",
    },
    {
      question: "Which competitors should we include?",
      answer: "We agree the list with you during scoping, usually the competitors you meet in sales and those ranking for your key searches.",
    },
    {
      question: "Will the analysis include next steps?",
      answer: "Yes. Findings are turned into a differentiation strategy with link and content opportunities your team can act on.",
    },
    {
      question: "Do you use only public information?",
      answer: "Yes. The analysis is based on publicly available search data and the competitors’ public websites.",
    },
  ],
  "on-page-seo": [
    {
      question: "What does on-page SEO include?",
      answer: "We work on page titles, meta descriptions, heading structure, internal links, and structured data so each page clearly matches the searches it targets.",
    },
    {
      question: "Do you add structured data to our pages?",
      answer: "Yes. We can add JSON-LD schema such as Organization, Product, Service, and FAQPage where it fits your content.",
    },
    {
      question: "Can you help with page speed and Core Web Vitals?",
      answer: "Yes. We identify page experience issues and work with your developers on fixes for loading, responsiveness, and layout stability.",
    },
    {
      question: "Will you change our content?",
      answer: "We recommend and agree changes with you. Updates to titles, headings, and copy are made only within the scope you approve.",
    },
  ],
  "off-page-seo": [
    {
      question: "How do you build backlinks?",
      answer: "We focus on digital PR, industry citations, guest contributions, and editorial relationships. We do not use link farms, private blog networks, or other risky schemes.",
    },
    {
      question: "What is brand mention reclamation?",
      answer: "We find places where your brand is mentioned without a link and ask the publisher to add one.",
    },
    {
      question: "Do you monitor harmful backlinks?",
      answer: "Yes. We monitor for toxic links and maintain a disavow file where it is needed.",
    },
    {
      question: "Where do you start?",
      answer: "We start with a review of your current backlink profile and citations, then plan outreach around your industry and audience.",
    },
  ],
  "ai-voice-video-seo": [
    {
      question: "What is AI search optimization?",
      answer: "It means structuring your content so AI assistants and AI search summaries, such as ChatGPT, Perplexity, and Google’s AI Overviews, can understand and cite it.",
    },
    {
      question: "Can you optimize our content for voice assistants?",
      answer: "Yes. We structure conversational questions and answers that match how people ask voice assistants for information.",
    },
    {
      question: "Do you work on YouTube videos?",
      answer: "Yes. We optimize video titles, descriptions, transcripts, and timestamps for YouTube search.",
    },
    {
      question: "How does this fit with our existing SEO?",
      answer: "It builds on your existing SEO. We use the same content and site information and make them clearer to AI-driven search.",
    },
  ],

  // Digital marketing
  "digital-messaging-sms": [
    {
      question: "What kinds of SMS can you help us send?",
      answer: "We can plan service notifications such as reminders and confirmations, billing updates, and campaigns for opted-in audiences.",
    },
    {
      question: "How do you handle consent and opt-outs?",
      answer: "Campaigns go only to opted-in audiences, with clear sending preferences and an opt-out process agreed before launch.",
    },
    {
      question: "Can we test SMS before a full rollout?",
      answer: "Yes. We test the workflow with a small group first, then expand it once the templates and timing work as expected.",
    },
    {
      question: "How will we know if messages were delivered?",
      answer: "We track delivery status so your team can follow up on failed or undelivered messages, and review results to improve templates and targeting.",
    },
  ],
  "digital-marketing-solution": [
    {
      question: "What does a digital marketing solution include?",
      answer: "It brings search, social, display, and retention channels together under one plan, with a roadmap and a framework for allocating budget.",
    },
    {
      question: "How do you decide which channels to use?",
      answer: "We map your conversion funnel and review competitor activity, then recommend the channels that fit your audience and goals.",
    },
    {
      question: "Can you work with our existing campaigns?",
      answer: "Yes. We review what is running today and build on it, rebalancing budget across channels as results come in.",
    },
    {
      question: "How will we see results?",
      answer: "We track performance from first contact to closed deal, so you can see which channels contribute to results.",
    },
  ],
  "social-media-management": [
    {
      question: "Which social channels can you manage?",
      answer: "We manage your corporate social channels, including LinkedIn positioning for your executives, based on where your audience is active.",
    },
    {
      question: "Do you create the content as well?",
      answer: "Yes. We prepare a monthly editorial calendar and create visual designs, carousels, and short-form video content.",
    },
    {
      question: "Do you reply to comments and messages?",
      answer: "Yes. Community engagement, inbox management, and comment moderation can be part of the service.",
    },
    {
      question: "Can you write posts for our executives?",
      answer: "Yes. We can ghostwrite LinkedIn content for executives to build their industry profile, with their review before posting.",
    },
  ],
  "audience-research-segmentation": [
    {
      question: "How do you segment our audience?",
      answer: "We group customers by behavior, purchase history, technology signals, and stated interests to find the segments that matter most.",
    },
    {
      question: "What data do you need from us?",
      answer: "We use first-party data you share, such as customer and transaction records, under the access and handling rules we agree with you.",
    },
    {
      question: "What will we receive?",
      answer: "You receive buyer personas, segment analysis, and messaging playbooks your marketing and sales teams can use.",
    },
    {
      question: "Can the segments be used for remarketing?",
      answer: "Yes. Segments can be prepared for tailored remarketing and lookalike audiences on your advertising platforms.",
    },
  ],
  "content-creation-marketing": [
    {
      question: "What types of content do you create?",
      answer: "We write whitepapers, industry reports, product explainers, customer case studies, technical blog articles, infographics, and summary briefs.",
    },
    {
      question: "How do you write customer case studies?",
      answer: "We interview your customer with your approval and turn the conversation into a written case study for your review.",
    },
    {
      question: "Who approves the content?",
      answer: "Your team reviews and approves each piece before it is published.",
    },
    {
      question: "Can you plan content around our sales goals?",
      answer: "Yes. We plan topics around your audience, products, and sales priorities.",
    },
  ],
  "advertising-campaign-management": [
    {
      question: "Which advertising platforms do you manage?",
      answer: "We manage campaigns on Google Ads, Meta, LinkedIn, and YouTube.",
    },
    {
      question: "What does campaign management include?",
      answer: "It includes campaign setup, keyword and audience structure, ongoing ad testing, negative keyword management, and bid adjustments.",
    },
    {
      question: "How often will we get updates?",
      answer: "We share weekly performance debriefs with a clear breakdown of spend.",
    },
    {
      question: "Who controls the advertising budget?",
      answer: "You approve the budget. We manage spend within it and recommend changes based on performance.",
    },
  ],
  "comprehensive-analytics": [
    {
      question: "What does the analytics setup include?",
      answer: "We configure GA4, Google Tag Manager, and server-side conversion tracking, and build dashboards that connect marketing activity to results.",
    },
    {
      question: "Which dashboard tools do you use?",
      answer: "We build dashboards in Looker Studio or Power BI, depending on what your team uses.",
    },
    {
      question: "Can you show which channels contribute to sales?",
      answer: "Yes. We set up attribution models such as first touch, linear, and data-driven so you can compare how channels contribute.",
    },
    {
      question: "Do you help us read the data?",
      answer: "Yes. A monthly insights review highlights trends and opportunities for your team to act on.",
    },
  ],

  // Data and back office
  "data-visualization-consulting": [
    {
      question: "Which BI tools do you work with?",
      answer: "We build dashboards in Power BI, Tableau, or Looker, depending on the tools your organization uses.",
    },
    {
      question: "Who are the dashboards designed for?",
      answer: "Dashboards are designed for the people who use them, including non-technical leaders and board members.",
    },
    {
      question: "Do you prepare our data before building dashboards?",
      answer: "Yes. We design the data model and a clean semantic layer so the figures in each dashboard are consistent.",
    },
    {
      question: "Can reports be sent automatically?",
      answer: "Yes. We can set up scheduled daily or weekly email snapshots for your leadership team.",
    },
  ],
  "data-processing": [
    {
      question: "What kinds of data can you process?",
      answer: "We clean, parse, normalize, and reconcile structured and unstructured records, including scanned documents converted with OCR.",
    },
    {
      question: "How do you check data quality?",
      answer: "We deduplicate records, standardize formats, fill missing fields where possible, and flag anomalies before the data is loaded into your systems.",
    },
    {
      question: "Can you set up automated data pipelines?",
      answer: "Yes. We can set up ETL pipelines that convert raw feeds into structured formats for your business systems.",
    },
    {
      question: "How is our data kept secure?",
      answer: "Data handling, secure transfer, and access requirements are agreed during scoping before any work begins.",
    },
  ],
  "analytics-services-bi": [
    {
      question: "What questions can analytics help us answer?",
      answer: "Analytics can show patterns in customer churn, operating costs, product margins, and inventory needs, based on your historical records.",
    },
    {
      question: "Do you build forecasting models?",
      answer: "Yes. We can build models for customer retention, lifetime value, and inventory forecasting.",
    },
    {
      question: "How are results shared?",
      answer: "We prepare monthly summary briefs with findings and recommended actions for your team.",
    },
    {
      question: "What data do you need to get started?",
      answer: "We start with the business records you already hold, such as sales, customer, and cost data, and agree access and handling during scoping.",
    },
  ],
  "data-entry": [
    {
      question: "What types of records do you handle?",
      answer: "We process invoices, applications, claims, and catalog records, using manual entry or document conversion.",
    },
    {
      question: "How do you check accuracy?",
      answer: "Records go through review checks for completeness, formatting, and accuracy, tailored to your workflow.",
    },
    {
      question: "Can you enter data directly into our systems?",
      answer: "Yes. We can work directly in your ERP, CRM, or cloud database, with access agreed during scoping.",
    },
    {
      question: "How are batch sizes and delivery times set?",
      answer: "Batch sizes and delivery schedules are agreed with you during scoping, along with document handling requirements.",
    },
  ],
  "data-analysis-visualization": [
    {
      question: "What reports do you provide?",
      answer: "We prepare periodic performance reports, such as weekly operational scorecards across your department KPIs.",
    },
    {
      question: "Can you help with planning scenarios?",
      answer: "Yes. We can build scenario and sensitivity models to support financial planning.",
    },
    {
      question: "Do you analyze customer feedback?",
      answer: "Yes. We group customer feedback by theme and sentiment and present the results visually.",
    },
    {
      question: "Can you prepare presentations for leadership?",
      answer: "Yes. We can prepare presentation slides based on the verified data in your reports.",
    },
  ],
  "finance-accounting": [
    {
      question: "Which finance and accounting tasks can you support?",
      answer: "We support bookkeeping, bank reconciliations, accounts payable and receivable, payroll inputs, and monthly financial statements.",
    },
    {
      question: "Do you follow our accounting procedures?",
      answer: "Yes. The work follows the procedures agreed with your finance team.",
    },
    {
      question: "Which accounting software do you work with?",
      answer: "We work in the accounting system you already use. Tell us your platform during scoping so we can confirm access and workflows.",
    },
    {
      question: "Can you follow up on customer payments?",
      answer: "Yes. Accounts receivable support can include invoicing, collection follow-ups, and aging reports.",
    },
  ],
};
