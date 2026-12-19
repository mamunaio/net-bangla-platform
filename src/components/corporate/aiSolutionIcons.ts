import { Bot, ChartNoAxesCombined, Cog, MessagesSquare, Workflow, type LucideIcon } from "lucide-react";

import type { AiSolutionIcon } from "@/content/ai-solutions";

export const aiSolutionIcons: Record<AiSolutionIcon, LucideIcon> = {
  agent: Bot,
  rpa: Cog,
  process: Workflow,
  assistant: MessagesSquare,
  analytics: ChartNoAxesCombined,
};
