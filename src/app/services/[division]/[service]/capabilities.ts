import { engineeringCapabilities } from "@/content/engineering-divisions";

type Capability = readonly [title: string, description: string];

export const serviceCapabilities: Record<string, readonly Capability[]> = {
  ...engineeringCapabilities,
  "email-marketing": [
    ["Campaign management", "Plan newsletter and nurture campaigns, write messages, and schedule them around your audience and goals."],
    ["Segmentation and automation", "Group subscribers by relevant activity or preferences and set up sequences for each stage of the customer journey."],
    ["Reporting and deliverability", "Review delivery, engagement, and unsubscribe trends to guide the next campaign and improve sending practices."],
    ["Consent and sending preferences","Use signup preferences and suppression lists to handle unsubscribes consistently across campaigns."],
  ],
  "content-management": [
    ["Content publishing", "Prepare and publish product pages, case studies, and articles in your content management system."],
    ["Catalog and asset updates", "Keep product details, imagery, and sales materials up to date across your site."],
    ["Editorial quality checks", "Check formatting, links, metadata, and accessibility before changes go live."],
    ["Content creation","Develop blog posts and multimedia content around your brand guidelines and publishing schedule."],
  ],
  "crm-cx": [
    ["CRM data management", "Organize customer records and lifecycle fields so marketing, sales, and support teams can work from consistent information."],
    ["Communication and automation", "Connect enquiry channels and define routing, follow-up, and handoff rules."],
    ["Feedback and reporting", "Collect customer feedback and track activity to identify gaps in the customer experience."],
  ],
  "ai-based-lead-gen": [
    ["Lead segmentation and profiling", "Group accounts and prospects using criteria such as company characteristics, role, or expressed interest."],
    ["Predictive lead scoring", "Use agreed signals to rank prospects and have your team review the recommendations."],
    ["Outreach workflows", "Prepare follow-up sequences and route qualified responses to the appropriate sales team."],
  ],
  "seo-audits-and-reporting": [
    ["On-page analysis", "Review page titles, headings, internal links, and how well content answers the intended search queries."],
    ["Off-page evaluation", "Review the site's backlink profile, citations, and competitive search visibility."],
    ["Technical SEO assessment", "Check crawlability, indexing, redirects, and performance, then document issues in priority order."],
  ],
  "keyword-research-and-analysis": [
    ["Search intent", "Group search terms by the questions or decisions users are trying to resolve."],
    ["Competitor keyword analysis", "Identify topics competitors cover and gaps your site could address."],
    ["Keyword mapping", "Assign priority topics to existing or proposed pages and flag competing URLs."],
  ],
  "competitor-analysis": [
    ["Search visibility", "Compare which competitors and pages appear for the search topics you want to reach."],
    ["Content gaps", "Identify useful questions, formats, and topics that are underrepresented on your site."],
    ["Authority comparison", "Review public backlink and citation patterns for opportunities to earn relevant mentions."],
  ],
  "on-page-seo": [
    ["Keyword and intent alignment", "Match each page to relevant search terms and the task visitors need to complete."],
    ["Content and metadata", "Improve page titles, descriptions, headings, and copy so the page is easier to understand."],
    ["Internal links and markup", "Strengthen navigation between related pages and review applicable structured data."],
  ],
  "off-page-seo": [
    ["Backlink review", "Assess referring websites for relevance and identify links worth investigating."],
    ["Editorial outreach", "Identify publications and partners where your original content may be useful to their readers."],
    ["Citation and mention tracking", "Check business listings for consistency and track relevant mentions over time."],
    ["Social distribution","Share useful content through relevant social channels to support discovery and editorial outreach."],
  ],
  "ai-voice-video-seo": [
    ["AI search readiness", "Clarify named entities, supporting sources, and direct answers within your content."],
    ["Voice search optimization", "Use natural-language questions and concise answers where they serve the reader."],
    ["Video search optimization", "Review video titles, descriptions, transcripts, chapters, and discoverability."],
  ],
  "digital-marketing-solution": [
    ["Channel planning", "Choose how search, social, content, email, and paid media will contribute to your goals."],
    ["Campaign execution", "Coordinate campaign briefs, creative, landing pages, and launch schedules."],
    ["Measurement and improvement", "Track agreed conversion events and use the results to refine channel priorities."],
  ],
  "social-media-management": [
    ["Publishing calendar", "Plan topics, formats, and posting schedules for the channels your audience uses."],
    ["Community management", "Monitor comments and messages, respond within the agreed scope, and escalate issues where needed."],
    ["Performance reporting", "Review reach, engagement, referral traffic, and audience feedback to guide future posts."],
  ],
  "audience-research-segmentation": [
    ["Audience profiling", "Use available demographic, geographic, and interest data to describe relevant audience groups."],
    ["Behavioral analysis", "Review engagement and purchase patterns to understand what motivates different groups."],
    ["Segmentation strategy", "Translate findings into practical segments and messaging priorities for each group."],
    ["Surveys and interviews","Gather qualitative feedback and use it alongside quantitative data to understand what drives audience choices."],
  ],
  "content-creation-marketing": [
    ["Editorial planning", "Choose topics and formats based on customer questions, search intent, and campaign objectives."],
    ["Content production", "Create written, visual, or video assets based on an agreed brief and brand guidelines."],
    ["Distribution and review", "Publish the work across relevant channels and review performance to guide revisions."],
  ],
  "advertising-campaign-management": [
    ["Advertising strategy", "Define audiences, channels, budget, and conversion goals before launch."],
    ["Creative and campaign setup", "Prepare advertising copy and visuals, build campaigns, and check tracking."],
    ["Performance tracking", "Review spend, conversions, and creative results to guide tests and budget changes."],
    ["Traditional media coordination","Where offline advertising is part of the brief, align its placements and messaging with the digital campaign plan."],
  ],
  "comprehensive-analytics": [
    ["Measurement setup", "Define what to measure and check that events, campaign tags, and conversion data are consistent."],
    ["Cross-channel reporting", "Bring channel metrics together so teams can compare campaign performance."],
    ["Decision support", "Explain trends, limitations, and the changes worth testing next."],
  ],
  "data-visualization-consulting": [
    ["Dashboard design", "Define metrics and build dashboards around the decisions each audience needs to make."],
    ["Interactive exploration", "Use meaningful filters, comparisons, and drill-downs to investigate trends and exceptions."],
    ["Data storytelling", "Present findings with clear visuals, context, and explanations of the limits of the data."],
    ["Custom visualizations","Choose charts and interaction patterns tailored to the dataset and the audience’s questions."],
  ],
  "data-processing": [
    ["Data cleansing", "Standardize inputs, resolve duplicates, and flag missing or inconsistent values."],
    ["Transformation and integration", "Convert incoming data into agreed formats and merge records from multiple sources."],
    ["Aggregation and enrichment", "Produce summaries or add approved reference fields for reporting and downstream workflows."],
    ["Data validation","Check transformed records against agreed rules and flag exceptions before the next system uses them."],
  ],
  "analytics-services-bi": [
    ["Business metrics", "Agree on KPI definitions and align teams on how those measures are calculated."],
    ["Data modeling and reporting", "Prepare reusable datasets and dashboards for regular operational or executive reporting."],
    ["Analysis and interpretation", "Investigate patterns and exceptions and document the findings behind decisions."],
  ],
  "data-entry": [
    ["Online and offline entry", "Enter information from forms, spreadsheets, or source documents into the agreed system."],
    ["Image and document conversion", "Capture required fields from scans and images, and flag unclear values for review."],
    ["Validation and handoff", "Check completeness and formatting before delivering the records for import or use."],
    ["Data cleansing and conversion","Standardize dates, codes, and other fields and convert records to the format your system accepts."],
  ],
  "data-analysis-visualization": [
    ["Descriptive analysis", "Summarize what happened, compare relevant groups, and surface notable exceptions."],
    ["Predictive and prescriptive analysis", "Where the data supports it, compare forecasts or scenarios and document their assumptions."],
    ["Visualization and reporting", "Present findings in charts, dashboards, or written reports matched to your audience."],
    ["Text and large datasets","Analyze structured records and unstructured text to identify recurring themes and patterns at scale."],
  ],
  "finance-accounting": [
    ["Bookkeeping and reconciliation", "Record transactions, maintain ledgers, and flag discrepancies for review."],
    ["Financial reporting and forecasting", "Prepare schedules and reports that support budgeting, cash flow planning, and management reviews."],
    ["Payroll and audit support", "Organize payroll inputs and supporting documentation for review by your authorized finance team."],
    ["Tax and compliance support","Organize records and schedules for your finance team and authorized tax advisers to review."],
  ],
};
