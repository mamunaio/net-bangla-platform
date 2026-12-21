"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, FileText, X } from "lucide-react";

export interface CredentialEntry {
  id: string;
  title: string;
  tag: string;
  logo: string;
  /** Without a certificate the card is shown but does not open. */
  certificate?: { title: string; src: string };
}

/** Credential cards that open each certificate in a dialog. */
export function CredentialGallery({ items }: { items: CredentialEntry[] }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState(0);
  const certificates = items.flatMap(({ certificate }) => certificate ?? []);
  const current = certificates[active];

  const open = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActive(index);
    dialogRef.current?.showModal();
  };
  const move = (step: number) => setActive((index) => (index + step + certificates.length) % certificates.length);

  return (
    <>
      <ul className="cx-credentials">
        {items.map(({ certificate, ...item }) => (
          <li key={item.id}>
            {certificate ? <button
              type="button"
              className="cx-credential"
              aria-haspopup="dialog"
              onClick={(event) => open(certificates.indexOf(certificate), event.currentTarget)}
            >
              <Image src={item.logo} alt="" width={208} height={112} sizes="104px" />
              <div>
                <strong>{item.title}</strong>
                <span>{item.tag}</span>
                <em><FileText aria-hidden="true" />View certificate</em>
              </div>
            </button> : (
              <div className="cx-credential cx-credential-plain">
                <Image src={item.logo} alt="" width={208} height={112} sizes="104px" />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.tag}</span>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="cx-dialog"
        aria-labelledby={titleId}
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="cx-dialog-head">
          <h3 id={titleId}>{current.title}</h3>
          <button type="button" className="cx-icon-btn" aria-label="Close" onClick={() => dialogRef.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="cx-dialog-image">
          <Image
            key={current.src}
            src={current.src}
            alt={current.title}
            fill
            sizes="(max-width: 700px) 92vw, 820px"
          />
        </div>
        <div className="cx-dialog-foot">
          <div>
            <button type="button" className="cx-icon-btn" aria-label="Previous certificate" onClick={() => move(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <span aria-live="polite">{active + 1} of {certificates.length}</span>
            <button type="button" className="cx-icon-btn" aria-label="Next certificate" onClick={() => move(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
          <a href={current.src} target="_blank" rel="noopener noreferrer" className="cx-link">
            Open full size<ExternalLink aria-hidden="true" />
          </a>
        </div>
      </dialog>
    </>
  );
}
