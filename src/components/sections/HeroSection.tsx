"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

/* ─────────────────────────────────────────────────────────────
   Gradient — strict vertical bands, each colour its own section
───────────────────────────────────────────────────────────── */
const HERO_GRADIENT = `linear-gradient(to bottom,
  #00001E  0%,
  #00001E 22%,
  #000025 26%,
  #000025 31%,
  #00099C 37%,
  #00099C 45%,
  #0062F1 51%,
  #0062F1 57%,
  #B8CBDF 61%,
  #B8CBDF 65%,
  #E28F64 69%,
  #E28F64 73%,
  #D31241 76%,
  #D31241 80%,
  #41003E 83%,
  #41003E 88%,
  #00001F 92%,
  #00001F 100%
)`;

const ABYSS = "#00001F";

/* ─────────────────────────────────────────────────────────────
   Logo SVG components — white on dark
───────────────────────────────────────────────────────────── */

/* Enugu State Government — coal flame emblem */
function LogoEnuguState() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="42" height="46" viewBox="0 0 42 46" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer shield */}
        <path d="M21 1 L40 9 L40 26 C40 36 31 43 21 45 C11 43 2 36 2 26 L2 9 Z"
          stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" fill="none"/>
        {/* Flame inner */}
        <path d="M21 10 C21 10 29 17 29 24 C29 31 25.5 36 21 38 C16.5 36 13 31 13 24 C13 17 21 10 21 10Z"
          fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2"/>
        <path d="M21 18 C21 18 25 22 25 26.5 C25 30.5 23 33 21 34 C19 33 17 30.5 17 26.5 C17 22 21 18 21 18Z"
          fill="rgba(255,255,255,0.55)"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[13.5px] font-bold tracking-[0.08em] uppercase" style={{ color: "rgba(255,255,255,0.9)" }}>
          Enugu State
        </span>
        <span className="text-[10px] tracking-[0.06em] uppercase" style={{ color: "rgba(255,255,255,0.48)" }}>
          Government
        </span>
      </div>
    </div>
  );
}

/* ESHDC — house with key */
function LogoESHDC() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* House outline */}
        <path d="M6 20 L22 6 L38 20 L38 40 L6 40 Z"
          stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" fill="rgba(255,255,255,0.08)" strokeLinejoin="round"/>
        {/* Door */}
        <rect x="17" y="28" width="10" height="12" rx="1"
          stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" fill="rgba(255,255,255,0.1)"/>
        {/* Key circle */}
        <circle cx="33" cy="12" r="5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" fill="rgba(255,255,255,0.08)"/>
        <circle cx="33" cy="12" r="2" fill="rgba(255,255,255,0.6)"/>
        {/* Key shaft */}
        <line x1="33" y1="17" x2="33" y2="24" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2"/>
        <line x1="31" y1="21" x2="33" y2="21" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold tracking-[0.05em]" style={{ color: "rgba(255,255,255,0.92)" }}>
          ESHDC
        </span>
        <span className="text-[10px] tracking-[0.03em]" style={{ color: "rgba(255,255,255,0.46)" }}>
          Enugu State Housing Dev. Corp.
        </span>
      </div>
    </div>
  );
}

/* FHA — federal building columns */
function LogoFHA() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="42" height="44" viewBox="0 0 42 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Pediment / roof */}
        <path d="M3 16 L21 3 L39 16 L39 18 L3 18 Z"
          fill="rgba(255,255,255,0.55)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" strokeLinejoin="round"/>
        {/* Base bar */}
        <rect x="3" y="38" width="36" height="3" rx="1" fill="rgba(255,255,255,0.55)"/>
        {/* Columns */}
        {[8, 15, 22, 29, 36].map((x) => (
          <rect key={x} x={x - 1.5} y="18" width="3" height="20" rx="1"
            fill="rgba(255,255,255,0.5)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5"/>
        ))}
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold tracking-[0.05em]" style={{ color: "rgba(255,255,255,0.92)" }}>
          FHA
        </span>
        <span className="text-[10px] tracking-[0.03em]" style={{ color: "rgba(255,255,255,0.46)" }}>
          Federal Housing Authority
        </span>
        <span className="text-[9.5px] tracking-[0.03em]" style={{ color: "rgba(255,255,255,0.32)" }}>
          Nigeria
        </span>
      </div>
    </div>
  );
}

/* FCDA — compass rose (Abuja) */
function LogoFCDA() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer circle */}
        <circle cx="22" cy="22" r="19" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2"/>
        {/* Compass points */}
        <path d="M22 4 L25 20 L22 18 L19 20 Z" fill="rgba(255,255,255,0.9)"/>  {/* N */}
        <path d="M22 40 L19 24 L22 26 L25 24 Z" fill="rgba(255,255,255,0.4)"/> {/* S */}
        <path d="M4 22 L20 19 L18 22 L20 25 Z" fill="rgba(255,255,255,0.4)"/>  {/* W */}
        <path d="M40 22 L24 25 L26 22 L24 19 Z" fill="rgba(255,255,255,0.7)"/> {/* E */}
        {/* Center dot */}
        <circle cx="22" cy="22" r="3" fill="rgba(255,255,255,0.85)"/>
        {/* Inner ring */}
        <circle cx="22" cy="22" r="8" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold tracking-[0.05em]" style={{ color: "rgba(255,255,255,0.92)" }}>
          FCDA
        </span>
        <span className="text-[10px] tracking-[0.03em]" style={{ color: "rgba(255,255,255,0.46)" }}>
          Federal Capital Dev. Authority
        </span>
      </div>
    </div>
  );
}

/* REDAN — skyline */
function LogoREDAN() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="48" height="44" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Skyline buildings */}
        {/* Building 1 */}
        <rect x="2" y="22" width="8" height="20" rx="0.5" fill="rgba(255,255,255,0.45)" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8"/>
        {/* Building 2 — tallest */}
        <rect x="12" y="10" width="10" height="32" rx="0.5" fill="rgba(255,255,255,0.65)" stroke="rgba(255,255,255,0.7)" strokeWidth="0.8"/>
        {/* Antenna on B2 */}
        <line x1="17" y1="3" x2="17" y2="10" stroke="rgba(255,255,255,0.7)" strokeWidth="1"/>
        <circle cx="17" cy="3" r="1" fill="rgba(255,255,255,0.7)"/>
        {/* Building 3 */}
        <rect x="24" y="16" width="9" height="26" rx="0.5" fill="rgba(255,255,255,0.5)" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8"/>
        {/* Building 4 */}
        <rect x="35" y="24" width="11" height="18" rx="0.5" fill="rgba(255,255,255,0.4)" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8"/>
        {/* Ground line */}
        <line x1="0" y1="42" x2="48" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
        {/* Windows — building 2 */}
        {[14, 20, 26].map((y) => (
          <rect key={y} x="14" y={y} width="3" height="2" rx="0.3" fill="rgba(255,255,255,0.8)"/>
        ))}
        <rect x="19" y="14" width="3" height="2" rx="0.3" fill="rgba(255,255,255,0.8)"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold tracking-[0.05em]" style={{ color: "rgba(255,255,255,0.92)" }}>
          REDAN
        </span>
        <span className="text-[10px] tracking-[0.03em]" style={{ color: "rgba(255,255,255,0.46)" }}>
          Real Estate Developers Assoc.
        </span>
        <span className="text-[9.5px] tracking-[0.03em]" style={{ color: "rgba(255,255,255,0.3)" }}>
          of Nigeria
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Animation
───────────────────────────────────────────────────────────── */
const WRAP = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const EL = {
  hidden: { opacity: 0, y: 20 },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as any } },
};

/* ─────────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────────── */
export default function HeroSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: HERO_GRADIENT, paddingTop: "60px" }}
    >
      {/* Faint noise grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "220px 220px",
        }}
      />

      {/* ── Copy ─────────────────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-14 lg:pb-20">
        <motion.div
          variants={WRAP}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="max-w-[720px]"
        >
          <motion.h1
            variants={EL}
            style={{
              fontFamily: "var(--font-instrument-sans), ui-sans-serif, system-ui, sans-serif",
              fontSize: "clamp(40px, 5.2vw, 60px)",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              margin: 0,
              marginBottom: "1.5rem",
            }}
          >
            The Intelligence Layer
            <br />
            For Real Estate Operations.
          </motion.h1>

          <motion.p
            variants={EL}
            style={{
              fontSize: "17.5px",
              fontWeight: 500,
              lineHeight: 1.72,
              color: "rgba(255,255,255,0.62)",
              maxWidth: "48ch",
              marginBottom: "2.5rem",
            }}
          >
            Replace spreadsheets, WhatsApp approvals, paper files, and
            disconnected systems with one platform built for modern real
            estate organisations.
          </motion.p>

          <motion.div variants={EL} className="flex flex-wrap items-center gap-3">
            <Link href="#trial" className="btn-hero-primary">
              Start Free Trial <ArrowRight size={15} />
            </Link>
            <Link href="#demo" className="btn-hero-secondary">
              Book a Demo
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Video — outer white shell + inner video ──────────── */}
      <motion.div
        className="relative max-w-7xl mx-auto px-6 lg:px-10"
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] as never }}
      >
        {/* Outer shell — white border, 12px transparent gap to video */}
        <div
          style={{
            padding: "12px",
            borderRadius: "22px",
            border: "1.5px solid rgba(255,255,255,0.36)",
            background: "transparent",
            boxShadow: "0 0 80px rgba(0,98,241,0.22), 0 0 0 1px rgba(255,255,255,0.05)",
          }}
        >
          {/* Inner video container */}
          <div className="relative overflow-hidden" style={{ borderRadius: "12px" }}>
            <video
              autoPlay muted loop playsInline src="/demo.mp4"
              style={{
                width: "100%",
                display: "block",
                maxHeight: "66vh",
                objectFit: "cover",
                objectPosition: "top center",
              }}
            />
            {/* Bottom fade */}
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none"
              style={{
                height: "44%",
                background: `linear-gradient(to bottom, transparent 0%, ${ABYSS} 100%)`,
              }}
            />
            {/* Book Demo pill */}
            <div className="absolute left-1/2 bottom-10" style={{ transform: "translateX(-50%)", zIndex: 10 }}>
              <Link
                href="#demo"
                className="flex items-center gap-2.5 rounded-full px-6 py-3"
                style={{
                  background: "rgba(0,0,18,0.74)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 28px rgba(0,0,0,0.55)",
                  transition: "background 0.15s, border-color 0.15s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background  = "rgba(0,0,18,0.92)";
                  el.style.borderColor = "rgba(255,255,255,0.32)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background  = "rgba(0,0,18,0.74)";
                  el.style.borderColor = "rgba(255,255,255,0.18)";
                }}
              >
                <span
                  className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{ width: 28, height: 28, background: "rgba(255,255,255,0.13)", border: "1px solid rgba(255,255,255,0.2)" }}
                >
                  <Play size={10} fill="white" color="white" style={{ marginLeft: 1 }} />
                </span>
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Trusted by — inside hero, on #00001F abyss zone ──── */}
      <motion.div
        className="relative max-w-7xl mx-auto px-6 lg:px-10"
        style={{ paddingTop: "60px", paddingBottom: "72px" }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {/* Faint rule */}
        <div
          style={{
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.11) 20%, rgba(255,255,255,0.11) 80%, transparent)",
            marginBottom: "44px",
          }}
        />

        <p
          className="text-center text-[12px] font-medium tracking-[0.1em] uppercase mb-12"
          style={{ color: "rgba(255,255,255,0.32)" }}
        >
          Trusted by Nigeria&apos;s leading real estate organisations
        </p>

        {/* Row 1 — 3 logos */}
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-10 mb-10">
          {[
            { el: <LogoEnuguState /> },
            { el: <LogoESHDC />     },
            { el: <LogoFHA />       },
          ].map((item, i) => (
            <div
              key={i}
              className="transition-all duration-300"
              style={{ opacity: 0.55 }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "1")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "0.55")}
            >
              {item.el}
            </div>
          ))}
        </div>

        {/* Row 2 — 2 logos centred */}
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-10">
          {[
            { el: <LogoFCDA />  },
            { el: <LogoREDAN /> },
          ].map((item, i) => (
            <div
              key={i}
              className="transition-all duration-300"
              style={{ opacity: 0.55 }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "1")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "0.55")}
            >
              {item.el}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
