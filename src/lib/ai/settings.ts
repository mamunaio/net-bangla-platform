import { readContent, writeContent } from "../admin-content";

export const replyModes = { auto: "Send automatically", draft: "Prepare a draft for staff", off: "Off" } as const;
export type AssistantSettings = {
  chat: boolean;
  replyMode: keyof typeof replyModes;
  notify: boolean;
  /** Extra facts and rules written by staff. */
  guidance: string;
};

const defaults: AssistantSettings = { chat: true, replyMode: "auto", notify: true, guidance: "" };

export async function readAssistantSettings(): Promise<AssistantSettings> {
  return { ...defaults, ...(await readContent<Partial<AssistantSettings>>("assistant", {})) };
}

export function writeAssistantSettings(settings: AssistantSettings) {
  return writeContent("assistant", settings);
}
