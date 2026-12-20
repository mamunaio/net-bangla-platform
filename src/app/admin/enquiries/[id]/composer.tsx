"use client";

import { useState, useTransition } from "react";
import { draftReply, sendReply } from "../../crm-actions";

export function ReplyComposer({ id, to, draft, canDraft, canSend }: { id: string; to: string; draft: string; canDraft: boolean; canSend: boolean }) {
  const [text, setText] = useState(draft);
  const [instruction, setInstruction] = useState("");
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [task, setTask] = useState<"draft" | "send" | "">("");
  const [pending, start] = useTransition();

  function write() {
    setTask("draft");
    setMessage(null);
    start(async () => {
      const result = await draftReply(id, instruction).catch(() => ({ text: undefined, error: "The AI service did not answer. Please try again." }));
      if (result.text) setText(result.text);
      if (result.error) setMessage({ tone: "error", text: result.error });
    });
  }

  function send() {
    if (!window.confirm("Send this email to " + to + "?")) return;
    setTask("send");
    setMessage(null);
    start(async () => {
      const result = await sendReply(id, text).catch(() => ({ error: "The email may not have been sent. Reload this page to check." }));
      if (result.error) return setMessage({ tone: "error", text: result.error });
      setText("");
      setMessage({ tone: "ok", text: "Email sent to " + to + "." });
    });
  }

  return (
    <div className="admin-edit-form admin-composer">
      {canDraft && (
        <div className="admin-composer-ai">
          <label>Instruction for the AI (optional)<input value={instruction} maxLength={500} onChange={(event) => setInstruction(event.target.value)} placeholder="Example: offer a call on Sunday" /></label>
          <button type="button" onClick={write} disabled={pending}>{pending && task === "draft" ? "Writing…" : "Write with AI"}</button>
        </div>
      )}
      <label>Reply to {to}<textarea rows={9} maxLength={5000} value={text} onChange={(event) => setText(event.target.value)} disabled={pending} /></label>
      <small>The company signature is added when the email is sent.</small>
      <button type="button" onClick={send} disabled={pending || !canSend || !text.trim()}>{pending && task === "send" ? "Sending…" : "Send email"}</button>
      {!canSend && <p>Email sending is not set up on the server yet.</p>}
      {message && <p className={message.tone === "error" ? "admin-form-alert" : "admin-crm-results"} role={message.tone === "error" ? "alert" : "status"}>{message.text}</p>}
    </div>
  );
}
