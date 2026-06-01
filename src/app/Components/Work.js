"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────
   Direction logic: column position decides
   col 0 → from left | col 1 → from top | col 2 → from right
   ───────────────────────────────────────── */
function getDirection(index, totalCols) {
  if (totalCols === 1) return "top";
  if (totalCols === 2) return index % 2 === 0 ? "left" : "right";
  const col = index % 3;
  return col === 0 ? "left" : col === 1 ? "top" : "right";
}

function hiddenTransform(dir) {
  if (dir === "left")  return "translateX(-70px) scale(0.96)";
  if (dir === "right") return "translateX(70px) scale(0.96)";
  return "translateY(-60px) scale(0.96)";             // top
}

/* ─────────────────────────────────────────
   Single card — has its own IO so it
   hides & re-animates every scroll cycle
   ───────────────────────────────────────── */
const ProjectCard = ({ p, index, totalCols }) => {
  const ref  = useRef(null);
  const [vis, setVis] = useState(false);
  const dir  = getDirection(index, totalCols);
  const delay = `${index * 0.07}s`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setVis(e.isIntersecting),   // toggle on every scroll
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const grad = `linear-gradient(135deg, ${p.from}, ${p.via}, ${p.to})`;
  const statGrad = {
    background: grad,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  };

  return (
    <div
      ref={ref}
      className="group relative rounded-[20px] overflow-hidden cursor-default"
      style={{
        opacity:    vis ? 1 : 0,
        transform:  vis ? "translate(0,0) scale(1)" : hiddenTransform(dir),
        transitionProperty: "opacity, transform, box-shadow",
        transitionDuration: "0.7s",
        transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
        transitionDelay: vis ? delay : "0s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform  = "translateY(-7px) scale(1.015)";
        e.currentTarget.style.boxShadow  = "0 28px 65px rgba(0,0,0,0.65)";
        e.currentTarget.style.transitionDelay = "0s";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform  = "translate(0,0) scale(1)";
        e.currentTarget.style.boxShadow  = "none";
      }}
    >
      {/* Gradient border */}
      <div className="absolute inset-0" style={{ background: grad }} />

      {/* Hover shine */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[20px]"
        style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 55%)" }}
      />

      {/* Dark inner body */}
      <div
        className="relative z-10 flex flex-col gap-3.5 h-full transition-colors duration-300"
        style={{ background: "rgba(6,6,15,0.80)", margin: "1.5px", borderRadius: "19px", padding: "24px" }}
      >
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0
                       border border-white/[0.08] bg-white/[0.05]
                       group-hover:scale-[1.13] group-hover:rotate-[-5deg]
                       transition-transform duration-[400ms] ease-[cubic-bezier(.34,1.56,.64,1)]"
          >
            {p.icon}
          </div>

          <div className="flex flex-col flex-1 gap-0.5">
            <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/30 group-hover:text-white/50 transition-colors duration-300">
              {p.category}
            </span>
            {p.featured && (
              <span
                className="inline-block px-2 py-0.5 rounded text-[8px] font-black font-mono uppercase tracking-widest text-white mt-0.5 w-fit"
                style={{ background: grad, animation: "flagshine 3s ease-in-out infinite" }}
              >
                Flagship
              </span>
            )}
          </div>

          <span className="px-2.5 py-1 rounded-lg border border-white/[0.08] bg-white/[0.03] font-mono text-[9px] uppercase tracking-wider text-white/35 group-hover:text-white/65 group-hover:border-white/20 transition-all duration-300 whitespace-nowrap">
            {p.badge}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-[15px] font-black text-white/88 leading-snug tracking-tight group-hover:text-white transition-colors duration-300"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {p.title}
        </h3>

        {/* Description */}
        <p className="text-[13px] text-white/35 leading-[1.75] font-light flex-1 group-hover:text-white/48 transition-colors duration-300">
          {p.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map((tag) => {
            const c = TAG_COLORS[tag] || "#888";
            return (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full font-mono text-[10px] border tracking-wide hover:scale-[1.08] hover:brightness-125 transition-transform duration-200 cursor-default"
                style={{ color: c, borderColor: `${c}33`, background: `${c}12` }}
              >
                {tag}
              </span>
            );
          })}
        </div>

        <div className="h-px bg-white/[0.06] group-hover:bg-white/[0.13] transition-colors duration-300" />

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex gap-5">
            {[p.stat1, p.stat2].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-[17px] font-black leading-none group-hover:[letter-spacing:.02em] transition-all duration-300" style={statGrad}>
                  {s.value}
                </span>
                <span className="font-mono text-[9px] tracking-widest uppercase text-white/28 mt-1">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex gap-1.5">
            {p.githubUrl && (
              <a href={p.githubUrl}
                className="w-8 h-8 rounded-[10px] border border-white/[0.08] bg-white/[0.04] flex items-center justify-center text-white/40 text-sm hover:text-white hover:bg-white/12 hover:border-white/22 hover:scale-[1.16] transition-all duration-200 ease-[cubic-bezier(.34,1.56,.64,1)]"
                title="Source Code">⌥</a>
            )}
            {p.liveUrl && (
              <a href={p.liveUrl}
                className="w-8 h-8 rounded-[10px] border border-white/[0.08] bg-white/[0.04] flex items-center justify-center text-white/40 text-sm hover:text-white hover:bg-white/12 hover:border-white/22 hover:scale-[1.16] transition-all duration-200 ease-[cubic-bezier(.34,1.56,.64,1)]"
                title="Live Preview">↗</a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────
   Header item that also re-animates on scroll
   ───────────────────────────────────────── */
const useScrollVis = (threshold = 0.1) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, vis];
};

/* ─────────────────────────────────────────
   Data
   ───────────────────────────────────────── */
const projects = [
  { id:1, title:"Digital Bazar (E-Commerce App)", category:"Mobile App", desc:"Premium cross-platform e-commerce mobile app with advanced state management, secure payment gateway, and native smooth scrolling.", tags:["Flutter","Dart","REST API","Stripe"], from:"#00ffc2", via:"#0ea5e9", to:"#818cf8", icon:"🛍️", stat1:{label:"Platform",value:"Android/iOS"}, stat2:{label:"UX",value:"Fluid"}, featured:true, badge:"Live App", liveUrl:"#", githubUrl:"#" },
  { id:2, title:"Digital Bazar Web Platform", category:"Website", desc:"High-performance companion e-commerce web platform with analytics dashboard and comprehensive stock handling.", tags:["Next.js","React","Tailwind","Node.js"], from:"#38bdf8", via:"#818cf8", to:"#f472b6", icon:"🌐", stat1:{label:"SEO",value:"99%"}, stat2:{label:"Speed",value:"Blazing"}, featured:true, badge:"Live Web", liveUrl:"#", githubUrl:"#" },
  { id:3, title:"Imani Zindegi", category:"Mobile App", desc:"Islamic lifestyle app on Google Play featuring Dua, dhikr, prayer times, and Qibla direction with clean UI.", tags:["Flutter","Dart","Firebase","AdMob"], from:"#10d9b0", via:"#059669", to:"#047857", icon:"🕌", stat1:{label:"Downloads",value:"5k+"}, stat2:{label:"Rating",value:"4.7★"}, featured:false, badge:"Play Store", liveUrl:"#", githubUrl:"#" },
  { id:4, title:"App #2 — Beta", category:"Mobile App", desc:"Structural hybrid application under closed testing with active QA and dynamic server pipeline workflows.", tags:["Flutter","Firebase","REST API"], from:"#38bdf8", via:"#2563eb", to:"#1d4ed8", icon:"🚀", stat1:{label:"Status",value:"Beta"}, stat2:{label:"Testing",value:"Closed"}, featured:false, badge:"Testing", liveUrl:null, githubUrl:"#" },
  { id:5, title:"App #3 — Beta", category:"Mobile App", desc:"Feature-rich cross-platform productivity workspace in launch-ready testing with distributed backend sync.", tags:["Flutter","Dart","Supabase"], from:"#a78bfa", via:"#7c3aed", to:"#4f46e5", icon:"⚡", stat1:{label:"Status",value:"Beta"}, stat2:{label:"Build",value:"RC1"}, featured:false, badge:"Testing", liveUrl:null, githubUrl:"#" },
  { id:6, title:"Madrasah Management System", category:"Web Software", desc:"Full ERP for student enrollment, real-time attendance monitoring, academic logging, and staff payroll.", tags:["Laravel","MySQL","Bootstrap","jQuery"], from:"#4ade80", via:"#10b981", to:"#06b6d4", icon:"🏫", stat1:{label:"Modules",value:"12+"}, stat2:{label:"Schools",value:"Active"}, featured:false, badge:"Live", liveUrl:"#", githubUrl:null },
  { id:7, title:"Tailors Management System", category:"Web Software", desc:"POS and CRM for modern retail — order tracking, measurement logs, and automated delivery grids.", tags:["React","Node.js","MongoDB","Express"], from:"#fb923c", via:"#f97316", to:"#f43f5e", icon:"✂️", stat1:{label:"Orders",value:"Track"}, stat2:{label:"Type",value:"POS"}, featured:false, badge:"Live", liveUrl:"#", githubUrl:null },
  { id:8, title:"Boyan.jb", category:"Website", desc:"Islamic content broadcasting platform with multi-threaded audio streams and dynamic responsive grids.", tags:["Next.js","Tailwind","Supabase"], from:"#f472b6", via:"#c026d3", to:"#7c3aed", icon:"🎙️", stat1:{label:"Content",value:"Rich"}, stat2:{label:"Platform",value:"Web"}, featured:false, badge:"Live", liveUrl:"#", githubUrl:null },
  { id:9, title:"E-Commerce Platform", category:"Website", desc:"Modular consumer storefront with global stock management, interactive cart engine, and admin panels.", tags:["Laravel","MySQL","Vue.js","Stripe"], from:"#fbbf24", via:"#f59e0b", to:"#d97706", icon:"🛒", stat1:{label:"Products",value:"100+"}, stat2:{label:"Type",value:"B2C"}, featured:false, badge:"Live", liveUrl:"#", githubUrl:null },
];

const TAG_COLORS = {
  Flutter:"#10d9b0", Dart:"#06b6d4", Firebase:"#fb923c", React:"#38bdf8",
  Laravel:"#ef4444", "Node.js":"#4ade80", MySQL:"#f59e0b", MongoDB:"#22c55e",
  "Next.js":"#818cf8", Tailwind:"#38bdf8", Supabase:"#3ecf8e", Bootstrap:"#7c3aed",
  jQuery:"#60a5fa", Express:"#6ee7b7", Stripe:"#6366f1", "REST API":"#a78bfa",
  AdMob:"#f59e0b", "Vue.js":"#42d392",
};

const FILTERS = ["All", "Mobile App", "Web Software", "Website"];

/* ─────────────────────────────────────────
   Main section
   ───────────────────────────────────────── */
export default function Work() {
  const [hdRef, hdVis]   = useScrollVis(0.1);
  const [activeFilter, setActiveFilter] = useState("All");
  const [animating, setAnimating]       = useState(false);
  const [cols, setCols]                 = useState(3);

  /* track column count for direction logic */
  useEffect(() => {
    const update = () => setCols(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const handleFilter = useCallback((f) => {
    if (f === activeFilter || animating) return;
    setAnimating(true);
    setTimeout(() => { setActiveFilter(f); setAnimating(false); }, 200);
  }, [activeFilter, animating]);

  const hdT = (show, extraDelay = 0) => ({
    opacity:   show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(22px)",
    transition: `opacity .75s ${extraDelay}s ease, transform .75s ${extraDelay}s ease`,
  });

  return (
    <section
      id="work"
      className="relative bg-[#06060f] py-24 px-6 overflow-hidden select-none"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Keyframes */}
      <style>{`
        @keyframes gfloat  { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-20px)} }
        @keyframes flagshine{ 0%,100%{filter:brightness(1)} 50%{filter:brightness(1.28)} }
        @keyframes pdot    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.75)} }
      `}</style>

      {/* Floating glows */}
      <div className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background:"radial-gradient(circle,rgba(99,73,220,.11) 0%,transparent 70%)", animation:"gfloat 8s ease-in-out infinite" }} />
      <div className="absolute -bottom-[10%] -right-[10%] w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background:"radial-gradient(circle,rgba(14,165,233,.08) 0%,transparent 70%)", animation:"gfloat 10s ease-in-out infinite reverse" }} />

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* ── Header (re-animates every scroll) ── */}
        <div ref={hdRef} className="flex flex-col items-center text-center gap-2 mb-14">

          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00ffc2]/15 bg-[#00ffc2]/[0.04]"
            style={hdT(hdVis, 0)}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ffc2]" style={{ animation:"pdot 2s ease-in-out infinite" }} />
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/50">Selected Portfolios</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight italic mt-1"
            style={{ fontFamily:"'Syne', sans-serif", ...hdT(hdVis, 0.15) }}>
            What I Have Built
          </h2>

          {/* Animated underline */}
          <div className="h-0.5 bg-gradient-to-r from-[#00ffc2] via-[#38bdf8] to-[#818cf8] mt-2"
            style={{ width: hdVis ? "56px" : "0px", transition:"width .9s .35s cubic-bezier(.23,1,.32,1)" }} />

          {/* Subtitle */}
          <p className="text-white/35 text-[14px] md:text-[15px] max-w-sm mt-2 leading-relaxed font-light"
            style={hdT(hdVis, 0.5)}>
            From modern mobile interfaces to full-scale enterprise web platforms.
          </p>
        </div>

        {/* ── Filter bar ── */}
        <div className="flex justify-center mb-14" style={hdT(hdVis, 0.65)}>
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 border border-white/[0.06] rounded-xl bg-white/[0.02]">
            {FILTERS.map((f) => {
              const isOn = activeFilter === f;
              return (
                <button key={f} onClick={() => handleFilter(f)}
                  className={`px-4 py-2 rounded-[10px] text-[12px] font-medium tracking-wide flex items-center gap-2 border transition-all duration-250
                    ${isOn ? "bg-[#00ffc2]/[0.08] border-[#00ffc2]/25 text-[#00ffc2]" : "border-transparent text-white/40 hover:text-white/70"}`}>
                  {f}
                  {isOn && (
                    <span className="px-1.5 py-0.5 rounded bg-[#00ffc2]/10 border border-[#00ffc2]/20 font-mono text-[9px] text-[#00ffc2]">
                      {filtered.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Cards grid ── */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          style={{
            opacity:   animating ? 0 : 1,
            transform: animating ? "translateY(10px)" : "translateY(0)",
            transition:"opacity .2s ease, transform .2s ease",
          }}
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} p={project} index={i} totalCols={cols} />
          ))}
        </div>
      </div>
    </section>
  );
}