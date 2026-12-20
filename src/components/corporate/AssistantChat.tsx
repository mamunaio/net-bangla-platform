"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site";

type Page = { href: string; label: string };
type Turn = { role: "user" | "assistant"; text: string; pages?: Page[] };

const storageKey = "nbl-assistant";
const greeting = "Hello, I am Net Bangla's AI assistant. Ask me about our services, or tell me what you need and I will pass it to the team. You can write in English or বাংলা.";
const suggestions = ["What AI solutions do you offer?", "I need a contact center team", "I want a quotation", "আপনাদের সেবাগুলো কী কী?"];

/** Phones show the chat full screen. Keep in step with the media query in corporate.css. */
const phoneQuery = "(max-width: 560px), (max-height: 500px) and (pointer: coarse)";
const onPhone = () => window.matchMedia(phoneQuery).matches;

function readSaved(): { turns: Turn[]; saved: boolean } | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    return Array.isArray(value?.turns) ? value : null;
  } catch {
    return null;
  }
}

/** The website chat. Wrap it in Suspense. */
export function AssistantChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [saved, setSaved] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Close the chat when the page changes; the conversation is kept.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // On a phone, focusing the input opens the keyboard over the chat,
  // so leave that to the visitor.
  function focusInput() {
    if (!onPhone()) input.current?.focus();
  }

  useEffect(() => {
    if (open) (onPhone() ? panel : input).current?.focus({ preventScroll: true });
  }, [open]);

  // Keep the full-screen chat inside the area the phone keyboard leaves free.
  useEffect(() => {
    const view = window.visualViewport;
    if (!open || !view) return;
    const fit = () => {
      // A pinch zoom also changes this area, but must not resize the chat.
      if (view.scale > 1.01) return;
      panel.current?.style.setProperty("--chat-top", `${view.offsetTop}px`);
      panel.current?.style.setProperty("--chat-height", `${view.height}px`);
    };
    const resize = () => {
      fit();
      if (onPhone()) log.current?.scrollTo({ top: log.current.scrollHeight });
    };
    fit();
    view.addEventListener("resize", resize);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", resize);
      view.removeEventListener("scroll", fit);
    };
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [turns, pending, error, open]);

  function remember(nextTurns: Turn[], nextSaved: boolean) {
    setTurns(nextTurns);
    setSaved(nextSaved);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ turns: nextTurns, saved: nextSaved }));
    } catch {
      // Private browsing can block storage; the chat still works on this page.
    }
  }

  function show() {
    const stored = turns.length === 0 ? readSaved() : null;
    if (stored) {
      setTurns(stored.turns);
      setSaved(stored.saved);
    }
    setOpen(true);
  }

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  async function ask(text: string) {
    const question = text.trim();
    if (!question || pending) return;
    const history: Turn[] = [...turns, { role: "user", text: question }];
    setTurns(history);
    setDraft("");
    setError("");
    setPending(true);
    try {
      // The API takes the latest part of long chats, starting with the visitor.
      let recent = history.slice(-29);
      if (recent[0].role === "assistant") recent = recent.slice(1);
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ turns: recent.map(({ role, text: value }) => ({ role, text: value })), saved }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const answer = (await response.json()) as { reply: string; pages: Page[]; saved: boolean; unsaved: boolean };
      remember([...history, { role: "assistant", text: answer.reply, pages: answer.pages }], saved || answer.saved);
      if (answer.unsaved) setError("I could not save your details here. Please use the contact page or email " + siteConfig.email + ".");
    } catch (reason) {
      // Put the question back so it is not lost and can be sent again.
      setTurns(turns);
      setDraft(question);
      const limited = reason instanceof Error && reason.message === "429";
      setError((limited ? "You have sent many messages in a short time. Please wait a few minutes, " : "I could not answer just now. Please try again, ") + "or contact us at " + siteConfig.email + " or " + siteConfig.phone + ".");
    } finally {
      setPending(false);
      focusInput();
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void ask(draft);
  }

  function onKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void ask(draft);
    }
  }

  return (
    <div className="cx-chat" onKeyDown={(event) => event.key === "Escape" && open && close()}>
      {open && (
        <div className="cx-chat-panel" ref={panel} tabIndex={-1} role="dialog" aria-label="Chat with the Net Bangla AI assistant">
          <div className="cx-chat-head">
            <div><strong>Net Bangla Assistant</strong><span>AI assistant</span></div>
            {turns.length > 0 && (
              <button type="button" aria-label="Start a new chat" title="Start a new chat" disabled={pending} onClick={() => { remember([], false); setError(""); focusInput(); }}>
                <RotateCcw aria-hidden="true" />
              </button>
            )}
            <button type="button" aria-label="Close chat" onClick={close}><X aria-hidden="true" /></button>
          </div>
          <div className="cx-chat-log" ref={log} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
            <p className="cx-chat-msg" data-role="assistant">{greeting}</p>
            {turns.map((turn, index) => (
              <div key={index} className="cx-chat-turn" data-role={turn.role}>
                <p className="cx-chat-msg" data-role={turn.role}>{turn.text}</p>
                {turn.pages?.map((page) => (
                  <Link key={page.href} href={page.href} className="cx-chat-page" onClick={() => setOpen(false)}>{page.label}<ArrowRight aria-hidden="true" /></Link>
                ))}
              </div>
            ))}
            {turns.length === 0 && (
              <div className="cx-chat-suggest">
                {suggestions.map((text) => <button type="button" key={text} disabled={pending} onClick={() => void ask(text)}>{text}</button>)}
              </div>
            )}
            {pending && <p className="cx-chat-msg cx-chat-wait" data-role="assistant"><span className="sr-only">Writing a reply</span><i /><i /><i /></p>}
            {saved && !pending && <p className="cx-chat-saved">Your details have been sent to our team.</p>}
            {error && <p className="cx-chat-error" role="alert">{error}</p>}
          </div>
          <form onSubmit={submit}>
            <label className="sr-only" htmlFor="cx-chat-input">Your message</label>
            <textarea id="cx-chat-input" ref={input} rows={1} maxLength={1200} value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={onKey} placeholder="Write your message" />
            <button type="submit" aria-label="Send message" disabled={pending || !draft.trim()}><Send aria-hidden="true" /></button>
          </form>
          <p className="cx-chat-note">AI can make mistakes. Please do not share passwords or card details. <Link href="/privacy-policy" onClick={() => setOpen(false)}>Privacy policy</Link></p>
        </div>
      )}
      <button ref={launcher} type="button" className="cx-chat-launch" aria-expanded={open} aria-label={open ? "Close chat" : "Chat with us"} onClick={open ? close : show}>
        {open ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}<span>Chat with us</span>
      </button>
    </div>
  );
}
