"use client";

import React, { useState, useEffect } from "react";

const roles = [
  "Flutter Developer",
  "Full Stack Developer",
  "Web Developer",
  "App Developer",
  "UI/UX Enthusiast",
];

// টাইপিং অ্যানিমেশন হুক
function useTypingAnimation(words, typingSpeed = 80, deletingSpeed = 45, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    const word = words[wordIndex % words.length];
    let timeout;
    if (phase === "typing") {
      if (display.length < word.length) {
        timeout = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), typingSpeed);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pause);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 200);
    } else if (phase === "deleting") {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), deletingSpeed);
      } else {
        setWordIndex((i) => i + 1);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [display, phase, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return display;
}

export default function Hero() {
  const typedRole = useTypingAnimation(roles);

  // আপনার ছবি যোগ করতে চাইলে এটিকে true করে public ফোল্ডারের ইমেজ পাথ দিন (যেমন: "/reduwan.jpg")
  const hasImage = false;
  const imageSrc = "/reduwan.jpg";

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-[#080612] overflow-hidden pt-28 pb-16 px-4">
      
      {/* ব্যাকগ্রাউন্ড গ্লো ইফেক্টস */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none select-none" />
      
      {/* নিখুঁত ও গোছানো কন্টেইনার (এটি হিজিবিজি হওয়া রোধ করবে) */}
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* বাম পাশ: গোছানো টেক্সট কন্টেন্ট (৬ কলাম) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
            
            {/* ওপেন টু ওয়ার্ক স্ট্যাটাস */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
              <span className="font-mono text-[10px] text-violet-300 tracking-widest uppercase">Available For Work</span>
            </div>

            {/* মেইন হেডলাইন */}
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-violet-400 tracking-wider uppercase">Hi, my name is</span>
              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
                Reduwan <br />
                <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
                  Ahmed
                </span>
              </h1>
            </div>

            {/* টার্মিনাল স্টাইল টাইপিং বক্স */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-slate-950/80 border border-slate-900 rounded-xl backdrop-blur-md max-w-full overflow-hidden">
              <span className="font-mono text-xs text-slate-500 select-none">const role =</span>
              <div className="text-sm sm:text-base font-bold text-white flex items-center font-mono">
                <span className="text-violet-400">"</span>
                <span className="text-slate-200 px-0.5">{typedRole}</span>
                <span className="inline-block w-[2px] h-[1.1em] bg-violet-400 ml-0.5 animate-pulse shadow-[0_0_8px_#a78bfa]" />
                <span className="text-violet-400">"</span>
              </div>
            </div>

            {/* নিখুঁত বিবরণ */}
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
              একজন প্রফেশনাল <span className="text-violet-400 font-semibold">Flutter Developer</span> এবং <span className="text-blue-400 font-semibold">Full Stack Developer</span> হিসেবে আমি ফ্লুইড মোবাইল অ্যাপ এবং শক্তিশালী, স্কেলেবল ওয়েব অ্যাপ্লিকেশন তৈরি করি। ফ্রন্টএন্ডে Next.js এবং ব্যাকএন্ডে Laravel ব্যবহার করে আইডিয়াকে বাস্তবে রূপান্তর করাই আমার মূল কাজ।
            </p>

            {/* স্কিল ব্যাজসমূহ */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 max-w-xl">
              <span className="px-3 py-1.5 bg-violet-500/5 border border-violet-500/10 rounded-lg font-mono text-xs text-violet-300">📱 Flutter & Dart</span>
              <span className="px-3 py-1.5 bg-blue-500/5 border border-blue-500/10 rounded-lg font-mono text-xs text-blue-300">🐘 Laravel & PHP</span>
              <span className="px-3 py-1.5 bg-indigo-500/5 border border-indigo-500/10 rounded-lg font-mono text-xs text-indigo-300">⚛️ Next.js & React</span>
              <span className="px-3 py-1.5 bg-slate-500/5 border border-slate-500/10 rounded-lg font-mono text-xs text-slate-300">🎨 Tailwind CSS</span>
            </div>

            {/* অ্যাকশন বাটনসমূহ */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-2">
              <button className="h-12 px-8 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs tracking-widest uppercase rounded-xl transition-all shadow-lg shadow-violet-600/20 active:scale-95">
                Explore Work ✦
              </button>
              <button className="h-12 px-8 border border-slate-800 bg-slate-900/40 text-slate-300 hover:text-white hover:border-slate-700 font-semibold text-xs tracking-widest uppercase rounded-xl transition-all active:scale-95">
                Get In Touch
              </button>
            </div>

            {/* স্ট্যাটস এরিয়া */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md mt-4 pt-6 border-t border-slate-900">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">2.5+</span>
                <span className="text-[10px] text-slate-500 tracking-wider uppercase font-medium">Years Exp.</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">30+</span>
                <span className="text-[10px] text-slate-500 tracking-wider uppercase font-medium">Projects</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">100%</span>
                <span className="text-[10px] text-slate-500 tracking-wider uppercase font-medium">Success</span>
              </div>
            </div>

          </div>

          {/* ডান পাশ: আপনার ছবি এবং চারপাশে ভাসমান ব্যাজ (৫ কলাম) */}
          <div className="lg:col-span-5 flex items-center justify-center relative mt-8 lg:mt-0 select-none">
            
            {/* মূল ইমেজের কন্টেইনার ফ্রেম */}
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full border border-slate-800 p-3 bg-slate-950/50 shadow-2xl animate-[pulse_6s_infinite_alternate]">
              <div className="w-full h-full rounded-full border border-violet-500/20 flex flex-col items-center justify-center bg-gradient-to-br from-violet-500/10 via-indigo-500/5 to-slate-950 overflow-hidden relative">
                
                {hasImage ? (
                  <img src={imageSrc} alt="Reduwan Ahmed" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <span className="text-7xl font-black bg-gradient-to-br from-violet-400 to-indigo-400 bg-clip-text text-transparent filter drop-shadow-md">R</span>
                    <span className="absolute bottom-6 text-[9px] font-mono tracking-widest text-slate-600 uppercase">Profile Photo</span>
                  </>
                )}
                
              </div>

              {/* 🚀 ভাসমান ব্যাজ ১: Flutter (ছবির উপরে ডানপাশে ভাসবে) */}
              <div className="absolute top-[-10px] right-[-20px] bg-slate-950/90 border border-violet-500/30 rounded-xl p-2.5 flex items-center gap-2 backdrop-blur-md shadow-xl animate-[bounce_4s_infinite]">
                <span className="text-lg">📱</span>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-none">Flutter</div>
                  <div className="text-[8px] text-violet-400 font-mono tracking-wider mt-0.5">MOBILE DEV</div>
                </div>
              </div>

              {/* 🚀 ভাসমান ব্যাজ ২: Full Stack (ছবির নিচে বামপাশে ভাসবে) */}
              <div className="absolute bottom-[-10px] left-[-20px] bg-slate-950/90 border border-blue-500/30 rounded-xl p-2.5 flex items-center gap-2 backdrop-blur-md shadow-xl animate-[bounce_5s_infinite_2s]">
                <span className="text-lg">🌐</span>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-none">Full Stack</div>
                  <div className="text-[8px] text-blue-400 font-mono tracking-wider mt-0.5">WEB & APP</div>
                </div>
              </div>

              {/* 🚀 ভাসমান ব্যাজ ৩: Laravel & PHP (ছবির ডানপাশে মাঝখানে ভাসবে) */}
              <div className="absolute top-[40%] right-[-40px] bg-slate-950/90 border border-emerald-500/30 rounded-xl p-2.5 flex items-center gap-2 backdrop-blur-md shadow-xl animate-[bounce_4.5s_infinite_1s]">
                <span className="text-lg">🟩</span>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-none">Laravel & PHP</div>
                  <div className="text-[8px] text-emerald-400 font-mono tracking-wider mt-0.5">BACKEND</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}