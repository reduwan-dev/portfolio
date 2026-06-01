"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // থিম লোড হওয়ার আগে যেন এরর না দেয়
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[#00ffc2] hover:scale-105 transition-all"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}