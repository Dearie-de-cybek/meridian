"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { MapPin, Wifi } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════ */
type PlotStatus = "available" | "allocated" | "sold";

interface Plot {
  id: string;
  row: number;
  col: number;
  isRoad: boolean;
  status: PlotStatus | null;
}

/* ═══════════════════════════════════════════════════════════════
   GRID CONFIG
   14 cols × 9 rows  •  road cols: 4, 9  •  road row: 4
═══════════════════════════════════════════════════════════════ */
const COLS    = 14;
const ROWS    = 9;
const RCOLS   = new Set([4, 9]);
const RROWS   = new Set([4]);
const PW      = 38;   // plot width px
const PH      = 30;   // plot height px
const RCW     = 10;   // road col width px
const RRH     = 8;    // road row height px
const GAP     = 2;    // grid gap px
const PAD     = 10;   // map padding px (accounts for camera pan overshoot)

/* Palette */
const MAP_BG   = "#ECE8E0";
const ROAD_C   = "#C8B896";

const S_BG: Record<PlotStatus, string> = {
  available: "#EBF2FA",
  allocated: "#C5D9F2",
  sold:      "#C5E9D2",
};
const S_BD: Record<PlotStatus, string> = {
  available: "#BDD0E5",
  allocated: "#4F6FAF",
  sold:      "#2E8540",
};

/* ═══════════════════════════════════════════════════════════════
   GRID BUILDERS
═══════════════════════════════════════════════════════════════ */
function seedStatus(r: number, c: number): PlotStatus {
  const n = (r * 11 + c * 7 + r * c * 3 + 5) % 12;
  if (n < 4) return "available";
  if (n < 9) return "sold";
  return "allocated";
}

const INIT_GRID: Plot[] = (() => {
  const g: Plot[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const road = RCOLS.has(c) || RROWS.has(r);
      g.push({ id: `${r}-${c}`, row: r, col: c, isRoad: road, status: road ? null : seedStatus(r, c) });
    }
  return g;
})();

const COL_TPL = Array.from({ length: COLS }, (_, c) => RCOLS.has(c) ? `${RCW}px` : `${PW}px`).join(" ");
const ROW_TPL = Array.from({ length: ROWS }, (_, r) => RROWS.has(r) ? `${RRH}px` : `${PH}px`).join(" ");

/* pixel centre of a cell (relative to grid top-left, excl. PAD) */
function cellCtr(row: number, col: number) {
  let x = 0;
  for (let c = 0; c < col; c++) x += (RCOLS.has(c) ? RCW : PW) + GAP;
  x += (RCOLS.has(col) ? RCW : PW) / 2;
  let y = 0;
  for (let r = 0; r < row; r++) y += (RROWS.has(r) ? RRH : PH) + GAP;
  y += (RROWS.has(row) ? RRH : PH) / 2;
  return { x, y };
}

/* ═══════════════════════════════════════════════════════════════
   STATIC DATA
═══════════════════════════════════════════════════════════════ */
const PINS = [
  { row: 1, col: 2,  label: "Block A-12" },
  { row: 3, col: 6,  label: "Plot 24-B"  },
  { row: 7, col: 11, label: "Parcel C-7" },
];

/* Layer 4 — Workflow */
const WF_STEPS = ["Survey Team", "Legal", "Finance", "Management"];

/* Layer 3 — Activity feed */
type FeedItem = { id: number; label: string; detail: string; color: string };
const FEED_POOL = [
  { label: "Payment Verified",     detail: "₦1.8M · Plot P-024",      color: "#2E8540" },
  { label: "Survey Plan Uploaded", detail: "P-087 — routed to Legal",  color: "#1E4D8C" },
  { label: "Allocation Approved",  detail: "P-042 · Block C · Lekki",  color: "#0F8B8D" },
  { label: "KYC Completed",        detail: "Owner verified · P-155",   color: "#4F6FAF" },
  { label: "Title Deed Signed",    detail: "P-033 · Execution copy",   color: "#2E8540" },
  { label: "Memo Routed",          detail: "Finance → Management",     color: "#EAAA00" },
  { label: "Invoice Generated",    detail: "₦3.2M · P-071 · Block D",  color: "#1E4D8C" },
];

/* ═══════════════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function HeroVisual() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  /* State */
  const [plots,  setPlots]  = useState<Plot[]>(INIT_GRID);
  const [wfStep, setWfStep] = useState(0);
  const [feed,   setFeed]   = useState<FeedItem[]>([]);
  const eid  = useRef(0);
  const eptr = useRef(0);

  /* ── Layer 1: Live plot status changes ── */
  useEffect(() => {
    if (!inView) return;
    const t0 = setTimeout(() => {
      /* available → allocated every 1.8s */
      const t1 = setInterval(() => {
        setPlots(prev => {
          const pool = prev.filter(p => p.status === "available");
          if (!pool.length) return prev;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          return prev.map(p => p.id === pick.id ? { ...p, status: "allocated" as PlotStatus } : p);
        });
      }, 1800);
      /* allocated → sold every 3.2s */
      const t2 = setInterval(() => {
        setPlots(prev => {
          const pool = prev.filter(p => p.status === "allocated");
          if (!pool.length) return prev;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          return prev.map(p => p.id === pick.id ? { ...p, status: "sold" as PlotStatus } : p);
        });
      }, 3200);
      return () => { clearInterval(t1); clearInterval(t2); };
    }, 1600);
    return () => clearTimeout(t0);
  }, [inView]);

  /* ── Layer 4: Workflow advancement ── */
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setWfStep(s => (s + 1) % WF_STEPS.length), 3800);
    return () => clearInterval(t);
  }, [inView]);

  /* ── Layer 3: Activity feed ── */
  useEffect(() => {
    if (!inView) return;
    const push = () => {
      const ev = FEED_POOL[eptr.current % FEED_POOL.length];
      eptr.current++;
      setFeed(prev => [{ id: eid.current++, ...ev }, ...prev.slice(0, 4)]);
    };
    push(); // seed immediately
    const t = setInterval(push, 2700);
    return () => clearInterval(t);
  }, [inView]);

  /* ── Derived plot counts ── */
  const counts = useMemo(() => ({
    av: plots.filter(p => p.status === "available").length,
    al: plots.filter(p => p.status === "allocated").length,
    so: plots.filter(p => p.status === "sold").length,
  }), [plots]);

  /* ══════════════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════════════ */
  return (
    <div
      ref={ref}
      className="w-full rounded-xl overflow-hidden"
      style={{
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-xl)",
        background: "var(--surface)",
      }}
    >

      {/* ══ HEADER BAR ══════════════════════════════════════════ */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ background: "var(--primary)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="flex items-center gap-2">
          <MapPin size={12} color="rgba(255,255,255,0.75)" strokeWidth={2.5} />
          <span className="text-[12px] font-semibold text-white tracking-wide">
            GIS Command — Lekki Phase III Estate
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[9.5px] font-mono text-white/40 hidden sm:block">
            6.4281°N · 3.4219°E
          </span>
          <Wifi size={11} color="rgba(255,255,255,0.4)" />
          <div className="flex items-center gap-1.5">
            <div
              style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#4ADE80",
                animation: "dot-pulse 2s ease-in-out infinite",
              }}
            />
            <span className="text-[10px] font-semibold text-white/80 tracking-wide">LIVE</span>
          </div>
        </div>
      </div>

      {/* ══ TAB BAR ═════════════════════════════════════════════ */}
      <div
        className="flex items-center px-4 pt-2"
        style={{ borderBottom: "1px solid var(--border)", background: "var(--surface)" }}
      >
        {["Map View", "Satellite", "Boundaries"].map((t, i) => (
          <span
            key={t}
            className="px-3 py-1.5 text-[11px] font-medium cursor-pointer select-none"
            style={{
              color: i === 0 ? "var(--primary)" : "var(--muted)",
              borderBottom: i === 0 ? "2px solid var(--primary)" : "2px solid transparent",
              marginBottom: -1,
            }}
          >
            {t}
          </span>
        ))}
        <div className="ml-auto flex items-center gap-1.5 pb-2">
          <span className="text-[10px] px-2 py-0.5 rounded select-none" style={{ background: "var(--card-bg)", color: "var(--muted)" }}>
            14x
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded cursor-pointer select-none" style={{ background: "var(--card-bg)", color: "var(--muted)" }}>
            Export ↓
          </span>
        </div>
      </div>

      {/* ══ MAP AREA (Layer 1 + 2) ═══════════════════════════════ */}
      <div className="relative overflow-hidden" style={{ background: MAP_BG, height: 252 }}>

        {/* Terrain dot texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(90,70,30,0.14) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Layer 2: Radar sweep — very subtle */}
        {inView && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 260deg, rgba(30,77,140,0.055) 360deg)",
              transformOrigin: "center",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 18, ease: "linear", repeat: Infinity }}
          />
        )}

        {/* Camera pan wrapper */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ x: [-10, 10] }}
          transition={{ duration: 24, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        >
          {/* Grid wrapper — PAD so that pan doesn't show raw container edge */}
          <div className="relative" style={{ padding: `${PAD}px` }}>

            {/* ── Plot grid ── */}
            <motion.div
              className="relative"
              style={{
                display: "grid",
                gridTemplateColumns: COL_TPL,
                gridTemplateRows: ROW_TPL,
                gap: `${GAP}px`,
                background: ROAD_C,         /* gap colour = road */
                boxShadow: `0 0 0 5px ${ROAD_C}55, 0 4px 20px rgba(16,42,67,0.18)`,
                borderRadius: 2,
              }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              {/* Layer 1: Plot cells */}
              {plots.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{
                    duration: 0.12,
                    delay: p.isRoad ? 0 : Math.min(0.18 + (i % 42) * 0.011, 0.72),
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      background: p.isRoad ? ROAD_C : S_BG[p.status!],
                      border: p.isRoad ? "none" : `1px solid ${S_BD[p.status!]}`,
                      borderRadius: p.isRoad ? 0 : 1,
                      /* CSS transition handles live status colour changes */
                      transition: p.isRoad
                        ? undefined
                        : "background 0.9s ease-in-out, border-color 0.9s ease-in-out",
                    }}
                  />
                </motion.div>
              ))}

              {/* Layer 1: GPS pins over specific plots */}
              {inView && PINS.map((pin, pi) => {
                const { x, y } = cellCtr(pin.row, pin.col);
                return (
                  <motion.div
                    key={pin.label}
                    className="absolute flex flex-col items-center pointer-events-none"
                    style={{ left: x - 6, top: y - 18, zIndex: 20 }}
                    initial={{ opacity: 0, y: -6, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.9 + pi * 0.2, duration: 0.22, ease: "backOut" }}
                  >
                    <div
                      style={{
                        width: 11, height: 11,
                        borderRadius: "50% 50% 50% 0",
                        transform: "rotate(-45deg)",
                        background: "#1E4D8C",
                        boxShadow: "0 2px 7px rgba(30,77,140,0.5)",
                        flexShrink: 0,
                      }}
                    />
                    <div
                      style={{
                        marginTop: 2,
                        background: "white",
                        border: "1px solid #1E4D8C",
                        color: "#1E4D8C",
                        fontSize: 8,
                        fontWeight: 700,
                        padding: "1px 5px",
                        borderRadius: 2,
                        whiteSpace: "nowrap",
                        boxShadow: "0 1px 4px rgba(16,42,67,0.14)",
                      }}
                    >
                      {pin.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>

        {/* Coordinate overlay — bottom-left */}
        <div
          className="absolute bottom-2 left-3 font-mono text-[9px] select-none"
          style={{ color: "rgba(80,60,20,0.32)" }}
        >
          6.4281°N · 3.4219°E
        </div>

        {/* Scale bar — bottom-right */}
        <div className="absolute bottom-2 right-3 flex items-end gap-1 select-none">
          <div
            style={{
              width: 36, height: 4,
              borderLeft: "1px solid rgba(80,60,20,0.28)",
              borderRight: "1px solid rgba(80,60,20,0.28)",
              borderBottom: "1px solid rgba(80,60,20,0.28)",
            }}
          />
          <span style={{ fontSize: 8, color: "rgba(80,60,20,0.32)" }}>100m</span>
        </div>

        {/* Edge vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 82% 82% at center, transparent 38%, rgba(236,232,224,0.55) 100%)",
          }}
        />
      </div>

      {/* ══ BOTTOM PANELS (Layer 3 + 4) ═══════════════════════════ */}
      <div className="grid grid-cols-2" style={{ borderTop: "1px solid var(--border)" }}>

        {/* ── Layer 4: Workflow ── */}
        <div className="p-4" style={{ borderRight: "1px solid var(--border)" }}>
          <p
            className="text-[10px] font-semibold tracking-[0.08em] uppercase mb-3"
            style={{ color: "var(--caption)" }}
          >
            Approval Workflow
          </p>
          <div className="flex flex-col">
            {WF_STEPS.map((step, i) => {
              const done   = i < wfStep;
              const active = i === wfStep;
              return (
                <div key={step} className="flex items-start gap-2.5">
                  {/* Step indicator */}
                  <div className="flex flex-col items-center" style={{ flexShrink: 0, width: 16 }}>
                    <motion.div
                      animate={{
                        background: done ? "#2E8540" : active ? "#1E4D8C" : "transparent",
                        borderColor: done ? "#2E8540" : active ? "#1E4D8C" : "#B0C4D8",
                      }}
                      transition={{ duration: 0.4 }}
                      style={{
                        width: 14, height: 14, borderRadius: "50%",
                        border: "1.5px solid",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {done   && <span style={{ fontSize: 8, color: "white", fontWeight: 700, lineHeight: 1 }}>✓</span>}
                      {active && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "white" }} />}
                    </motion.div>
                    {i < WF_STEPS.length - 1 && (
                      <motion.div
                        animate={{ background: done ? "#2E8540" : "#D9E2EC" }}
                        transition={{ duration: 0.4 }}
                        style={{ width: 1, height: 22, marginTop: 2 }}
                      />
                    )}
                  </div>
                  {/* Step label */}
                  <div style={{ marginTop: -1, paddingBottom: i < WF_STEPS.length - 1 ? 0 : 0 }}>
                    <p
                      className="text-[12px] leading-snug"
                      style={{
                        fontWeight: active ? 600 : 400,
                        color: done ? "var(--caption)" : active ? "var(--heading)" : "var(--body)",
                        marginBottom: 14,
                      }}
                    >
                      {step}
                    </p>
                    {active && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[10px]"
                        style={{ color: "var(--primary)", marginTop: -12, marginBottom: 4 }}
                      >
                        In review…
                      </motion.p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Layer 3: Activity feed ── */}
        <div className="p-4" style={{ overflow: "hidden" }}>
          <p
            className="text-[10px] font-semibold tracking-[0.08em] uppercase mb-3"
            style={{ color: "var(--caption)" }}
          >
            Live Activity
          </p>
          <div style={{ maxHeight: 140, overflow: "hidden" }}>
            <AnimatePresence initial={false} mode="popLayout">
              {feed.map((ev) => (
                <motion.div
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="flex items-start gap-2 mb-2.5"
                >
                  <div
                    style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: ev.color, flexShrink: 0, marginTop: 3,
                    }}
                  />
                  <div>
                    <p
                      className="text-[11.5px] font-semibold leading-tight"
                      style={{ color: "var(--heading)" }}
                    >
                      {ev.label}
                    </p>
                    <p className="text-[10px] mt-0.5" style={{ color: "var(--muted)" }}>
                      {ev.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ══ STATUS BAR ══════════════════════════════════════════════ */}
      <div
        className="flex items-center gap-5 px-4 py-2"
        style={{ borderTop: "1px solid var(--border)", background: "var(--card-bg)" }}
      >
        {[
          { label: "Available", count: counts.av, bg: "#EBF2FA", bd: "#BDD0E5", color: "#829AB1" },
          { label: "Allocated", count: counts.al, bg: "#C5D9F2", bd: "#4F6FAF", color: "#4F6FAF" },
          { label: "Sold",      count: counts.so, bg: "#C5E9D2", bd: "#2E8540", color: "#2E8540" },
        ].map(s => (
          <div key={s.label} className="flex items-center gap-1.5">
            <div style={{ width: 10, height: 10, borderRadius: 1, background: s.bg, border: `1px solid ${s.bd}` }} />
            <span className="text-[11px]" style={{ color: "var(--muted)" }}>
              <strong style={{ color: s.color }}>{s.count}</strong>{" "}{s.label}
            </span>
          </div>
        ))}
        <span className="ml-auto text-[9.5px] select-none" style={{ color: "var(--caption)" }}>
          {counts.av + counts.al + counts.so} plots · Updated just now
        </span>
      </div>
    </div>
  );
}
