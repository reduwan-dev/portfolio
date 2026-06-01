"use client";

import { useState, useEffect, useRef } from 'react';

const links = ['Home', 'About', 'Skills', 'Work', 'Contact'];

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const Navbar = () => {
  const [active, setActive] = useState('Home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const linksRef = useRef([]);
  const navLinksRef = useRef(null);

  /* ── scroll spy + scroll state ── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      for (const link of [...links].reverse()) {
        const el = document.getElementById(link.toLowerCase());
        if (el && el.getBoundingClientRect().top <= 140) {
          setActive(link);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── sliding indicator under active link ── */
  useEffect(() => {
    const idx = links.indexOf(active);
    const el = linksRef.current[idx];
    const parent = navLinksRef.current;
    if (!el || !parent) return;
    const pRect = parent.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    setIndicatorStyle({
      left: eRect.left - pRect.left,
      width: eRect.width,
      opacity: 1,
    });
  }, [active]);

  /* ── smooth scroll ── */
  const handleNav = (link) => {
    setActive(link);
    setOpen(false);
    const el = document.getElementById(link.toLowerCase());
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  /* ── body lock when mobile open ── */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      {/* ── ফুল-উইডথ ডার্ক হেডার (কোনো প্যাডিং বা টপ স্পেস নেই) ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 bg-[#080612] border-b ${scrolled ? 'border-[#00ffc2]/20 bg-[#080612]/90 backdrop-blur-xl shadow-xl' : 'border-slate-900'}`}>
        
        {/* কন্টেন্টগুলো মাঝখানে সুন্দরভাবে সাজানোর জন্য ম্যাক্স-উইডথ কন্টেইনার */}
        <div className="mx-auto max-w-7xl h-16 md:h-20 flex items-center justify-between px-6 sm:px-8 relative">
          
          {/* Top Cyber Shimmer Line (ফিক্সড উইডথ ছাড়াই গ্লো করবে) */}
          <div className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00ffc2] via-[#0ea5e9] to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />

          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => handleNav('Home')}>
            <div className="relative w-9 h-9 rounded-lg flex items-center justify-center font-extrabold text-lg text-slate-950 bg-gradient-to-br from-[#00ffc2] to-[#0ea5e9] shadow-[0_0_15px_rgba(0,255,194,0.3)] transition-all duration-300 hover:scale-105">
              R
            </div>
            <span className="text-base md:text-lg font-bold tracking-tight text-white">
              Reduwan<span className="text-[#00ffc2]">.</span>
            </span>
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-2 relative h-full" ref={navLinksRef}>
            {/* Sliding Line Indicator (ক্যাপসুল থেকে সোজা লাইনে রূপান্তর) */}
            <div
              className="absolute bottom-0 h-[2px] bg-gradient-to-r from-[#00ffc2] to-[#0ea5e9] transition-all duration-500 cubic-bezier(0.34,1.56,0.64,1) shadow-[0_0_8px_rgba(0,255,194,0.8)]"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
                opacity: indicatorStyle.opacity,
              }}
            />
            {links.map((l, i) => (
              <li
                key={l}
                ref={el => { linksRef.current[i] = el; }}
                className={`relative px-4 py-2 cursor-pointer text-sm font-medium tracking-wide transition-all duration-300 select-none ${active === l ? 'text-[#00ffc2]' : 'text-slate-400 hover:text-white'}`}
                onClick={() => handleNav(l)}
              >
                {l}
              </li>
            ))}
          </ul>

          {/* Right Area (Icons + Hire Me Button) */}
          <div className="hidden md:flex items-center gap-3">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg border border-slate-800 bg-[#080612] flex items-center justify-center text-slate-400 hover:text-[#00ffc2] hover:border-[#00ffc2]/30 transition-all duration-300" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg border border-slate-800 bg-[#080612] flex items-center justify-center text-slate-400 hover:text-[#0ea5e9] hover:border-[#0ea5e9]/30 transition-all duration-300" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <div className="w-[1px] h-5 bg-slate-800 mx-1" />
            
            {/* Premium Button - শার্প স্কয়ারিশ মডার্ন লুক */}
            <button 
              className="relative h-9 px-5 rounded-lg overflow-hidden font-bold text-xs tracking-widest text-slate-950 bg-gradient-to-r from-[#00ffc2] to-[#0ea5e9] transition-all duration-300 hover:scale-[1.02] active:scale-95"
              onClick={() => handleNav('Contact')}
            >
              HIRE ME
            </button>
          </div>

          {/* Mobile Burger Menu Button */}
          <button
            className="flex md:hidden flex-col gap-[5px] p-2 rounded-lg border border-slate-800 bg-slate-900/50 focus:outline-none transition-colors duration-200"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className={`block h-[1.5px] bg-slate-300 transition-all duration-300 ${open ? 'w-5 translate-y-[6.5px] rotate-45 bg-[#00ffc2]' : 'w-5'}`} />
            <span className={`block h-[1.5px] bg-slate-300 transition-all duration-300 ${open ? 'w-0 opacity-0' : 'w-3'}`} />
            <span className={`block h-[1.5px] bg-slate-300 transition-all duration-300 ${open ? 'w-5 -translate-y-[6.5px] -rotate-45 bg-[#00ffc2]' : 'w-4'}`} />
          </button>

        </div>
      </header>

      {/* ── Mobile Full-Screen Overlay ── */}
      <div className={`fixed inset-0 z-40 bg-[#080612] flex flex-col items-center justify-center transition-all duration-500 md:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        
        {/* Mobile top-left logo inside menu */}
        <div className="absolute top-5 left-6 flex items-center gap-3" onClick={() => handleNav('Home')}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center font-extrabold text-sm text-slate-950 bg-gradient-to-br from-[#00ffc2] to-[#0ea5e9]">R</div>
          <span className="text-base font-bold text-white">Reduwan</span>
        </div>

        {/* Mobile Vertical Menu Items */}
        <div className="w-full max-w-sm flex flex-col gap-1 px-6 mt-12">
          {links.map((l, i) => (
            <div
              key={l}
              className={`flex items-center gap-6 px-6 py-4 rounded-xl cursor-pointer relative transition-all duration-300 ${active === l ? 'bg-white/5 text-[#00ffc2]' : 'text-slate-400 hover:bg-white/5'}`}
              onClick={() => handleNav(l)}
            >
              {active === l && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-gradient-to-b from-[#00ffc2] to-[#0ea5e9] rounded-r" />
              )}
              <span className="font-mono text-xs text-[#00ffc2]/30">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-2xl font-bold tracking-wide">{l}</span>
            </div>
          ))}
        </div>

        {/* Mobile Menu Footer */}
        <div className="absolute bottom-10 flex items-center gap-4">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/50 flex items-center justify-center text-slate-400" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/50 flex items-center justify-center text-slate-400" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <button 
            className="h-11 px-6 rounded-lg font-bold text-xs tracking-widest text-slate-950 bg-gradient-to-r from-[#00ffc2] to-[#0ea5e9]"
            onClick={() => handleNav('Contact')}
          >
            HIRE ME
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;