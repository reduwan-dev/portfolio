"use client";
import React, { useState, useEffect } from "react";

export default function ScrollTopButton() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
      setIsVisible(scrollTop > 200);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const size = 60;
  const strokeW = 3.5;
  const radius = (size - strokeW) / 2; // 28.25
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      onClick={scrollToTop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Scroll to top"
      style={{
        position: "fixed",
        bottom: "104px",
        right: "32px",
        zIndex: 999,
        width: `${size}px`,
        height: `${size}px`,
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
        outline: "none",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.85)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        pointerEvents: isVisible ? "auto" : "none",
      }}
    >
      {/* Glow layer */}
      <div
        style={{
          position: "absolute",
          inset: "-6px",
          borderRadius: "50%",
          background: isHovered
            ? "radial-gradient(circle, rgba(0,255,194,0.30) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(0,255,194,0.14) 0%, transparent 70%)",
          transition: "background 0.3s ease",
          pointerEvents: "none",
        }}
      />

      {/* Dark glass background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: isHovered
            ? "rgba(0,255,194,0.10)"
            : "rgba(10,10,18,0.82)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.08)",
          transition: "background 0.25s ease",
        }}
      />

      {/* SVG progress ring */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={strokeW}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#00ffc2"
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition: "stroke-dashoffset 0.1s linear",
            filter: isHovered
              ? "drop-shadow(0 0 4px rgba(0,255,194,0.9))"
              : "drop-shadow(0 0 2px rgba(0,255,194,0.5))",
          }}
        />
      </svg>

      {/* Arrow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: isHovered ? "translateY(-2px)" : "translateY(0)",
          transition: "transform 0.2s ease",
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isHovered ? "#00ffc2" : "rgba(255,255,255,0.85)"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: "stroke 0.25s ease" }}
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </div>
    </button>
  );
}