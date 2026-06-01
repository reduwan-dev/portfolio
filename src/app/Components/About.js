"use client";

import React, { useEffect, useRef, useState } from "react";

const coreServices = [
  {
    icon: "📱",
    title: "Mobile App Development",
    desc: "High-performance, fluid native applications for Android & iOS built with Flutter & Dart — pixel-perfect, every time.",
    tags: "Flutter · Dart · iOS · Android",
    tagColor: "green",
  },
  {
    icon: "🌐",
    title: "Full Stack Web Solutions",
    desc: "Complete, secure, and scalable web systems — Next.js & React on the front, robust Laravel & PHP on the back.",
    tags: "Next.js · React · Laravel · PHP",
    tagColor: "blue",
  },
  {
    icon: "⚙️",
    title: "API & Database Architecture",
    desc: "Optimized MySQL databases and highly secure RESTful APIs designed for seamless, reliable data flow at scale.",
    tags: "REST API · MySQL · Architecture",
    tagColor: "violet",
  },
];

const tagColorMap = {
  green: {
    base: "border-white/[0.07] bg-white/[0.04] text-white/30",
    hover: "group-hover:border-[#00ffc2]/20 group-hover:bg-[#00ffc2]/5 group-hover:text-[#00ffc2]",
    dot: "bg-[#00ffc2]",
  },
  blue: {
    base: "border-white/[0.07] bg-white/[0.04] text-white/30",
    hover: "group-hover:border-sky-400/20 group-hover:bg-sky-400/5 group-hover:text-sky-400",
    dot: "bg-sky-400",
  },
  violet: {
    base: "border-white/[0.07] bg-white/[0.04] text-white/30",
    hover: "group-hover:border-violet-400/20 group-hover:bg-violet-400/5 group-hover:text-violet-400",
    dot: "bg-violet-400",
  },
};

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#06060f] py-24 px-6 overflow-hidden select-none"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Ambient glows */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-24 w-[380px] h-[380px] rounded-full bg-sky-500/6 blur-[100px] pointer-events-none" />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#00ffc2]" />
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#00ffc2] uppercase font-medium">
              01 · About Me
            </span>
          </div>
          <h2
            className="text-[clamp(38px,6vw,64px)] font-black leading-[1.05] tracking-tight text-white"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            My Background
            <br />
            &amp;{" "}
            <em
              className="italic"
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(255,255,255,0.28)",
              }}
            >
              Expertise
            </em>
          </h2>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — bio */}
          <div
            className={`flex flex-col gap-5 transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <p className="text-[11px] font-medium tracking-[0.15em] text-white/30 uppercase">
              Who I am
            </p>
            <p className="text-[15px] leading-[1.85] text-white/45 font-light">
              Hello — I&apos;m{" "}
              <span className="font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Reduwan Ahmed
              </span>
              , a software engineer driven by a deep-rooted passion for crafting seamless digital products. I believe great software isn&apos;t just clean code — it&apos;s about solving complex user problems with elegance.
            </p>
            <div className="w-10 h-px bg-white/10" />
            <p className="text-[15px] leading-[1.85] text-white/45 font-light">
              In the mobile world,{" "}
              <span className="font-medium text-[#00ffc2]">Flutter &amp; Dart</span> are my tools
              for building cross-platform apps with native-grade fluidity. On the web, I engineer
              full systems using{" "}
              <span className="font-medium text-sky-400">Next.js &amp; React</span>, backed by{" "}
              <span className="font-medium text-violet-400">Laravel &amp; PHP</span>.
            </p>
            <p className="text-[15px] leading-[1.85] text-white/45 font-light">
              Clean, reusable code and a constant drive to explore modern technologies are the pillars
              of how I build.
            </p>

            {/* Stats bar */}
            <div className="grid grid-cols-3 divide-x divide-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden mt-2">
              {[
                { num: "3+", label: "Years exp." },
                { num: "30+", label: "Projects" },
                { num: "5★", label: "Rating" },
              ].map((s) => (
                <div key={s.label} className="py-5 text-center bg-white/[0.02]">
                  <span
                    className="block text-[26px] font-black text-white leading-none"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {s.num}
                  </span>
                  <span className="block text-[11px] text-white/30 mt-1.5 tracking-wide">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — service cards */}
          <div
            className={`flex flex-col gap-3.5 transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {coreServices.map((service) => {
              const tc = tagColorMap[service.tagColor];
              return (
                <div
                  key={service.title}
                  className="group relative bg-white/[0.025] border border-white/[0.06] rounded-2xl p-6
                             hover:border-[#00ffc2]/20 hover:-translate-y-[3px]
                             transition-all duration-300 cursor-default overflow-hidden"
                >
                  {/* Hover wash */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl bg-gradient-to-br from-[#00ffc2]/[0.04] to-transparent" />

                  <div className="flex items-start gap-4 relative z-10">
                    <div
                      className="w-11 h-11 rounded-xl bg-white/5 border border-white/[0.07] flex items-center
                                 justify-center text-xl flex-shrink-0
                                 group-hover:bg-[#00ffc2]/8 group-hover:border-[#00ffc2]/20
                                 transition-all duration-300"
                    >
                      {service.icon}
                    </div>
                    <div>
                      <h4
                        className="text-[15px] font-bold text-white/85 mb-1.5 leading-snug
                                   group-hover:text-white transition-colors duration-300"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        {service.title}
                      </h4>
                      <p className="text-[13px] text-white/35 leading-[1.75] font-light">
                        {service.desc}
                      </p>
                      <div
                        className={`inline-flex items-center gap-1.5 mt-3.5 px-2.5 py-1 rounded-full
                                    border text-[11px] tracking-wide font-normal
                                    transition-all duration-300
                                    ${tc.base} ${tc.hover}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${tc.dot}`} />
                        {service.tags}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}