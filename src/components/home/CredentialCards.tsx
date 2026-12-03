"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { AccountabilityItem } from "@/content/site";

export interface Certificate {
  id: AccountabilityItem["id"];
  title: string;
  src: string;
}

export function CredentialCards({
  items,
  certificates,
  contactHref,
}: {
  items: AccountabilityItem[];
  certificates: Certificate[];
  contactHref?: string;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState(0);
  const certificate = certificates[active];

  function move(step: number) {
    setActive((index) => (index + step + certificates.length) % certificates.length);
  }

  return (
    <>
      <div className="tr">
        {items.map((item) => {
          const index = certificates.findIndex(({ id }) => id === item.id);
          const document = certificates[index];
          return (
            <Link
              key={item.id}
              href={document?.src ?? contactHref ?? item.href}
              className={`tr-card tr-card-${item.id}`}
              aria-haspopup={document ? "dialog" : undefined}
              aria-label={document ? `View ${document.title}` : undefined}
              onClick={document ? (event) => {
                const dialog = dialogRef.current;
                if (!dialog?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                triggerRef.current = event.currentTarget;
                setActive(index);
                dialog.showModal();
                closeRef.current?.focus();
              } : undefined}
            >
              <div className={`tr-glow tr-glow-${item.id}`} />
              <div className="tr-bg-logo-wrap">
                <Image src={item.logo} alt="" width={180} height={120} className="tr-bg-logo" />
              </div>
              <div className="tr-top">
                <span className="tr-badge">
                  <span className={`tr-dot tr-dot-${item.id}`} />
                  {item.tag}
                </span>
                <span className="tr-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="tr-body">
                <b className="tr-title display">{item.title}</b>
              </div>
              <span className="tr-sub">
                {document ? `View ${document.title}` : contactHref ? "Request registration information" : item.subtitle}
              </span>
            </Link>
          );
        })}
      </div>

      {certificate && (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          className="fixed inset-0 m-auto w-[min(94vw,900px)] max-w-none max-h-[94dvh] overflow-auto rounded-[24px] border border-[#8799db55] bg-[#0b1230] p-4 text-[var(--ink)] backdrop:bg-[#02050bd9] sm:p-6"
          onClose={() => triggerRef.current?.focus()}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <h3 id={titleId} className="display text-lg font-bold sm:text-2xl">{certificate.title}</h3>
            <button ref={closeRef} type="button" className="min-h-11 rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => dialogRef.current?.close()}>
              Close
            </button>
          </div>
          <div className="relative h-[min(62dvh,680px)] rounded-xl bg-[#040817]">
            <Image
              key={certificate.src}
              src={certificate.src}
              alt={certificate.title}
              fill
              sizes="(max-width: 640px) 90vw, 850px"
              className="object-contain"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button type="button" className="min-h-11 rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => move(-1)}>Previous</button>
              <span aria-live="polite" className="text-sm text-[#c4cff0]">{active + 1} of {certificates.length}</span>
              <button type="button" className="min-h-11 rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => move(1)}>Next</button>
            </div>
            <a href={certificate.src} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-[#bbcbff] underline hover:bg-white/10">Open full-size image ↗</a>
          </div>
        </dialog>
      )}
    </>
  );
}
