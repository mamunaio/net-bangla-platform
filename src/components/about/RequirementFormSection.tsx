"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Send, Phone, CheckCircle, Mail, MessageSquare, User } from "lucide-react";

export const RequirementFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulating instant submission & feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 800);
  };

  return (
    <section id="requirement-form" className="relative w-full py-20 sm:py-28 bg-white text-slate-900 border-b border-[#e8e7e1]">
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container Banner: Warm Neutral Canvas matching Homepage */}
        <div className="rounded-3xl bg-[#faf9f5] border border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Visual & Direct Contact */}
            <div className="lg:col-span-5 space-y-6">
              {/* Photo preview */}
              <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-md group">
                <Image
                  src="/why-choose-us/office-workspace.jpg"
                  alt="Net Bangla Dedicated Operations Pods"
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xs uppercase font-bold tracking-widest text-cyan-300">
                    BPO &amp; IT Enterprise Operations
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Dhaka Headquarters • Tier-1 Carrier Trunks
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-3">
                  Ready To Grow? Get Your Proposal Today
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Ready to propel your business forward? Unlock growth opportunities now. Get your tailored proposal today and step confidently into a future of sustainable success with Net Bangla Ltd.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="tel:+8801970711632"
                  className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-950 font-bold text-xs sm:text-sm shadow-sm border border-slate-200 transition-transform hover:-translate-y-0.5 active:scale-95"
                >
                  <Phone className="w-4 h-4 text-cyan-600" />
                  <span>Call us Now: +88 01970 711632</span>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Proposal Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl sm:rounded-3xl bg-white text-slate-900 p-6 sm:p-8 lg:p-10 shadow-sm border border-slate-200/90">
                <div className="mb-6">
                  <h4 className="font-sans text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                    Send us Your Requirement
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Our commitment to innovation is matched only by our dedication to precision.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                    <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h5 className="font-sans text-lg font-bold text-emerald-950">
                      Requirement Received!
                    </h5>
                    <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                      Thank you for submitting your specifications. Our executive solutions architect will review your requirement and reach out within 24 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
                    >
                      Submit Another Requirement
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="req-name" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                        Your Name / Organization *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="req-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe, Alpha Corp"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="req-email" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="req-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@company.com"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="req-subject" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                          Service Line / Subject *
                        </label>
                        <div className="relative">
                          <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="req-subject"
                            type="text"
                            required
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            placeholder="e.g. Contact Center or F&A BPO"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="req-message" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                        Project Scope &amp; Requirements *
                      </label>
                      <textarea
                        id="req-message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please describe your operational requirements, agent headcount, technical scope, or timeline..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all resize-y"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <span>Dispatching Requirement...</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-white" />
                            <span>Send Message &amp; Request Proposal</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
