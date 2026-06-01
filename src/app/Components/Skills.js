"use client";

import { useState, useEffect, useRef } from "react";

// ── যতবার স্ক্রল করবেন ততবার অ্যানিমেশন ট্রিগার করার কাস্টম হুক ──
const useRepeatedInView = (threshold = 0.1) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        // e.isIntersecting ট্রু হলে ট্রু হবে, স্ক্রিন থেকে চলে গেলে আবার ফলস (রিসেট) হবে
        setInView(e.isIntersecting);
      }, 
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
};

const techCategories = [
  {
    label: "Mobile",
    icon: "📱",
    colorClass: "text-[#06e6d2]",
    bgClass: "bg-[#06e6d2]",
    borderClass: "border-[#06e6d2]/30",
    techs: [
      { name: "Flutter", level: 90, icon: "🦋", desc: "Cross-platform UI toolkit" },
      { name: "Dart", level: 88, icon: "🎯", desc: "Flutter's core language" },
    ],
  },
  {
    label: "Frontend",
    icon: "⚛️",
    colorClass: "text-[#38bdf8]",
    bgClass: "bg-[#38bdf8]",
    borderClass: "border-[#38bdf8]/30",
    techs: [
      { name: "Next.js", level: 85, icon: "▲", desc: "React Framework for Production" },
      { name: "React", level: 82, icon: "⚛️", desc: "UI component library" },
    ],
  },
  {
    label: "Backend",
    icon: "🖥️",
    colorClass: "text-[#4ade80]",
    bgClass: "bg-[#4ade80]",
    borderClass: "border-[#4ade80]/30",
    techs: [
      { name: "Laravel", level: 78, icon: "🔴", desc: "PHP backend framework" },
      { name: "Node.js", level: 75, icon: "🟢", desc: "JS runtime framework" },
    ],
  },
  {
    label: "Database",
    icon: "🗄️",
    colorClass: "text-[#fb923c]",
    bgClass: "bg-[#fb923c]",
    borderClass: "border-[#fb923c]/30",
    techs: [
      { name: "MySQL", level: 80, icon: "🐬", desc: "Relational database" },
      { name: "MongoDB", level: 72, icon: "🍃", desc: "NoSQL document DB" },
      { name: "Firebase", level: 80, icon: "🔥", desc: "Realtime BaaS" },
    ],
  },
  {
    label: "Tools",
    icon: "🛠️",
    colorClass: "text-[#a78bfa]",
    bgClass: "bg-[#a78bfa]",
    borderClass: "border-[#a78bfa]/30",
    techs: [
      { name: "Git & GitHub", level: 85, icon: "🐙", desc: "Version control" },
      { name: "Figma", level: 78, icon: "🎨", desc: "UI/UX design tool" },
      { name: "REST API", level: 82, icon: "🔗", desc: "API integration" },
    ],
  },
];

const allSkills = [
  { name: "Flutter", level: 90, icon: "🦋", color: "#06e6d2" },
  { name: "Dart", level: 88, icon: "🎯", color: "#06b6d4" },
  { name: "Next.js", level: 85, icon: "▲", color: "#f8fafc" },
  { name: "React", level: 82, icon: "⚛️", color: "#38bdf8" },
  { name: "Laravel", level: 78, icon: "🔴", color: "#ef4444" },
  { name: "Node.js", level: 75, icon: "🟢", color: "#4ade80" },
  { name: "Firebase", level: 80, icon: "🔥", color: "#fb923c" },
  { name: "MySQL", level: 80, icon: "🐬", color: "#f59e0b" },
  { name: "MongoDB", level: 72, icon: "🍃", color: "#22c55e" },
  { name: "REST API", level: 82, icon: "🔗", color: "#818cf8" },
];

// ── Skill Bar Component with Shimmer Reset Animation ──
const SkillBar = ({ name, level, icon, color, delay, inView }) => (
  <div 
    className="flex flex-col gap-2 transition-all duration-700 ease-out"
    style={{ 
      transitionDelay: inView ? `${delay}s` : "0s",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(10px)"
    }}
  >
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        <span className="text-sm">{icon}</span>
        <span className="text-sm font-medium text-slate-300 tracking-wide">{name}</span>
      </div>
      <span className="font-mono text-xs font-bold" style={{ color: color }}>{level}%</span>
    </div>
    
    <div className="h-2 w-full bg-slate-950/80 rounded-full overflow-hidden border border-slate-900/60 relative">
      <div 
        className="h-full rounded-full transition-all duration-[1.5s] ease-out relative overflow-hidden"
        style={{ 
          background: `linear-gradient(90deg, ${color}cc, ${color})`,
          boxShadow: `0 0 12px ${color}33`,
          width: inView ? `${level}%` : "0%",
          transitionDelay: inView ? `${delay + 0.1}s` : "0s"
        }}
      >
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)] animate-[shimmer_2.5s_infinite_linear] bg-[length:200%_100%]" />
      </div>
    </div>
  </div>
);

// ── Tech Card Component ──
const TechCard = ({ name, level, icon, desc, color, delay, inView }) => (
  <div 
    className="p-4 bg-slate-950/30 border rounded-xl flex items-center gap-4 transition-all duration-500 group hover:-translate-y-1"
    style={{ 
      borderColor: `${color}15`,
      opacity: inView ? 1 : 0,
      transform: inView ? "scale(1) translateY(0)" : "scale(0.95) translateY(12px)",
      transitionDelay: inView ? `${delay}s` : "0s"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = `${color}44`;
      e.currentTarget.style.backgroundColor = `${color}06`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = `${color}15`;
      e.currentTarget.style.backgroundColor = "transparent";
    }}
  >
    <div 
      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg border"
      style={{ backgroundColor: `${color}0a`, borderColor: `${color}20` }}
    >
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors duration-200">{name}</div>
      <div className="text-[11px] text-slate-500 truncate tracking-wide">{desc}</div>
    </div>
    
    <div className="relative w-9 h-9 flex items-center justify-center flex-shrink-0">
      <svg width="36" height="36" viewBox="0 0 32 32" className="absolute transform -rotate-90">
        <circle cx="16" cy="16" r="13" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="2" />
        <circle 
          cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"
          strokeDasharray={inView ? `${(level / 100) * 81.68} 81.68` : `0 81.68`}
          className="transition-all duration-[1.2s] ease-out"
        />
      </svg>
      <span className="font-mono text-[9px] font-bold" style={{ color: color }}>{level}</span>
    </div>
  </div>
);

export default function Skills() {
  const [sectionRef, sectionInView] = useRepeatedInView(0.04);
  const [barsRef, barsInView] = useRepeatedInView(0.06);
  const [cardsRef, cardsInView] = useRepeatedInView(0.04);
  const [activeTab, setActiveTab] = useState(0);

  const cat = techCategories[activeTab];

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>

      <section 
        id="skills" 
        ref={sectionRef} 
        className="relative bg-[#080612] py-24 px-4 border-b border-slate-900/60 overflow-hidden select-none"
      >
        <div className="absolute top-[15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#06e6d2]/5 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[15%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#38bdf8]/5 blur-[130px] pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10">

          {/* ── Section Header (Fade Up + Repeated Mode) ── */}
          <div className={`flex flex-col items-center text-center gap-2 mb-20 transition-all duration-1000 ease-out ${sectionInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#06e6d2]/5 border border-[#06e6d2]/15 rounded-full backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#06e6d2] shadow-[0_0_8px_#06e6d2] animate-pulse" />
              <span className="font-mono text-[10px] text-[#06e6d2] tracking-widest uppercase">Skills & Expertise</span>
            </div>
            <h2 
              className="text-4xl md:text-5xl font-black text-white tracking-tight italic mt-2"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Tools & Technologies
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-[#06e6d2] to-[#38bdf8] mt-3" />
          </div>

          {/* ── Dashboard Stats/Bars Layout (Dual Fluid Repeated Mode) ── */}
          <div className="flex flex-col lg:flex-row gap-8 mb-20 items-start">

            {/* ⬇️ LEFT BOARD: Bottom-to-Top with Tilt Spin (নিচ থেকে উপরে উঠে সামান্য সোজা হবে) */}
            <div 
              ref={barsRef} 
              className={`w-full lg:flex-[1.2] p-6 md:p-8 bg-slate-950/20 border border-slate-900/60 rounded-2xl shadow-2xl transition-all duration-1000 cubic-bezier(0.16,1,0.3,1) ${
                barsInView 
                  ? 'opacity-100 translate-y-0 rotate-0' 
                  : 'opacity-0 translate-y-24 rotate-[-1.5deg]'
              }`}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-[#06e6d2]/5 border border-[#06e6d2]/15 flex items-center justify-center text-lg">📊</div>
                <div>
                  <h3 className="text-base font-bold text-white">Proficiency Metrics</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Overall confidence & technical parameters</p>
                </div>
              </div>

              <div className="flex flex-col gap-5">
                {allSkills.map((s, i) => (
                  <SkillBar key={s.name} {...s} delay={i * 0.04} inView={barsInView} />
                ))}
              </div>
            </div>

            {/* ⬆️ RIGHT BOARD: Top-to-Bottom with 3D Flip Entry (উপর থেকে নিচে নেমে থ্রিডি ফ্লিপ করে লক হবে) */}
            <div 
              className={`w-full lg:flex-[0.8] p-8 bg-slate-950/20 border border-slate-900/60 rounded-2xl shadow-2xl flex flex-col items-center gap-8 transition-all duration-1000 cubic-bezier(0.16,1,0.3,1) ${
                barsInView 
                  ? 'opacity-100 translate-y-0 [transform:rotateX(0deg)]' 
                  : 'opacity-0 -translate-y-24 [transform:rotateX(20deg)]'
              }`}
              style={{ transformPerspective: "1000px" }}
            >
              {/* Radar Assemblies */}
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg width="180" height="180" viewBox="0 0 180 180" className="absolute animate-[spin_25s_linear_infinite]">
                  <circle cx="90" cy="90" r="84" fill="none" stroke="rgba(6,230,210,0.05)" strokeWidth="1" strokeDasharray="6 12" />
                  {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                    <circle key={i} cx={90 + 84 * Math.cos((deg * Math.PI) / 180)} cy={90 + 84 * Math.sin((deg * Math.PI) / 180)} r="3" fill="#06e6d2" className="opacity-60" />
                  ))}
                </svg>
                <svg width="180" height="180" viewBox="0 0 180 180" className="absolute animate-[spin_15s_linear_infinite_reverse]">
                  <circle cx="90" cy="90" r="66" fill="none" stroke="rgba(56,189,248,0.06)" strokeWidth="1" strokeDasharray="4 8" />
                </svg>

                <svg width="180" height="180" viewBox="0 0 180 180" className="absolute transform -rotate-90">
                  <circle cx="90" cy="90" r="75" fill="none" stroke="rgba(255,255,255,0.01)" strokeWidth="5" />
                  <circle cx="90" cy="90" r="75" fill="none" stroke="#06e6d2" strokeWidth="5" strokeLinecap="round" strokeDasharray={barsInView ? `${0.90 * 2 * Math.PI * 75} ${2 * Math.PI * 75}` : `0 ${2 * Math.PI * 75}`} className="transition-all duration-1000" />
                  <circle cx="90" cy="90" r="58" fill="none" stroke="rgba(255,255,255,0.01)" strokeWidth="5" />
                  <circle cx="90" cy="90" r="58" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" strokeDasharray={barsInView ? `${0.85 * 2 * Math.PI * 58} ${2 * Math.PI * 58}` : `0 ${2 * Math.PI * 58}`} className="transition-all duration-1000" />
                  <circle cx="90" cy="90" r="42" fill="none" stroke="rgba(255,255,255,0.01)" strokeWidth="5" />
                  <circle cx="90" cy="90" r="42" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" strokeDasharray={barsInView ? `${0.78 * 2 * Math.PI * 42} ${2 * Math.PI * 42}` : `0 ${2 * Math.PI * 42}`} className="transition-all duration-1000" />
                </svg>

                <div className="absolute text-center select-none">
                  <div className="text-3xl font-black text-white tracking-tighter leading-none">10+</div>
                  <div className="font-mono text-[9px] text-[#06e6d2] tracking-widest mt-1.5 font-bold uppercase">Core Tech</div>
                </div>
              </div>

              {/* Data Summary Rows */}
              <div className="flex flex-col gap-3 w-full border-t border-slate-900/60 pt-6">
                {[
                  { label: "Flutter / Mobile System", color: "#06e6d2", pct: "90%" },
                  { label: "Next.js / React Architecture", color: "#38bdf8", pct: "85%" },
                  { label: "Laravel Backend Engine", color: "#ef4444", pct: "78%" },
                ].map(({ label, color, pct }) => (
                  <div key={label} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
                      <span className="text-slate-400">{label}</span>
                    </div>
                    <span className="font-mono font-bold" style={{ color: color }}>{pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Filter Grid Assembly (Fade Up Repeated Nodes) ── */}
          <div ref={cardsRef} className="w-full">
            <div className={`flex flex-col sm:flex-row items-center justify-between gap-6 mb-8 transition-all duration-1000 ease-out ${cardsInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'}`}>
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-white font-sans">Stack Categorization</h3>
                <p className="text-xs text-slate-500 mt-0.5">Explore modular skill nodes by workspace layers</p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-1 bg-slate-950/80 p-1 border border-slate-900 rounded-xl backdrop-blur-md">
                {techCategories.map((tabCat, i) => (
                  <button
                    key={tabCat.label}
                    onClick={() => setActiveTab(i)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold font-sans tracking-wide flex items-center gap-2 transition-all duration-300 border ${activeTab === i ? 'bg-slate-900 text-white border-slate-800 shadow-md' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
                  >
                    <span>{tabCat.icon}</span>
                    {tabCat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-slate-950/10 border border-slate-900/60 rounded-2xl shadow-inner">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.techs.map((tech, i) => (
                  <TechCard key={tech.name} {...tech} color={allSkills.find(s => s.name === tech.name)?.color || "#a78bfa"} delay={i * 0.04} inView={cardsInView} />
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}