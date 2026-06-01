"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const socials = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M11.95 2C6.42 2 2 6.42 2 11.95c0 1.92.5 3.73 1.38 5.3L2 22l4.87-1.36A9.93 9.93 0 0 0 11.95 22C17.48 22 22 17.48 22 11.95 22 6.42 17.48 2 11.95 2z" fillOpacity="0.3"/>
      </svg>
    ),
    label: "WhatsApp",
    bg: "#25D366",
    shadow: "rgba(37,211,102,0.6)",
    url: "https://wa.me/yournumber",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.08 3.47 2 2 0 0 1 3.07 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 15.92z"/>
      </svg>
    ),
    label: "Phone",
    bg: "#10b981",
    shadow: "rgba(16,185,129,0.6)",
    url: "tel:+8801xxxxxxxxx",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    label: "Facebook",
    bg: "#1877F2",
    shadow: "rgba(24,119,242,0.6)",
    url: "https://facebook.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
    label: "GitHub",
    bg: "#e2e8f0",
    textColor: "#1a202c",
    shadow: "rgba(226,232,240,0.4)",
    url: "https://github.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    label: "LinkedIn",
    bg: "#0A66C2",
    shadow: "rgba(10,102,194,0.6)",
    url: "https://linkedin.com",
  },
];

// বোতাম bottom-right এ আছে, তাই পাপড়ি ছড়াবে উপর ও বাম দিকে
// angle: 270° = সরাসরি উপর, 180° = সরাসরি বাম
// ৫টি পাপড়ি: 270° → 180° এর মধ্যে সমানভাবে ভাগ
const RADIUS = 90;

function getPetalXY(index, total) {
  const startDeg = 270; // সরাসরি উপর
  const endDeg = 180;   // সরাসরি বাম
  const deg = startDeg + ((endDeg - startDeg) / (total - 1)) * index;
  const rad = (deg * Math.PI) / 180;
  return {
    x: Math.cos(rad) * RADIUS,  // বাম দিকে → ঋণাত্মক হবে
    y: Math.sin(rad) * RADIUS,  // উপর দিকে → ঋণাত্মক হবে
  };
}

export default function SocialFlower() {
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  return (
    // wrapper: পাপড়ি ছড়ানোর জন্য যথেষ্ট জায়গা, overflow hidden নেই
    <div style={{ position: "fixed", bottom: "32px", right: "32px", zIndex: 998 }}>

      {/* পাপড়িগুলো — মেইন বোতামের কেন্দ্র থেকে ছড়ায় */}
      <AnimatePresence>
        {isOpen && socials.map((social, i) => {
          const { x, y } = getPetalXY(i, socials.length);
          const isHov = hovered === i;
          // tooltip কোন দিকে দেখাবে
          const tipLeft = x < -20;

          return (
            <motion.a
              key={i}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{ x, y, scale: 1, opacity: 1 }}
              exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 20,
                delay: i * 0.055,
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                marginTop: "-26px",  // 52/2 = 26
                marginLeft: "-26px",
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: isHov ? social.bg : "rgba(10,10,16,0.90)",
                border: `1.5px solid ${isHov ? social.bg : "rgba(255,255,255,0.10)"}`,
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isHov ? (social.textColor || "#fff") : social.bg,
                boxShadow: isHov
                  ? `0 0 0 3px ${social.shadow}, 0 6px 20px ${social.shadow}`
                  : "0 3px 14px rgba(0,0,0,0.5)",
                cursor: "pointer",
                textDecoration: "none",
                transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s, color 0.2s",
                userSelect: "none",
                zIndex: 10,
              }}
            >
              {social.icon}

              {/* Tooltip */}
              {isHov && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    position: "absolute",
                    ...(tipLeft
                      ? { right: "60px", left: "auto" }
                      : { bottom: "60px", left: "50%", transform: "translateX(-50%)" }),
                    background: "rgba(6,6,12,0.96)",
                    color: "#fff",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.4px",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    whiteSpace: "nowrap",
                    border: `1px solid ${social.bg}50`,
                    pointerEvents: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                  }}
                >
                  {social.label}
                </motion.span>
              )}
            </motion.a>
          );
        })}
      </AnimatePresence>

      {/* Pulse ring — বন্ধ অবস্থায় */}
      {!isOpen && (
        <motion.div
          style={{
            position: "absolute",
            top: "50%", left: "50%",
            width: "60px", height: "60px",
            marginTop: "-30px", marginLeft: "-30px",
            borderRadius: "50%",
            border: "1.5px solid rgba(0,255,194,0.4)",
            pointerEvents: "none",
          }}
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Bloom burst — খোলার সময় */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="bloom"
            initial={{ scale: 0.4, opacity: 0.7 }}
            animate={{ scale: 3.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "50%", left: "50%",
              width: "60px", height: "60px",
              marginTop: "-30px", marginLeft: "-30px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(0,255,194,0.25) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        )}
      </AnimatePresence>

      {/* মেইন বোতাম */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.88 }}
        onClick={() => setIsOpen(v => !v)}
        style={{
          position: "relative",
          zIndex: 20,
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          border: "none",
          background: isOpen
            ? "rgba(10,10,16,0.95)"
            : "linear-gradient(135deg, #00ffc2 0%, #0ea5e9 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: isOpen
            ? "0 4px 20px rgba(0,0,0,0.5), inset 0 0 0 1.5px rgba(255,255,255,0.07)"
            : "0 6px 28px rgba(0,255,194,0.45), 0 2px 8px rgba(0,0,0,0.3)",
          outline: "none",
          transition: "background 0.35s ease, box-shadow 0.35s ease",
        }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
        >
          {isOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
              stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
              stroke="#0a0e1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          )}
        </motion.div>
      </motion.button>
    </div>
  );
}