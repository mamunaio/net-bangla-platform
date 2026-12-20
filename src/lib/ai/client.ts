import { companyKnowledge, sharedRules } from "./knowledge";

const defaultModel = "anthropic/claude-opus-5.5";

export function aiConfigured() {
  return Boolean(process.env.OPENROUTER_API_KEY);
}

type Request = {
  task: string;
  guidance: string;
  messages: { role: "user" | "assistant"; content: string }[];
  schema: Record<string, unknown>;
};

type Completion = {
  error?: { code?: number };
  choices?: { finish_reason?: string; error?: { code?: number }; message?: { content?: string | null } }[];
};

class AiError extends Error {
  constructor(readonly status: number) {
    super("The AI service returned an error");
    this.name = "AiError";
  }
}

async function complete(body: string): Promise<Completion> {
  const base = process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1";
  const response = await fetch(base + "/chat/completions", {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.OPENROUTER_API_KEY, "Content-Type": "application/json" },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(45_000),
  });
  if (!response.ok) throw new AiError(response.status);
  const result = (await response.json()) as Completion;
  // Errors during generation arrive with status 200.
  const error = result.error ?? result.choices?.[0]?.error;
  if (error) throw new AiError(error.code ?? 502);
  return result;
}

/** One structured answer from the model, or null when it declines or is cut off. */
export async function askModel({ task, guidance, messages, schema }: Request): Promise<Record<string, unknown> | null> {
  const body = JSON.stringify({
    model: process.env.AI_MODEL || defaultModel,
    max_tokens: 4000,
    reasoning: { effort: "low", exclude: true },
    messages: [
      { role: "system", content: [
        { type: "text", text: sharedRules + "\n\n" + companyKnowledge, cache_control: { type: "ephemeral" } },
        { type: "text", text: task + (guidance ? "\n\nStaff guidance:\n" + guidance : "") },
      ] },
      ...messages,
    ],
    response_format: { type: "json_schema", json_schema: { name: "answer", strict: true, schema } },
    // Customer details are in these requests, so skip providers that may keep or train on them.
    provider: { require_parameters: true, data_collection: "deny" },
  });
  const result = await complete(body).catch((error: unknown) => {
    if (error instanceof AiError && (error.status === 429 || error.status >= 500)) return complete(body);
    throw error;
  });
  const choice = result.choices?.[0];
  if (choice?.finish_reason !== "stop" || !choice.message?.content) return null;
  const value: unknown = JSON.parse(choice.message.content);
  return value && typeof value === "object" ? value as Record<string, unknown> : null;
}

export function objectSchema(properties: Record<string, unknown>) {
  return { type: "object", properties, required: Object.keys(properties), additionalProperties: false };
}

export function logAiError(where: string, error: unknown) {
  // Status and type only: messages can contain customer details.
  console.error(`[${where}] ${error instanceof Error ? error.name : "Error"}${error instanceof AiError ? " " + error.status : ""}`);
}
