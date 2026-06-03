"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

/* ─────────────────────────────────────────────────────────────
   5 blobs (was 7) — lighter blur for performance
   Positioned top→bottom to preserve colour journey
───────────────────────────────────────────────────────────── */
const BLOBS = [
  { id: 1, color: "#0062F1", top:  "5%", left: "10%", w: "68%", h: "50%", blur: 68, op: 0.82, anim: "hero-blob-1 14s ease-in-out infinite" },
  { id: 2, color: "#B8CBDF", top: "38%", left: "50%", w: "44%", h: "34%", blur: 58, op: 0.44, anim: "hero-blob-3 20s ease-in-out infinite" },
  { id: 3, color: "#E28F64", top: "50%", left: "-6%", w: "48%", h: "42%", blur: 68, op: 0.58, anim: "hero-blob-4 16s ease-in-out infinite" },
  { id: 4, color: "#D31241", top: "64%", left: "40%", w: "44%", h: "38%", blur: 62, op: 0.54, anim: "hero-blob-5 19s ease-in-out infinite" },
  { id: 5, color: "#41003E", top: "76%", left:  "4%", w: "52%", h: "44%", blur: 72, op: 0.76, anim: "hero-blob-6 22s ease-in-out infinite" },
] as const;

const ABYSS = "#00001F";

/* ─────────────────────────────────────────────────────────────
   SVG Logos
───────────────────────────────────────────────────────────── */
function LogoEnuguState() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="42" height="46" viewBox="0 0 42 46" fill="none">
        <path d="M21 1 L40 9 L40 26 C40 36 31 43 21 45 C11 43 2 36 2 26 L2 9 Z" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" fill="none"/>
        <path d="M21 10 C21 10 29 17 29 24 C29 31 25.5 36 21 38 C16.5 36 13 31 13 24 C13 17 21 10 21 10Z" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2"/>
        <path d="M21 18 C21 18 25 22 25 26.5 C25 30.5 23 33 21 34 C19 33 17 30.5 17 26.5 C17 22 21 18 21 18Z" fill="rgba(255,255,255,0.55)"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[13.5px] font-bold tracking-[0.08em] uppercase" style={{ color: "rgba(255,255,255,0.9)" }}>Enugu State</span>
        <span className="text-[10px] tracking-[0.06em] uppercase" style={{ color: "rgba(255,255,255,0.48)" }}>Government</span>
      </div>
    </div>
  );
}
function LogoESHDC() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <path d="M6 20 L22 6 L38 20 L38 40 L6 40 Z" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" fill="rgba(255,255,255,0.08)" strokeLinejoin="round"/>
        <rect x="17" y="28" width="10" height="12" rx="1" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" fill="rgba(255,255,255,0.1)"/>
        <circle cx="33" cy="12" r="5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" fill="rgba(255,255,255,0.08)"/>
        <circle cx="33" cy="12" r="2" fill="rgba(255,255,255,0.6)"/>
        <line x1="33" y1="17" x2="33" y2="24" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2"/>
        <line x1="31" y1="21" x2="33" y2="21" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold" style={{ color: "rgba(255,255,255,0.92)" }}>ESHDC</span>
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.46)" }}>Enugu State Housing Dev. Corp.</span>
      </div>
    </div>
  );
}
function LogoFHA() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="42" height="44" viewBox="0 0 42 44" fill="none">
        <path d="M3 16 L21 3 L39 16 L39 18 L3 18 Z" fill="rgba(255,255,255,0.55)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" strokeLinejoin="round"/>
        <rect x="3" y="38" width="36" height="3" rx="1" fill="rgba(255,255,255,0.55)"/>
        {[8,15,22,29,36].map(x => <rect key={x} x={x-1.5} y="18" width="3" height="20" rx="1" fill="rgba(255,255,255,0.5)"/>)}
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold" style={{ color: "rgba(255,255,255,0.92)" }}>FHA</span>
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.46)" }}>Federal Housing Authority · Nigeria</span>
      </div>
    </div>
  );
}
function LogoFCDA() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="19" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2"/>
        <path d="M22 4 L25 20 L22 18 L19 20 Z" fill="rgba(255,255,255,0.9)"/>
        <path d="M22 40 L19 24 L22 26 L25 24 Z" fill="rgba(255,255,255,0.4)"/>
        <path d="M4 22 L20 19 L18 22 L20 25 Z" fill="rgba(255,255,255,0.4)"/>
        <path d="M40 22 L24 25 L26 22 L24 19 Z" fill="rgba(255,255,255,0.7)"/>
        <circle cx="22" cy="22" r="3" fill="rgba(255,255,255,0.85)"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold" style={{ color: "rgba(255,255,255,0.92)" }}>FCDA</span>
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.46)" }}>Federal Capital Dev. Authority</span>
      </div>
    </div>
  );
}
function LogoREDAN() {
  return (
    <div className="flex items-center gap-3.5">
      <svg width="48" height="44" viewBox="0 0 48 44" fill="none">
        <rect x="2"  y="22" width="8"  height="20" rx="0.5" fill="rgba(255,255,255,0.45)" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8"/>
        <rect x="12" y="10" width="10" height="32" rx="0.5" fill="rgba(255,255,255,0.65)" stroke="rgba(255,255,255,0.7)" strokeWidth="0.8"/>
        <line x1="17" y1="3" x2="17" y2="10" stroke="rgba(255,255,255,0.7)" strokeWidth="1"/>
        <circle cx="17" cy="3" r="1" fill="rgba(255,255,255,0.7)"/>
        <rect x="24" y="16" width="9"  height="26" rx="0.5" fill="rgba(255,255,255,0.5)"  stroke="rgba(255,255,255,0.6)" strokeWidth="0.8"/>
        <rect x="35" y="24" width="11" height="18" rx="0.5" fill="rgba(255,255,255,0.4)"  stroke="rgba(255,255,255,0.55)" strokeWidth="0.8"/>
        <line x1="0" y1="42" x2="48" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[16px] font-bold" style={{ color: "rgba(255,255,255,0.92)" }}>REDAN</span>
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.46)" }}>Real Estate Developers Assoc. of Nigeria</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────────── */
export default function HeroSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const trustedRef  = useRef<HTMLDivElement>(null);
  const trustedView = useInView(trustedRef, { once: true });

  /* ── Scroll-driven transforms — window scroll ── */
  const { scrollY } = useScroll();

  /* Blobs drift upward at 18% of scroll speed — colour parallax */
  const blobY = useTransform(scrollY, [0, 900], [0, -160]);

  /* Video grows very gently (1.0 → 1.08) — "zooming in" illusion */
  const videoScale = useTransform(scrollY, [0, 700], [1.0, 1.08]);

  return (
    <>
      {/* ── Hero section — normal document flow, no sticky ── */}
      <section
        ref={sectionRef}
        className="relative overflow-hidden"
        style={{ background: "#00001E", paddingTop: "60px" }}
      >
        {/* Animated colour blobs — parallax layer */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ y: blobY, willChange: "transform" }}
        >
          {BLOBS.map((b) => (
            <div
              key={b.id}
              style={{
                position:    "absolute",
                top:          b.top,
                left:         b.left,
                width:        b.w,
                height:       b.h,
                background:   b.color,
                borderRadius: "50%",
                filter:       `blur(${b.blur}px)`,
                opacity:       b.op,
                animation:     b.anim,
                willChange:   "transform",
                transform:    "translateZ(0)",
              }}
            />
          ))}
        </motion.div>

        {/* Noise grain */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.028,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "220px 220px",
          }}
        />

        {/* ── Copy — normal flow, always above blobs ── */}
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-14 lg:pb-20" style={{ zIndex: 10 }}>
          <h1
            style={{
              fontFamily:    "var(--font-instrument-sans), ui-sans-serif, system-ui, sans-serif",
              fontSize:      "clamp(40px, 5.2vw, 60px)",
              fontWeight:    400,
              lineHeight:    1.1,
              letterSpacing: "-0.02em",
              color:         "#ffffff",
              marginBottom:  "1.4rem",
              maxWidth:      "16ch",
            }}
          >
            The Intelligence Layer
            <br />
            For Real Estate Operations.
          </h1>

          <p
            style={{
              fontSize:     "17.5px",
              fontWeight:   500,
              lineHeight:   1.72,
              color:        "rgba(255,255,255,0.62)",
              maxWidth:     "48ch",
              marginBottom: "2.4rem",
            }}
          >
            Replace spreadsheets, WhatsApp approvals, paper files, and
            disconnected systems with one platform built for modern real
            estate organisations.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="#trial" className="btn-hero-primary">
              Start Free Trial <ArrowRight size={15} />
            </Link>
            <Link href="#demo" className="btn-hero-secondary">
              Book a Demo
            </Link>
          </div>
        </div>

        {/* ── Video panel — full width, scales subtly on scroll ── */}
        <motion.div
          className="relative max-w-7xl mx-auto px-6 lg:px-10"
          style={{
            scale:           videoScale,
            transformOrigin: "50% 0%",  /* grows from its top edge downward */
            zIndex:           10,
            willChange:      "transform",
          }}
        >
          {/* Outer white shell — 12px gap between border and video */}
          <div
            style={{
              padding:      "12px",
              borderRadius: "22px",
              border:       "1.5px solid rgba(255,255,255,0.36)",
              background:   "transparent",
              boxShadow:    "0 0 80px rgba(0,98,241,0.22), 0 0 0 1px rgba(255,255,255,0.05)",
            }}
          >
            {/* Inner video */}
            <div className="relative overflow-hidden" style={{ borderRadius: "12px" }}>
              <video
                autoPlay muted loop playsInline src="/demo.mp4"
                style={{
                  width:          "100%",
                  display:        "block",
                  maxHeight:      "66vh",
                  objectFit:      "cover",
                  objectPosition: "top center",
                }}
              />

              {/* Blur layer — bottom 38% */}
              <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{
                  height:               "38%",
                  backdropFilter:       "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  maskImage:            "linear-gradient(to top, black 0%, transparent 100%)",
                  WebkitMaskImage:      "linear-gradient(to top, black 0%, transparent 100%)",
                }}
              />
              {/* Dark colour gradient over blur */}
              <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{
                  height:     "55%",
                  background: `linear-gradient(to bottom, transparent 0%, rgba(0,0,20,0.4) 40%, rgba(0,0,25,0.82) 70%, ${ABYSS} 100%)`,
                }}
              />

              {/* Book Demo pill */}
              <div className="absolute left-1/2 bottom-10" style={{ transform: "translateX(-50%)", zIndex: 10 }}>
                <Link
                  href="#demo"
                  className="flex items-center gap-2.5 rounded-full px-6 py-3"
                  style={{
                    background:           "rgba(0,0,18,0.74)",
                    backdropFilter:       "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border:               "1px solid rgba(255,255,255,0.18)",
                    color:                "#ffffff",
                    fontSize:             "14px",
                    fontWeight:           600,
                    textDecoration:       "none",
                    whiteSpace:           "nowrap",
                    boxShadow:            "0 4px 28px rgba(0,0,0,0.55)",
                    transition:           "background 0.15s, border-color 0.15s",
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

        {/* ── Trusted by — inside hero, on the abyss zone ── */}
        <div
          ref={trustedRef}
          className="relative"
          style={{ paddingTop: "60px", paddingBottom: "72px", zIndex: 10 }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              style={{
                height:     1,
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.1) 80%, transparent)",
                marginBottom: "44px",
              }}
            />

            <motion.p
              className="text-center text-[12px] font-medium tracking-[0.1em] uppercase mb-12"
              style={{ color: "rgba(255,255,255,0.32)" }}
              initial={{ opacity: 0 }}
              animate={trustedView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              Trusted by Nigeria&apos;s leading real estate organisations
            </motion.p>

            {/* Row 1 */}
            <motion.div
              className="flex flex-wrap justify-center gap-x-16 gap-y-10 mb-10"
              initial={{ opacity: 0, y: 12 }}
              animate={trustedView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {[<LogoEnuguState key="es"/>, <LogoESHDC key="eh"/>, <LogoFHA key="fh"/>].map((logo, i) => (
                <div
                  key={i}
                  style={{ opacity: 0.55, transition: "opacity 0.3s" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "1")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "0.55")}
                >{logo}</div>
              ))}
            </motion.div>

            {/* Row 2 */}
            <motion.div
              className="flex flex-wrap justify-center gap-x-16 gap-y-10"
              initial={{ opacity: 0, y: 12 }}
              animate={trustedView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {[<LogoFCDA key="fc"/>, <LogoREDAN key="rd"/>].map((logo, i) => (
                <div
                  key={i}
                  style={{ opacity: 0.55, transition: "opacity 0.3s" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "1")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "0.55")}
                >{logo}</div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
