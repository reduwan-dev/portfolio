"use client";

import { useState, useEffect, useRef } from "react";

// ── যতবার স্ক্রল করবেন ততবার রি-অ্যানিমেট হওয়ার হুক ──
const useRepeatedInView = (threshold = 0.05) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { setInView(e.isIntersecting); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
};

export default function Contact() {
  const [headerRef, headerInView] = useRepeatedInView(0.05);
  const [contentRef, contentInView] = useRepeatedInView(0.05);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Transmission established! Reduwan will connect shortly.");
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section
      id="contact"
      style={{ fontFamily: "'Times New Roman', Times, serif" }}
      className="relative bg-[#05030b] py-28 px-4 overflow-hidden select-none"
    >
      {/* Background Cyber Glow Orbs */}
      <div className="absolute top-[20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[10%] right-[-15%] w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none animate-pulse" />

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* ── Section Header (Fade-Up) ── */}
        <div
          ref={headerRef}
          className={`flex flex-col items-center text-center gap-2 mb-20 transition-all duration-1000 ease-out ${
            headerInView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-950/80 border border-slate-900 rounded-full backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ffc2] shadow-[0_0_10px_#00ffc2] animate-ping" />
            <span className="font-mono text-[10px] text-[#00ffc2] tracking-[0.2em] uppercase font-bold">04. Contact Pipeline</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight italic mt-3">
            Let's Engineer Together
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-[#0ea5e9] via-[#00ffc2] to-[#10b981] mt-4 rounded-full shadow-[0_0_15px_rgba(0,255,194,0.4)]" />
        </div>

        {/* ── Main Layout Dual Motion ── */}
        <div 
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
        >
          
          {/* ── LEFT AREA: Cards Entry from Left ── */}
          <div
            className={`lg:col-span-5 flex flex-col gap-6 transition-all duration-1000 cubic-bezier(0.16,1,0.3,1) ${
              contentInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"
            }`}
          >
            {/* Email Card */}
            <div className="group relative p-[1px] rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-xl [perspective:1000px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9] via-transparent to-[#00ffc2] opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-[#021834] via-[#03244d] to-[#011429] p-6 rounded-[15px] z-10 flex items-center gap-5 transition-transform duration-500 group-hover:[transform:rotateY(5deg)]">
                <div className="w-14 h-14 rounded-2xl bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform">
                  ✉️
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400">Direct Message Hub</h4>
                  <p className="text-lg font-black text-white mt-1 select-all font-sans tracking-wide">your.email@example.com</p>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="group relative p-[1px] rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-xl [perspective:1000px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#10b981] via-transparent to-[#00ffc2] opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-[#022417] via-[#043321] to-[#011710] p-6 rounded-[15px] z-10 flex items-center gap-5 transition-transform duration-500 group-hover:[transform:rotateY(5deg)]">
                <div className="w-14 h-14 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/30 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform">
                  📍
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400">Base Terminal</h4>
                  <p className="text-lg font-black text-white mt-1 font-sans tracking-wide">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>

            {/* Micro Parameter Tag */}
            <div className="group relative p-6 bg-slate-950/40 border border-slate-900/80 rounded-2xl flex items-center gap-4 backdrop-blur-xl mt-auto">
              <div className="relative w-3 h-3 flex items-center justify-center">
                <span className="absolute w-full h-full rounded-full bg-[#00ffc2] animate-ping opacity-75" />
                <span className="relative w-2 h-2 rounded-full bg-[#00ffc2] shadow-[0_0_10px_#00ffc2]" />
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Encrypted secure transmission channels active
              </p>
            </div>
          </div>

          {/* ── RIGHT AREA: Form Entry from Right ── */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 cubic-bezier(0.16,1,0.3,1) ${
              contentInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
            }`}
          >
            <div className="group relative p-[1px] rounded-2xl overflow-hidden shadow-2xl">
              {/* Outer Glowing Sync Mask */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9] via-[#00ffc2] to-[#10b981] opacity-20 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Form Base Body Composite */}
              <form
                onSubmit={handleSubmit}
                className="relative bg-gradient-to-b from-[#060410] via-[#0a071a] to-[#04030a] p-8 md:p-10 rounded-[15px] z-10 flex flex-col gap-6"
              >
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-2xl font-bold text-white tracking-wide">Send Encryption Packet</h3>
                  <p className="text-xs text-slate-500 font-sans">Fill out the node parameters to open routing options.</p>
                </div>

                {/* Input Fields Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Client Identity</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-slate-950/60 border border-slate-900 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#00ffc2] focus:ring-1 focus:ring-[#00ffc2]/30 transition-all duration-300 font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Return Gateway</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-slate-950/60 border border-slate-900 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9]/30 transition-all duration-300 font-sans"
                    />
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Data Stream Payload</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter project specifications or endpoints..."
                    className="w-full bg-slate-950/60 border border-slate-900 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981]/30 transition-all duration-300 font-sans resize-none"
                  />
                </div>

                {/* Dispatch Button Component */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group/btn relative w-full p-[1px] rounded-xl overflow-hidden font-sans text-xs font-black uppercase tracking-widest text-slate-950 transition-all duration-300 active:scale-[0.99] disabled:opacity-50"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00ffc2] via-[#0ea5e9] to-[#10b981] transition-all duration-500 group-hover/btn:scale-105" />
                  <div className="relative bg-transparent py-4 text-center rounded-[11px] flex items-center justify-center gap-2 font-bold text-slate-950">
                    {isSubmitting ? (
                      <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Initialize System Dispatch</span>
                        <span className="group-hover/btn:translate-x-1 transition-transform duration-300 text-sm">↗</span>
                      </>
                    )}
                  </div>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}