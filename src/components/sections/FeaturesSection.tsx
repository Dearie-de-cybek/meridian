"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe, Building2, FileText, BarChart3,
  MapPin, Layers, ArrowUpRight, Map, CheckCircle2,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Laptop dimensions
───────────────────────────────────────────────────────────── */
const SW = 1140;  /* screen — full-width dashboard view         */
const SH = 712;   /* ≈16:10 ratio                               */
const BW = 1180;  /* base — slightly wider than screen          */
const BH = 20;    /* MacBook-thin base                          */

/* ─────────────────────────────────────────────────────────────
   Estate data (from dashboard screenshot)
───────────────────────────────────────────────────────────── */
const ESTATES = [
  { name: "Heritage Estate",        id: "659", mapped: true  },
  { name: "Golf Estate Phase 1",    id: "656", mapped: true  },
  { name: "Veritage Estate",        id: "693", mapped: true  },
  { name: "Rangers Estate Phase 1", id: "676", mapped: true  },
];

/* ═══════════════════════════════════════════════════════════
   FEATURE CELL PREVIEWS — taken directly from the dashboard
═══════════════════════════════════════════════════════════ */

/* Cell 1 — GIS Command Center: Spatial Browser card */
function GISPreview() {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid #E5E7EB", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
    >
      {/* Dark Spatial Browser card — from dashboard */}
      <div style={{ background: "#102A43", padding: "20px" }}>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <Map size={18} color="#4ADE80" />
        </div>
        <p className="text-white font-bold text-[14px] mb-2">Spatial Browser</p>
        <p className="text-[11px] leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
          Explore the global GIS map to view all mapped estates,
          infrastructure nodes, and utilization metrics in real-time.
        </p>
        <button
          className="w-full py-2.5 rounded-lg text-[11px] font-bold tracking-widest text-white flex items-center justify-center gap-2"
          style={{ background: "#2E8540" }}
        >
          LAUNCH BROWSER <ArrowUpRight size={12} />
        </button>
      </div>

      {/* Quick Tasks — white card beneath */}
      <div style={{ background: "#fff" }}>
        <div className="px-4 py-3" style={{ borderBottom: "1px solid #F3F4F6" }}>
          <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#111827" }}>
            Quick Tasks
          </p>
        </div>
        {[
          { Icon: MapPin, label: "Map New Estate"    },
          { Icon: Layers, label: "Update Boundaries" },
        ].map(({ Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
            style={{ borderBottom: "1px solid #F3F4F6" }}
          >
            <div className="flex items-center gap-2">
              <Icon size={12} color="#9CA3AF" />
              <span className="text-[12px]" style={{ color: "#6B7280" }}>{label}</span>
            </div>
            <ArrowUpRight size={10} color="#D1D5DB" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Cell 2 — Estate Registry: Spatial Index table */
function EstatePreview() {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid #E5E7EB", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
    >
      {/* Header row */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: "1px solid #F3F4F6", background: "#FAFAFA" }}
      >
        <div>
          <p className="text-[13px] font-bold" style={{ color: "#111827" }}>Spatial Index</p>
          <p className="text-[9px] uppercase tracking-wider" style={{ color: "#9CA3AF" }}>
            Geospatial Registry Coverage
          </p>
        </div>
        {/* Mini stats */}
        <div className="flex items-center gap-4">
          {[["89","Total"],["68","Mapped"],["21","Pending"]].map(([n,l]) => (
            <div key={l} className="text-right">
              <p className="text-[17px] font-extrabold leading-none" style={{ color: "#111827" }}>{n}</p>
              <p className="text-[9px]" style={{ color: "#9CA3AF" }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: "#FAFAFA", borderBottom: "1px solid #F3F4F6" }}>
        <div className="flex-1 h-1.5 rounded-full" style={{ background: "#E5E7EB" }}>
          <div className="h-full rounded-full" style={{ width: "76%", background: "#111827" }} />
        </div>
        <span className="text-[10px] font-bold" style={{ color: "#111827" }}>76%</span>
        <span className="text-[9px]" style={{ color: "#9CA3AF" }}>MAPPED</span>
      </div>

      {/* Table header */}
      <div
        className="grid px-4 py-1.5 text-[8.5px] font-semibold uppercase tracking-wider"
        style={{ gridTemplateColumns: "1fr 70px 90px", color: "#9CA3AF", borderBottom: "1px solid #F3F4F6" }}
      >
        <span>Estate Name</span><span>Location</span><span>Status</span>
      </div>

      {/* Rows */}
      {ESTATES.map(e => (
        <div
          key={e.id}
          className="grid items-center px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors"
          style={{ gridTemplateColumns: "1fr 70px 90px", borderBottom: "1px solid #F3F4F6" }}
        >
          <div>
            <p className="text-[11.5px] font-semibold" style={{ color: "#111827" }}>{e.name}</p>
            <p className="text-[9px]" style={{ color: "#9CA3AF" }}>ASSET ID: {e.id}</p>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={9} color="#9CA3AF" />
            <span className="text-[10.5px]" style={{ color: "#6B7280" }}>Enugu</span>
          </div>
          <span
            className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full"
            style={{ background: "#F0FDF4", color: "#15803D", border: "1px solid #BBF7D0" }}
          >
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
            MAPPED
          </span>
        </div>
      ))}
    </div>
  );
}

/* Cell 3 — Memos & Dispatch */
function MemosPreview() {
  const memos = [
    { title: "Plot Allocation — Block C-7",   route: "Legal → Finance",   time: "2m ago",  approved: false },
    { title: "Survey Completion — Heritage",   route: "Survey → Legal",    time: "14m ago", approved: true  },
    { title: "KYC Verification — Owner #441",  route: "Registry → Mgmt",  time: "1h ago",  approved: true  },
  ];

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid #E5E7EB", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
    >
      <div className="px-4 py-3" style={{ background: "#FAFAFA", borderBottom: "1px solid #F3F4F6" }}>
        <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#111827" }}>
          Memos &amp; Dispatch
        </p>
      </div>

      {memos.map(m => (
        <div
          key={m.title}
          className="flex items-start justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
          style={{ borderBottom: "1px solid #F3F4F6" }}
        >
          <div className="min-w-0 pr-3">
            <p className="text-[11.5px] font-semibold leading-tight" style={{ color: "#111827" }}>{m.title}</p>
            <p className="text-[10px] mt-0.5" style={{ color: "#9CA3AF" }}>{m.route} · {m.time}</p>
          </div>
          <span
            className="flex-shrink-0 inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full"
            style={
              m.approved
                ? { background: "#F0FDF4", color: "#15803D", border: "1px solid #BBF7D0" }
                : { background: "#FFFBEB", color: "#B45309", border: "1px solid #FDE68A" }
            }
          >
            {m.approved ? <CheckCircle2 size={8} /> : null}
            {m.approved ? "Approved" : "Pending"}
          </span>
        </div>
      ))}

      {/* Compose hint */}
      <div className="px-4 py-3 flex items-center gap-2" style={{ background: "#FAFAFA" }}>
        <div
          className="flex-1 px-3 py-2 rounded-lg text-[11px]"
          style={{ background: "#fff", border: "1px solid #E5E7EB", color: "#9CA3AF" }}
        >
          Compose new memo…
        </div>
        <button
          className="px-3 py-2 rounded-lg text-[11px] font-semibold text-white"
          style={{ background: "#111827" }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

/* Cell 4 — Financial Intelligence */
function FinancialPreview() {
  const txns = [
    { plot: "Plot B-47",       amount: "₦2.4M", verified: true  },
    { plot: "Heritage Block",  amount: "₦5.1M", verified: true  },
    { plot: "Rangers Phase 1", amount: "₦1.8M", verified: false },
  ];

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid #E5E7EB", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
    >
      {/* Revenue summary */}
      <div className="px-4 py-4" style={{ background: "#FAFAFA", borderBottom: "1px solid #F3F4F6" }}>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "#9CA3AF" }}>
          Revenue Overview · Live
        </p>
        <p className="text-[24px] font-extrabold leading-none" style={{ color: "#111827" }}>₦480B+</p>
        <p className="text-[10px] mt-0.5" style={{ color: "#9CA3AF" }}>total transactions tracked</p>

        {/* Sparkline SVG */}
        <svg viewBox="0 0 220 44" className="w-full mt-3" style={{ height: 44 }}>
          <defs>
            <linearGradient id="fi-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#111827" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#111827" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polyline
            points="0,38 22,33 44,28 66,30 88,20 110,16 132,19 154,10 176,13 198,6 220,3"
            fill="none" stroke="#111827" strokeWidth="1.6" opacity="0.55"
          />
          <polygon
            points="0,38 22,33 44,28 66,30 88,20 110,16 132,19 154,10 176,13 198,6 220,3 220,44 0,44"
            fill="url(#fi-grad)"
          />
        </svg>
      </div>

      {/* Transaction rows */}
      <div>
        <div
          className="grid px-4 py-1.5 text-[8.5px] font-semibold uppercase tracking-wider"
          style={{ gridTemplateColumns: "1fr 70px 80px", color: "#9CA3AF", borderBottom: "1px solid #F3F4F6" }}
        >
          <span>Plot</span><span>Amount</span><span>Status</span>
        </div>
        {txns.map(t => (
          <div
            key={t.plot}
            className="grid items-center px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors"
            style={{ gridTemplateColumns: "1fr 70px 80px", borderBottom: "1px solid #F3F4F6" }}
          >
            <span className="text-[11.5px] font-medium" style={{ color: "#111827" }}>{t.plot}</span>
            <span className="text-[11.5px] font-bold" style={{ color: "#111827" }}>{t.amount}</span>
            <span
              className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
              style={
                t.verified
                  ? { background: "#F0FDF4", color: "#15803D" }
                  : { background: "#FFFBEB", color: "#B45309" }
              }
            >
              {t.verified ? "✓ Verified" : "⏳ Processing"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ACTUAL SCREENSHOT PREVIEWS
═══════════════════════════════════════════════════════════ */
function ImagePreview({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        border:     "1px solid #E5E7EB",
        boxShadow:  "0 4px 20px rgba(0,0,0,0.07)",
        height:     "320px",   /* ← fixed height — all four cells equal */
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        style={{
          width:          "100%",
          height:         "100%",
          display:        "block",
          objectFit:      "cover",
          objectPosition: "top",
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FEATURE CELLS (header + description + preview)
═══════════════════════════════════════════════════════════ */

function FeatureCell({
  icon: Icon,
  title,
  desc,
  children,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-16 py-20 flex flex-col">
      {/* Icon + title */}
      <div className="flex items-center gap-3 mb-4">
        <Icon size={19} style={{ color: "#6B7280" }} strokeWidth={1.75} />
        <h3 className="text-[18px] font-semibold" style={{ color: "#111827" }}>{title}</h3>
      </div>
      {/* Description */}
      <p className="text-[15.5px] leading-relaxed mb-10" style={{ color: "#6B7280", maxWidth: "44ch" }}>
        {desc}
      </p>
      {/* Dashboard preview */}
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTION
═══════════════════════════════════════════════════════════ */
export default function FeaturesSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} style={{ background: "#FFFFFF", paddingTop: "96px" }}>

      {/* ── Heading ─────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.48 }}
          style={{
            fontSize:      "clamp(30px, 3.8vw, 46px)",
            fontWeight:    700,
            lineHeight:    1.1,
            letterSpacing: "-0.025em",
            color:         "#000000",
            marginBottom:  "16px",
          }}
        >
          Control every plot, document,
          <br />and transaction — from one platform.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.48, delay: 0.1 }}
          style={{ fontSize: "16px", lineHeight: 1.7, color: "#6B7280", maxWidth: "52ch" }}
        >
          Meridian gives your operations team complete situational awareness.
          GIS mapping, document control, approval workflows, and revenue
          reporting — connected, auditable, and always live.
        </motion.p>
      </div>

      {/* ── Laptop mockup ───────────────────────────────── */}
      <div className="flex justify-center" style={{ overflow: "hidden" }}>
        <div style={{ perspective: "1600px", perspectiveOrigin: "50% 120%" }}>

          {/* Screen lid */}
          <motion.div
            initial={{ rotateX: -172 }}
            animate={inView ? { rotateX: -8 } : { rotateX: -172 }}
            transition={{ duration: 2.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "50% 100%", width: SW, position: "relative", zIndex: 2 }}
          >
            <div style={{
              background: "linear-gradient(168deg, #C8CDD8 0%, #B2B8C5 55%, #A6ACBA 100%)",
              borderRadius: "14px 14px 0 0",
              padding: "3.5px 3.5px 0",
              boxShadow: "0 -3px 16px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.55)",
            }}>
              <div style={{
                background: "#111111",
                borderRadius: "11px 11px 0 0",
                padding: "10px 10px 0",
                height: SH,
                overflow: "hidden",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute", top: 5, left: "50%", transform: "translateX(-50%)",
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#272727", border: "1px solid #333", zIndex: 10,
                }} />
                <video
                  autoPlay muted loop playsInline src="/demo.mp4"
                  style={{
                    width: "100%", height: "100%",
                    objectFit: "cover", objectPosition: "top center",
                    borderRadius: "2px 2px 0 0", display: "block",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Base — MacBook thin */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{
              width: BW, height: BH,
              marginLeft: -((BW - SW) / 2),
              /* Aluminium gradient — darker at bottom like real MacBook base */
              background: "linear-gradient(180deg, #C0C6D2 0%, #B0B7C3 30%, #A8B0BC 70%, #B2B9C6 100%)",
              borderRadius: "0 0 10px 10px",
              position: "relative", zIndex: 3,
              boxShadow: [
                "0 12px 36px rgba(0,0,0,0.22)",
                "inset 0 1px 0 rgba(255,255,255,0.5)",
                "inset 0 -1px 0 rgba(0,0,0,0.1)",
              ].join(", "),
            }}
          >
            {/* Very subtle keyboard impression (thin base — just a hint) */}
            <div style={{
              position: "absolute",
              top: 3, bottom: 5,
              left: 60, right: 60,
              background: "rgba(0,0,0,0.045)",
              borderRadius: 3,
            }} />
            {/* Trackpad hint */}
            <div style={{
              position: "absolute",
              bottom: 4,
              left: "50%", transform: "translateX(-50%)",
              width: 90, height: 9,
              background: "rgba(0,0,0,0.04)",
              borderRadius: 3,
              border: "0.5px solid rgba(0,0,0,0.04)",
            }} />
          </motion.div>
        </div>
      </div>

      {/* ── Vertical blue line drops from laptop hinge downward ── */}
      {/*
        NOT a horizontal line extending to both edges.
        A narrow vertical cable from the laptop center
        down into the feature grid — like data flowing down.
      */}
      <div className="flex justify-center" style={{ background: "#FFFFFF" }}>
        <div className="relative" style={{ width: 2, height: 88 }}>
          {/* Static grey track */}
          <div style={{ position: "absolute", inset: 0, background: "#E5E7EB" }} />
          {/* Blue glow descends from laptop base */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={inView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ duration: 1.0, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position:        "absolute",
              inset:            0,
              background:       "linear-gradient(to bottom, #0062F1 0%, rgba(0,98,241,0.18) 100%)",
              boxShadow:        "0 0 10px rgba(0,98,241,0.80), 0 0 28px rgba(0,98,241,0.38)",
              transformOrigin:  "50% 0%",  /* grows from top (laptop side) downward */
            }}
          />
        </div>
      </div>

      {/* ── 2×2 Feature grid revealed after line ─────────── */}
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 2.75 }}
      >
        {/* Top border of the feature grid */}
        <div style={{ borderTop: "1px solid #E5E7EB" }} />

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ borderBottom: "1px solid #E5E7EB" }}>
          <div style={{ borderRight: "1px solid #E5E7EB" }}>
            <FeatureCell
              icon={Globe}
              title="GIS Command Center"
              desc="Map every estate and plot with GPS precision. Launch the Spatial Browser to view boundaries, allocations, and infrastructure nodes on a live interactive map."
            >
              <ImagePreview src="/GIS_command.png" alt="GIS Command Center" />
            </FeatureCell>
          </div>
          <div>
            <FeatureCell
              icon={Building2}
              title="Estate Registry"
              desc="Your full portfolio in one searchable list. Every estate has a complete digital profile — spatial status, asset ID, and GPS coordinates tracked in real time."
            >
              <ImagePreview src="/estate-registry.png" alt="Estate Registry" />
            </FeatureCell>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ borderBottom: "1px solid #E5E7EB" }}>
          <div style={{ borderRight: "1px solid #E5E7EB" }}>
            <FeatureCell
              icon={FileText}
              title="Memos &amp; Digital Approvals"
              desc="Replace WhatsApp chains with a fully traceable memo system. Compose, sign digitally, and route to any department. Every approval is logged with a timestamp."
            >
              <ImagePreview src="/memo.png" alt="Memos & Digital Approvals" />
            </FeatureCell>
          </div>
          <div>
            <FeatureCell
              icon={BarChart3}
              title="Financial Intelligence"
              desc="Track every naira from allocation to settlement. Paystack and Flutterwave integrated. One-click payment verification and a live revenue dashboard — always current."
            >
              <ImagePreview src="/financcial-intelligence.png" alt="Financial Intelligence" />
            </FeatureCell>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
