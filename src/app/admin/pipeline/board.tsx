"use client";

import Link from "next/link";
import { useOptimistic, useState, useTransition } from "react";
import type { EnquiryStatus } from "@/lib/enquiries";
import { moveLead } from "../crm-actions";

const stages: EnquiryStatus[] = ["New", "In progress", "Qualified", "Proposal", "Won", "Lost", "Resolved"];
type Card = { id: string; name: string; subject: string; source: string; status: EnquiryStatus; assignee: string; priority: string; summary: string; overdue: boolean };

export function PipelineBoard({ leads, editable }: { leads: Card[]; editable: boolean }) {
  const [cards, place] = useOptimistic(leads, (current, move: { id: string; status: EnquiryStatus }) =>
    current.map((card) => (card.id === move.id ? { ...card, status: move.status } : card)));
  const [, startMove] = useTransition();
  const [over, setOver] = useState("");
  const [message, setMessage] = useState("");

  function move(id: string, status: EnquiryStatus) {
    const card = cards.find((item) => item.id === id);
    if (!card || card.status === status) return;
    startMove(async () => {
      place({ id, status });
      const moved = await moveLead(id, status).catch(() => false);
      setMessage(moved ? `${card.name} moved to ${status}.` : `${card.name} could not be moved. Please try again.`);
    });
  }

  return (
    <>
      <p className="admin-crm-results" role="status">{message}</p>
      <div className="admin-board" tabIndex={0} role="group" aria-label="Pipeline stages">
        {stages.map((stage) => {
          const items = cards.filter((card) => card.status === stage);
          return (
            <section key={stage} aria-label={stage} data-over={over === stage}
              onDragOver={(event) => { event.preventDefault(); setOver(stage); }}
              onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(""); }}
              onDrop={(event) => { event.preventDefault(); setOver(""); move(event.dataTransfer.getData("text/plain"), stage); }}>
              <h2>{stage} <span>{items.length}</span></h2>
              {items.map((card) => (
                <article key={card.id} className="admin-panel" draggable={editable} onDragStart={(event) => { event.dataTransfer.setData("text/plain", card.id); event.dataTransfer.effectAllowed = "move"; }}>
                  <Link href={"/admin/enquiries/" + card.id} draggable={false}><strong>{card.subject}</strong></Link>
                  <small>{card.name} · {card.source}{card.assignee && " · " + card.assignee}</small>
                  {card.summary && <p>{card.summary}</p>}
                  <div className="admin-tags">
                    {card.priority && <span className="admin-status" data-priority={card.priority}>{card.priority}</span>}
                    {card.overdue && <span className="admin-status" data-priority="High">Follow-up overdue</span>}
                  </div>
                  {editable && <label><span className="sr-only">Stage for {card.name}</span>
                    <select value={card.status} onChange={(event) => move(card.id, event.target.value as EnquiryStatus)}>{stages.map((value) => <option key={value}>{value}</option>)}</select>
                  </label>}
                </article>
              ))}
              {items.length === 0 && <p className="admin-board-empty">No leads</p>}
            </section>
          );
        })}
      </div>
    </>
  );
}
