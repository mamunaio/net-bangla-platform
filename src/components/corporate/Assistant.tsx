import { aiConfigured } from "@/lib/ai/client";
import { readAssistantSettings } from "@/lib/ai/settings";
import { AssistantChat } from "./AssistantChat";

/** The website chat. It is not shown until the AI key is set and chat is on. */
export async function Assistant() {
  const { chat } = await readAssistantSettings();
  return chat && aiConfigured() ? <AssistantChat /> : null;
}
