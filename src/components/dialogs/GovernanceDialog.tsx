"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  ShieldCheck,
  FileText,
  Lock,
  X,
  CheckCircle2,
  Building2,
  Globe2,
  Printer,
  Copy,
  Check,
} from "lucide-react";

export type GovernanceTab = "privacy" | "terms" | "security";

interface GovernanceDialogProps {
  isOpen: boolean;
  initialTab?: GovernanceTab;
  onClose: () => void;
  invokingElement?: HTMLElement | null;
}

const TAB_ORDER: GovernanceTab[] = ["privacy", "security", "terms"];

export const GovernanceDialog: React.FC<GovernanceDialogProps> = ({
  isOpen,
  initialTab = "privacy",
  onClose,
  invokingElement,
}) => {
  const [activeTab, setActiveTab] = useState<GovernanceTab>(initialTab);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Synchronize initialTab when dialog opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  // Manage body scroll, native dialog show/close, and focus restoration
  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => {
        const activeTabBtn = document.getElementById(`tab-${activeTab}`);
        activeTabBtn?.focus();
      });
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
      if (dialog && dialog.open) {
        dialog.close();
      }
      if (invokingElement && document.contains(invokingElement)) {
        invokingElement.focus();
      }
    };
  }, [isOpen, invokingElement, activeTab]);

  // WAI-ARIA Tabs Keyboard Navigation Handler (ArrowRight, ArrowLeft, Home, End)
  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = TAB_ORDER.indexOf(activeTab);
    let nextIndex = -1;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % TAB_ORDER.length;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = TAB_ORDER.length - 1;
    }

    if (nextIndex !== -1) {
      const nextTab = TAB_ORDER[nextIndex];
      setActiveTab(nextTab);
      requestAnimationFrame(() => {
        const nextBtn = document.getElementById(`tab-${nextTab}`);
        nextBtn?.focus();
      });
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleCopySection = useCallback(async () => {
    let content = "";
    if (activeTab === "privacy") {
      content = `NET BANGLA LIMITED — PRIVACY POLICY & SOVEREIGN DATA PROTECTION DIRECTIVES
Version 2.4 | Effective Date: January 2026 | Annual Review Cycle: Q4
Accreditations: BTRC Licensed Telecom/BPO Operator | BASIS Corporate Member | BACCO Apex BPO Member

1. Sovereign Data Protection & Regulatory Alignment
Net Bangla Limited operates in strict compliance with the national regulatory framework established by the Bangladesh Telecommunication Regulatory Commission (BTRC) and the apex IT/BPO standards of BASIS and BACCO. All customer data, contact logs, telephonic recordings, and operational records entrusted to our BPO facilities are protected under sovereign data governance and international confidentiality protocols (GDPR Article 28 alignment).

2. Non-Disclosure & Zero-Trust Access Controls
Every engagement is governed by mandatory mutual Non-Disclosure Agreements (NDAs). Operational staff access client workflows exclusively via zero-trust, role-based authentication (RBAC). No client data is sold, monetized, or transferred to unauthorized third parties under any circumstances.

3. Telephony Voice Logging & Retention Schedules
Call center audio logs, customer chat transcripts, and transactional data are retained strictly according to client-mandated SLA schedules (typically 30, 90, or 365 days). Following the expiration of the retention window, all digital media is sanitized using cryptographically verified data destruction protocols.

Contact: Compliance Office: compliance@netbanglaltd.com | Tel: +88 01970 711632`;
    } else if (activeTab === "security") {
      content = `NET BANGLA LIMITED — DATA SECURITY & ISO/IEC 27001 CONTROLS
Version 2.4 | Effective Date: January 2026 | Annual Review Cycle: Q4
Accreditations: BTRC Licensed Telecom/BPO Operator | BASIS Corporate Member | BACCO Apex BPO Member

1. ISO/IEC 27001 Aligned Information Security Controls
Net Bangla Limited enforces bank-grade security protocols across all physical operations floors and cloud infrastructure. Our networks utilize redundant firewalls, intrusion detection systems (IDS/IPS), and 24/7/365 security operations monitoring.

2. In-Transit & At-Rest Encryption
All network traffic is encrypted via TLS 1.3. Stored databases and recorded media utilize AES-256 encryption.

3. Biometric Physical Security & Floor Controls
Dual-factor biometric access controls at Dhaka HQ operations center; personal mobile devices restricted from contact floors.

4. Business Continuity & Disaster Recovery (BCP/DR)
Dual optical fiber uplinks, automatic diesel generator backup power (UPS + 100kVA generator), and distributed cloud failover pipelines guarantee uninterrupted 99.9% operational availability for enterprise clients.

Contact: Compliance Office: compliance@netbanglaltd.com | Tel: +88 01970 711632`;
    } else {
      content = `NET BANGLA LIMITED — TERMS OF SERVICE & MASTER SERVICES FRAMEWORK
Version 2.4 | Effective Date: January 2026 | Annual Review Cycle: Q4
Accreditations: BTRC Licensed Telecom/BPO Operator | BASIS Corporate Member | BACCO Apex BPO Member

1. Master Services & SLA Framework
All commercial outsourcing engagements, contact center operations, and software development services provided by Net Bangla Limited are formalized through signed Master Services Agreements (MSA) and comprehensive Service Level Agreements (SLA) defining KPIs, resolution speeds (99.8% FCR standard), and staffing commitments.

2. Regulatory Jurisdiction & Dispute Arbitration
Net Bangla Limited operates as a registered corporate entity under the laws of Bangladesh with statutory telecommunications licensing issued by the BTRC. For international clients, dispute resolution and governance clauses can be tailored to recognized international arbitration centers (e.g., SIAC or ICC).

3. Intellectual Property Rights
All custom software, specialized training datasets, analytical models, and client deliverables created during an engagement remain the sole and exclusive intellectual property of the enterprise client upon receipt of payment. Zero derivative claims are asserted.

Contact: Compliance Office: compliance@netbanglaltd.com | Tel: +88 01970 711632`;
    }

    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  }, [activeTab]);

  // Clean conditional unmount: if not open, remove completely from DOM
  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      id="governance-dialog"
      aria-labelledby="governance-dialog-title"
      onClick={handleBackdropClick}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-0 p-4 sm:p-6 max-w-none max-h-none w-full h-full bg-transparent border-0 backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm fixed inset-0 z-50 flex items-center justify-center"
    >
      <div
        className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[85vh] max-h-[720px] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
        role="document"
      >
        {/* Pinned Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-50/80 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-cyan-400" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-600 block">
                  Enterprise Trust &amp; Compliance Hub
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-200/80 text-slate-800">
                  v2.4 (2026)
                </span>
              </div>
              <h2
                id="governance-dialog-title"
                className="font-sans text-lg sm:text-xl font-bold text-slate-950 tracking-tight m-0"
              >
                Governance, Legal &amp; Security Directives
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Print & Copy Quick Actions */}
            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              title="Print current compliance directives"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleCopySection}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              title="Copy active section text to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-700 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              aria-label="Close governance dialog"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* WAI-ARIA Tablist with Keyboard Arrow Navigation */}
        <div
          className="flex border-b border-slate-200 bg-slate-100/60 px-5 sm:px-6 py-2.5 gap-2 overflow-x-auto shrink-0"
          role="tablist"
          aria-label="Governance Directives Navigation"
          onKeyDown={handleTabKeyDown}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "privacy"}
            aria-controls="panel-privacy"
            id="tab-privacy"
            tabIndex={activeTab === "privacy" ? 0 : -1}
            onClick={() => setActiveTab("privacy")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
              activeTab === "privacy"
                ? "bg-slate-900 text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-950 hover:bg-white/60"
            }`}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Privacy Policy &amp; GDPR</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "security"}
            aria-controls="panel-security"
            id="tab-security"
            tabIndex={activeTab === "security" ? 0 : -1}
            onClick={() => setActiveTab("security")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
              activeTab === "security"
                ? "bg-slate-900 text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-950 hover:bg-white/60"
            }`}
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Data Security &amp; ISO</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "terms"}
            aria-controls="panel-terms"
            id="tab-terms"
            tabIndex={activeTab === "terms" ? 0 : -1}
            onClick={() => setActiveTab("terms")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
              activeTab === "terms"
                ? "bg-slate-900 text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-950 hover:bg-white/60"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Terms of Service</span>
          </button>
        </div>

        {/* Isolated Scrollable Tab Content Container */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-8 space-y-6 text-sm text-slate-600 leading-relaxed">
          {/* TAB 1: PRIVACY POLICY */}
          {activeTab === "privacy" && (
            <div
              role="tabpanel"
              id="panel-privacy"
              aria-labelledby="tab-privacy"
              tabIndex={0}
              className="space-y-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-400 rounded-lg"
            >
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    1. Sovereign Data Protection &amp; Regulatory Alignment
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-200/90">
                    BTRC Statutory Directive &bull; GDPR Art. 28
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  Net Bangla Limited operates in strict compliance with the national telecommunications regulatory framework
                  enforced by the Bangladesh Telecommunication Regulatory Commission (BTRC) and the apex trade governance of
                  BASIS and BACCO. All client records, voice streams, and transaction logs entrusted to our operations are
                  safeguarded under sovereign jurisdiction with zero unauthorized cross-border dissemination.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    2. Non-Disclosure &amp; Zero-Trust Access Controls
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-800">
                    Mutual NDA Standard &bull; Zero-Trust RBAC
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  Every commercial engagement is formalized through legally binding mutual Non-Disclosure Agreements (NDAs).
                  Workforce pods access client CRM and telephony environments strictly via zero-trust, role-based authentication
                  (RBAC) with complete audit trail logging. No customer data is monetized or shared with third parties.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    3. Voice Logging Schedules &amp; Cryptographic Sanitization
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-800">
                    30/90/365-Day Retention &bull; Cryptographic Disposal
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  Inbound and outbound telephony recordings and live support transcripts are stored according to client-defined SLA
                  retention schedules. Upon contractual expiration or explicit written instructions, all electronic media is
                  permanently sanitized using cryptographically verified data destruction protocols.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: DATA SECURITY */}
          {activeTab === "security" && (
            <div
              role="tabpanel"
              id="panel-security"
              aria-labelledby="tab-security"
              tabIndex={0}
              className="space-y-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-400 rounded-lg"
            >
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    1. ISO/IEC 27001 Aligned Information Security Controls
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-900 border border-emerald-200/90">
                    ISO/IEC 27001 Aligned &bull; 24/7/365 SOC
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  Net Bangla Limited enforces bank-grade security protocols across all operations floors and cloud infrastructure.
                  Our enterprise environments feature hardware intrusion detection (IDS/IPS), encrypted telemetry, and
                  continuous 24/7/365 security operations monitoring.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 font-semibold text-slate-950 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    <span>In-Transit &amp; At-Rest Encryption</span>
                  </div>
                  <p className="text-xs text-slate-600 m-0">
                    All telemetry and web traffic utilizes TLS 1.3 encryption. Internal audio databases and customer archives
                    are secured via AES-256 cryptographic standards.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 font-semibold text-slate-950 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    <span>Biometric Physical Safeguards</span>
                  </div>
                  <p className="text-xs text-slate-600 m-0">
                    Dual-factor biometric access controls at Dhaka HQ operations center; personal mobile phones and external media
                    devices strictly prohibited on operations floors.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    2. Business Continuity &amp; Disaster Recovery (BCP/DR)
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-800">
                    Dual Fiber Uplinks &bull; 100kVA Generator &bull; 99.9% SLA
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  Redundant optical fiber backbones from tier-1 carriers, automatic diesel generator failover (UPS + 100kVA
                  generator), and cloud replication pipelines guarantee uninterrupted operational availability for mission-critical
                  client hotlines.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: TERMS OF SERVICE */}
          {activeTab === "terms" && (
            <div
              role="tabpanel"
              id="panel-terms"
              aria-labelledby="tab-terms"
              tabIndex={0}
              className="space-y-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-400 rounded-lg"
            >
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    1. Master Services Agreement &amp; SLA Framework
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-800">
                    Master Services Framework &bull; 99.8% FCR Standard
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  All commercial engagements are executed under signed Master Services Agreements (MSA) and Service Level
                  Agreements (SLA) defining staffing commitments, queue speeds (&lt;15s average), First-Contact Resolution rates
                  (99.8% baseline), and quality supervisory oversight.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    2. Statutory Jurisdiction &amp; Dispute Arbitration
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-200/90">
                    BTRC Licensed Operator &bull; SIAC / ICC Arbitration
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  Net Bangla Limited operates under corporate statutory licensing issued by the BTRC in Dhaka, Bangladesh. For
                  multinational enterprise clients, dispute resolution clauses may be seated under international commercial
                  arbitration rules (e.g., Singapore International Arbitration Centre - SIAC or ICC).
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-slate-950 m-0">
                    3. Intellectual Property Rights &amp; Work Product
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-800">
                    100% Client Ownership &bull; Zero Derivative Claims
                  </span>
                </div>
                <p className="m-0 text-slate-600">
                  All custom code, specialized AI training datasets, domain workflows, and client deliverables created during
                  an engagement are the exclusive intellectual property of the enterprise client upon compensation receipt. Net
                  Bangla Limited asserts zero derivative ownership claims over client IP.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Pinned Footer with Direct Compliance Desk Channel */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 shrink-0">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <Globe2 className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
            <span>
              Net Bangla Limited &bull; Compliance Desk:{" "}
              <a
                href="mailto:compliance@netbanglaltd.com"
                className="text-cyan-700 hover:text-cyan-900 font-semibold underline underline-offset-2"
              >
                compliance@netbanglaltd.com
              </a>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Acknowledge &amp; Close
          </button>
        </div>
      </div>
    </dialog>
  );
};
