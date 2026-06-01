"use client";

import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#05030b] pt-20 pb-10 px-4 overflow-hidden border-t border-white/[0.03]">
      {/* ── ১. লাক্সারি টপ গ্রেডিয়েন্ট বর্ডার স্ট্রিপ ── */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00ffc2]/50 to-transparent" />

      {/* Background Soft Glow Orbs */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-white italic tracking-tighter">
                Reduwan<span className="text-[#00ffc2]">.</span>Ahmed
              </span>
            </div>
            <p className="text-sm text-slate-500 font-sans leading-relaxed max-w-sm">
              Engineering fluid cross-platform mobile experiences and high-performance distributed web infrastructures with precision.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#0ea5e9] font-bold">System Map</h4>
            <div className="flex flex-col gap-3 text-sm">
              {["About", "Skills", "Work", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => handleScrollTo(item.toLowerCase())}
                  className="group flex items-center gap-3 text-slate-500 hover:text-white transition-all duration-300 w-max"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-800 group-hover:bg-[#00ffc2] transition-colors" />
                  {item === "Work" ? "Selected Portfolios" : item}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Tech Handles */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#00ffc2] font-bold">Development Stack</h4>
            <div className="flex flex-wrap gap-2">
              {["Flutter", "Next.js", "Laravel", "Firebase", "PostgreSQL", "AWS"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-slate-950/50 border border-white/[0.05] rounded-lg text-[10px] text-slate-400 font-mono hover:border-[#00ffc2]/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Lower Layout: Copyright & Socials ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/[0.03]">
          
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-600 order-2 sm:order-1 text-center sm:text-left">
            © {currentYear} Reduwan Ahmed. All rights reserved.
          </div>

          <div className="flex items-center gap-6 order-1 sm:order-2">
            {[
              { icon: "⌥", name: "GitHub", url: "https://github.com" },
              { icon: "💼", name: "LinkedIn", url: "https://linkedin.com" },
              { icon: "🌐", name: "Facebook", url: "https://facebook.com" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-950 border border-white/[0.05] flex items-center justify-center text-slate-400 hover:text-white hover:border-[#00ffc2]/30 hover:bg-[#00ffc2]/5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,194,0.1)]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}