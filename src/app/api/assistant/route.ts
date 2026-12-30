import { after } from "next/server";
import { siteConfig } from "@/content/site";
import { handleNewLead } from "@/lib/ai/autopilot";
import { chatFallback, typedEmail } from "@/lib/ai/chat-fallback";
import { aiConfigured, askModel, logAiError, objectSchema } from "@/lib/ai/client";
import { assistantPages, type AssistantPage } from "@/lib/ai/knowledge";
import { unnamedVisitor } from "@/lib/ai/outbound";
import { readAssistantSettings } from "@/lib/ai/settings";
import { type ChatTurn, enquiryDirectory, recordEnquiry } from "@/lib/enquiries";
import { allow, clientKey, day, minutes } from "@/lib/rate-limit";

const maxTurns = 30;
const maxText = 1200;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const chatSchema = objectSchema({
  reply: { type: "string", description: "What to say to the visitor next." },
  pages: { type: "array", items: { type: "string", enum: Object.keys(assistantPages) }, description: "Up to two pages that help with this answer, or an empty list." },
  enquiry: {
    anyOf: [
      { type: "null" },
      objectSchema({
        name: { type: "string" },
        email: { type: "string" },
        subject: { type: "string", description: "A short English subject line." },
        details: { type: "string", description: "What the visitor needs, including any phone number, organization and timeline they gave." },
      }),
    ],
    description: "Set only once the visitor has given their email address and wants the team to contact them. Otherwise null.",
  },
});

const chatTask = `Task: you are the AI assistant in the chat window on ${siteConfig.domain}. Help visitors understand the services and find the right one.

- Keep answers to one to three short paragraphs, under 90 words.
- If you are asked, say that you are an AI assistant.
- When someone has a project, wants a price or a meeting, or asks something you cannot answer, offer to pass it to the team. Ask for their name, email address and a short description, one step at a time.
- When they have given these and want to be contacted, fill in "enquiry" and tell them you are passing the details to the team. Do not promise when the team will respond.
- For something urgent, give the phone number ${siteConfig.phone}.`;

function readTurns(value: unknown): ChatTurn[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > maxTurns) return null;
  const turns: ChatTurn[] = [];
  for (const item of value) {
    const { role, text } = (item ?? {}) as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof text !== "string" || !text.trim()) return null;
    if (text.length > (role === "user" ? maxText : 4000)) return null;
    turns.push({ role, text: text.trim() });
  }
  return turns[0].role === "user" && turns[turns.length - 1].role === "user" ? turns : null;
}

type Lead = { email: string; name: string; subject: string; message: string };

const visitorMessage = (turns: ChatTurn[]) => turns.filter((turn) => turn.role === "user").map((turn) => turn.text).join("\n").slice(0, 4000);

/** The address must be one the visitor typed, not one the model produced. */
function readLead(value: unknown, turns: ChatTurn[]): Lead | null {
  if (!value || typeof value !== "object") return null;
  const fields = value as Record<string, unknown>;
  const text = (key: string, limit: number) => (typeof fields[key] === "string" ? fields[key].trim().slice(0, limit) : "");
  const email = text("email", 254);
  const typed = turns.some((turn) => turn.role === "user" && turn.text.toLowerCase().includes(email.toLowerCase()));
  if (!emailPattern.test(email) || !typed) return null;
  return {
    email,
    name: text("name", 120) || unnamedVisitor,
    subject: text("subject", 160) || "Chat enquiry",
    message: text("details", 4000) || visitorMessage(turns),
  };
}

/** At most three leads a day from one visitor. Returns false when nothing was saved. */
async function saveLead(lead: Lead, turns: ChatTurn[], reply: string, visitor: string) {
  const directory = enquiryDirectory();
  if (!directory || !allow("chat-lead:" + visitor, 3, day)) return false;
  const id = await recordEnquiry(directory, { ...lead, source: "chat", transcript: [...turns, { role: "assistant", text: reply }] });
  after(() => handleNewLead(directory, id));
  return true;
}

/**
 * Keeps the lead when the AI cannot answer. Without an email address it asks for one.
 * The error answer stays for details that are already with the team or cannot be saved,
 * so the visitor is never told that something was passed on when it was not.
 */
async function answerWithoutAi(turns: ChatTurn[], alreadySaved: boolean, visitor: string) {
  const failed = new Response(null, { status: 502 });
  if (alreadySaved || !enquiryDirectory()) return failed;
  const email = typedEmail(turns);
  const reply = chatFallback(turns, Boolean(email));
  if (email) {
    const lead = { email, name: unnamedVisitor, subject: "Chat enquiry (the AI could not answer)", message: visitorMessage(turns) };
    const saved = await saveLead(lead, turns, reply, visitor).catch((error) => {
      logAiError("assistant-lead", error);
      return false;
    });
    if (!saved) return failed;
  }
  return Response.json({ reply, pages: [], saved: Boolean(email), unsaved: false });
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return new Response(null, { status: 403 });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return new Response(null, { status: 415 });

  const body = (await request.json().catch(() => null)) as { turns?: unknown; saved?: unknown } | null;
  const turns = readTurns(body?.turns);
  if (!turns) return new Response(null, { status: 400 });

  const settings = await readAssistantSettings();
  if (!aiConfigured() || !settings.chat) return new Response(null, { status: 503 });

  const visitor = clientKey(request.headers);
  if (!allow("chat:" + visitor, 20, minutes(10)) || !allow("chat-day:" + visitor, 80, day) || !allow("chat-all", 1500, day)) {
    return new Response(null, { status: 429 });
  }

  const alreadySaved = body?.saved === true;
  let answer: Awaited<ReturnType<typeof askModel>> = null;
  try {
    answer = await askModel({
      task: chatTask,
      guidance: settings.guidance,
      schema: chatSchema,
      messages: turns.map(({ role, text }) => ({ role, content: text })),
    });
  } catch (error) {
    logAiError("assistant", error);
  }
  const reply = typeof answer?.reply === "string" ? answer.reply.trim().slice(0, 4000) : "";
  if (!answer || !reply) return answerWithoutAi(turns, alreadySaved, visitor);

  try {
    const pages = (Array.isArray(answer.pages) ? answer.pages : [])
      .filter((page): page is AssistantPage => typeof page === "string" && Object.hasOwn(assistantPages, page))
      .slice(0, 2)
      .map((href) => ({ href, label: assistantPages[href] }));

    const lead = alreadySaved ? null : readLead(answer.enquiry, turns);
    const saved = lead ? await saveLead(lead, turns, reply, visitor) : false;
    // Never let the visitor believe the details were passed on when they were not.
    const unsaved = Boolean(answer.enquiry) && !alreadySaved && !saved;
    return Response.json({ reply, pages, saved, unsaved });
  } catch (error) {
    logAiError("assistant", error);
    return new Response(null, { status: 502 });
  }
}
