import Anthropic from "@anthropic-ai/sdk";
import { companyKnowledge, sharedRules } from "./knowledge";

export function aiConfigured() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

let client: Anthropic | undefined;

type Request = {
  task: string;
  guidance: string;
  messages: Anthropic.Beta.BetaMessageParam[];
  schema: Record<string, unknown>;
};

/** One structured answer from Claude, or null when it declines or is cut off. */
export async function askClaude({ task, guidance, messages, schema }: Request): Promise<Record<string, unknown> | null> {
  client ??= new Anthropic({ timeout: 45_000, maxRetries: 1 });
  const response = await client.beta.messages.create({
    model: process.env.AI_MODEL || "claude-opus-5-5",
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [
      { type: "text", text: sharedRules + "\n\n" + companyKnowledge, cache_control: { type: "ephemeral" } },
      { type: "text", text: task + (guidance ? "\n\nStaff guidance:\n" + guidance : "") },
    ],
    messages,
    output_config: { effort: "low", format: { type: "json_schema", schema } },
  });
  if (response.stop_reason !== "end_turn") return null;
  const text = response.content.map((block) => (block.type === "text" ? block.text : "")).join("");
  const value: unknown = JSON.parse(text);
  return value && typeof value === "object" ? value as Record<string, unknown> : null;
}

export function objectSchema(properties: Record<string, unknown>) {
  return { type: "object", properties, required: Object.keys(properties), additionalProperties: false };
}

export function logAiError(where: string, error: unknown) {
  // Status and type only: messages can contain customer details.
  const status = error instanceof Anthropic.APIError ? ` ${error.status ?? ""}` : "";
  console.error(`[${where}] ${error instanceof Error ? error.name : "Error"}${status}`);
}
