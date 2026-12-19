/**
 * The five AI & Automation solutions, in the client's order and wording.
 * Shared by the AI page, the home page and the navigation.
 */
export type AiSolutionIcon = "agent" | "rpa" | "process" | "assistant" | "analytics";

export type AiSolution = {
  /** Anchor on /ai-automation. */
  slug: string;
  name: string;
  icon: AiSolutionIcon;
  /** One sentence for the home page card. */
  summary: string;
  description: string;
  examples: string[];
};

export const aiSolutions: AiSolution[] = [
  {
    slug: "ai-agent-development",
    name: "AI Agent Development",
    icon: "agent",
    summary: "AI agents that carry out multi-step tasks in your systems and ask your staff to approve sensitive actions.",
    description: "We build AI agents that carry out multi-step tasks using the systems and information you approve. Each agent works within a defined role, and people approve sensitive actions.",
    examples: [
      "Sort incoming requests and prepare the next step",
      "Gather information from several systems for a case",
      "Draft replies and follow-ups for staff to review",
    ],
  },
  {
    slug: "robotic-process-automation",
    name: "Robotic Process Automation (RPA)",
    icon: "rpa",
    summary: "Software robots that handle repetitive, rule-based work such as data entry and moving records between systems.",
    description: "Software robots handle repetitive, rule-based work across the applications you already use. This can help where an older system has no API to connect to.",
    examples: [
      "Enter data and copy records between systems",
      "Match invoices and records against agreed rules",
      "Download, rename and file routine reports",
    ],
  },
  {
    slug: "intelligent-business-process-automation",
    name: "Intelligent Business Process Automation",
    icon: "process",
    summary: "Document processing, routing and approvals joined in one workflow, so officers can focus on decisions.",
    description: "Automate repetitive approvals, document routing, and data entry from start to finish. AI assists with classification and extraction, with human review for exceptions.",
    examples: [
      "Read applications and forms, then check the extracted data",
      "Route files and approvals to the right person",
      "Track status and flag exceptions for review",
    ],
  },
  {
    slug: "ai-chatbot-virtual-assistant",
    name: "AI Chatbot & Virtual Assistant",
    icon: "assistant",
    summary: "Chat and voice assistants that answer common questions and hand complex cases to trained staff.",
    description: "Chat and voice assistants answer common questions from your approved content. Complex cases go to trained staff.",
    examples: [
      "Answer citizen and customer questions on your website",
      "Support hotlines and outbound calls with voice agents",
      "Help staff search policies, circulars and manuals, with the source shown",
    ],
  },
  {
    slug: "ai-data-analytics",
    name: "AI Data Analytics",
    icon: "analytics",
    summary: "Data from several systems brought together into clear reports, trends and alerts for management.",
    description: "Bring data from several systems together and use AI to find patterns, unusual changes and trends. Management gets clear reports and alerts to support decisions.",
    examples: [
      "Management dashboards with alerts",
      "Forecasts based on your historical records",
      "Themes and sentiment in customer feedback",
    ],
  },
];
