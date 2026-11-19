"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, ShieldCheck, ZoomIn, X, ExternalLink, CheckCircle } from "lucide-react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: string;
  validity: string;
  memberId: string;
  image: string;
  description: string;
}

export const CertificationsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const certificates: Certificate[] = [
    {
      id: "basis",
      title: "Certificate of Membership",
      issuer: "BASIS (Bangladesh Association of Software and Information Services)",
      category: "General Category Member",
      validity: "Valid through December 31, 2025",
      memberId: "GE-15-08-405",
      image: "/certificates/basis-certificate-2025.jpg",
      description:
        "Official institutional membership establishing verified software quality benchmarks, digital service transparency, and continuous compliance since August 26, 2015.",
    },
    {
      id: "bacco",
      title: "Certificate of Membership",
      issuer: "BACCO (Bangladesh Association of Contact Center & Outsourcing)",
      category: "General Category Member",
      validity: "Valid for the year 2025",
      memberId: "2018.0062.1000.0062",
      image: "/certificates/bacco-certificate-2025.jpg",
      description:
        "Apex national trade body accreditation affirming carrier-grade contact center operations, ethical outsourcing standards, and ISO-level workforce practices.",
    },
  ];

  const proudMemberships = [
    {
      name: "BASIS",
      sub: "Software & IT Services Member",
      logo: "/brand/basis-logo.jpg",
      meta: "Member Since 2015 • GE-15-08-405",
    },
    {
      name: "BTRC",
      sub: "Licensed Statutory Call Center",
      logo: "/brand/btrc-logo.png",
      meta: "National Telecom Operator License",
    },
    {
      name: "BACCO",
      sub: "Apex Outsourcing Trade Body",
      logo: "/brand/bacco-logo.png",
      meta: "Accredited BPO Operator • ID: 2018.0062",
    },
  ];

  return (
    <section id="certifications" className="relative w-full py-20 sm:py-28 bg-white text-slate-900 border-b border-[#e8e7e1]">
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-900 text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
            <span>Sovereign Compliance &amp; Governance</span>
          </div>

          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-[-0.03em] leading-tight mb-4">
            Our Certifications
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Officially verified statutory licenses and apex trade body accreditations guaranteeing ethical outsourcing, data sovereignty, and audited institutional quality.
          </p>
        </div>

        {/* Certificate Display Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-20 sm:mb-24">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="group relative rounded-3xl bg-[#faf9f5] border border-slate-200/90 hover:border-cyan-400 p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(6,182,212,0.12)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Certificate Frame with Interactive Lightbox Trigger */}
                <div
                  onClick={() => setSelectedCert(cert)}
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white border-2 border-slate-200 group-hover:border-cyan-500 cursor-pointer shadow-sm mb-6 group"
                  title="Click to view full certificate"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.issuer} Certificate`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-contain p-2 sm:p-3 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  {/* Hover Overlay with Zoom Icon */}
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <div className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold flex items-center gap-2 shadow-lg">
                      <ZoomIn className="w-4 h-4 text-white" />
                      <span>Inspect Full Certificate</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-800">
                      {cert.category}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      ID: {cert.memberId}
                    </span>
                  </div>

                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                    {cert.issuer}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
                    {cert.description}
                  </p>
                </div>
              </div>

              {/* Bottom Status Row */}
              <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>{cert.validity}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="text-cyan-700 hover:text-cyan-600 font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Full View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Proud Member Of Row */}
        <div className="pt-12 border-t border-slate-200">
          <div className="text-center mb-8">
            <span className="inline-block text-xs uppercase tracking-widest font-bold text-slate-500">
              Proud Member Of Sovereign Trade Bodies
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {proudMemberships.map((m, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 text-center shadow-2xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col items-center justify-between min-h-[170px]"
              >
                <div className="relative w-full h-14 flex items-center justify-center">
                  <Image
                    src={m.logo}
                    alt={m.name}
                    width={220}
                    height={80}
                    className="max-h-12 w-auto object-contain filter group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 w-full">
                  <div className="font-sans text-sm font-bold text-slate-900">{m.name}</div>
                  <div className="text-[11.5px] text-slate-600 font-medium leading-tight">{m.sub}</div>
                  <div className="text-[10px] text-cyan-800 font-semibold mt-1 tracking-tight">{m.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Certificate Preview */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 bg-slate-50">
              <div>
                <h4 className="font-sans text-base sm:text-lg font-bold text-slate-950">
                  {selectedCert.issuer}
                </h4>
                <p className="text-xs text-cyan-700 font-mono">
                  {selectedCert.memberId} • {selectedCert.validity}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-lg bg-white hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer border border-slate-200"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image Area */}
            <div className="relative w-full flex-1 min-h-[500px] sm:min-h-[620px] bg-slate-100 p-4 flex items-center justify-center overflow-auto">
              <div className="relative w-full h-[580px] sm:h-[650px]">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.issuer}
                  fill
                  sizes="1200px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
