"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Wifi } from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Types & constants
───────────────────────────────────────────────────────────── */
type PlotStatus = "available" | "allocated" | "sold";

const COLS = 13;
const ROWS = 9;
const ROAD_COLS = new Set([3, 8, 12]);
const ROAD_ROWS = new Set([3, 6]);

const PLOT_W  = 34;
const PLOT_H  = 28;
const ROAD_CW = 10;
const ROAD_RH = 8;
const GAP     = 2;

/* ─────────────────────────────────────────────────────────────
   Deterministic status
───────────────────────────────────────────────────────────── */
function status(r: number, c: number): PlotStatus {
  const n = (r * 11 + c * 7 + r * c * 3 + 3) % 11;
  if (n < 4) return "available";
  if (n < 8) return "sold";
  return "allocated";
}

/* ─────────────────────────────────────────────────────────────
   Cell bg / border (light enterprise palette)
───────────────────────────────────────────────────────────── */
function cellBg(s: PlotStatus | null, isRoad: boolean): string {
  if (isRoad) return "var(--road-bg)";
  switch (s) {
    case "allocated": return "var(--plot-allocated)";
    case "sold":      return "var(--plot-sold)";
    default:          return "var(--plot-available)";
  }
}

function cellBorder(s: PlotStatus | null, isRoad: boolean): string {
  if (isRoad) return "none";
  switch (s) {
    case "allocated": return "1px solid var(--plot-allocated-border)";
    case "sold":      return "1px solid var(--plot-sold-border)";
    default:          return "1px solid var(--plot-available-border)";
  }
}

/* ─────────────────────────────────────────────────────────────
   Grid template strings
───────────────────────────────────────────────────────────── */
function colTpl(): string {
  return Array.from({ length: COLS }, (_, c) =>
    ROAD_COLS.has(c) ? `${ROAD_CW}px` : `${PLOT_W}px`
  ).join(" ");
}
function rowTpl(): string {
  return Array.from({ length: ROWS }, (_, r) =>
    ROAD_ROWS.has(r) ? `${ROAD_RH}px` : `${PLOT_H}px`
  ).join(" ");
}

/* ─────────────────────────────────────────────────────────────
   Grid total width (for scan line)
───────────────────────────────────────────────────────────── */
function calcGridW(): number {
  let w = 0;
  for (let c = 0; c < COLS; c++) w += (ROAD_COLS.has(c) ? ROAD_CW : PLOT_W) + (c < COLS - 1 ? GAP : 0);
  return w;
}

/* ─────────────────────────────────────────────────────────────
   Plot pin positions (pixel offset from grid top-left)
───────────────────────────────────────────────────────────── */
function pinPos(row: number, col: number): { x: number; y: number } {
  let x = 0;
  for (let c = 0; c < col; c++) x += (ROAD_COLS.has(c) ? ROAD_CW : PLOT_W) + GAP;
  x += (ROAD_COLS.has(col) ? ROAD_CW : PLOT_W) / 2;

  let y = 0;
  for (let r = 0; r < row; r++) y += (ROAD_ROWS.has(r) ? ROAD_RH : PLOT_H) + GAP;
  y += (ROAD_ROWS.has(row) ? ROAD_RH : PLOT_H) / 2;

  return { x, y };
}

/* GPS pin positions */
const PINS = [
  { row: 1, col: 1,  label: "Block A-12" },
  { row: 4, col: 5,  label: "Plot 24-B"  },
  { row: 7, col: 10, label: "Parcel C-7" },
];

/* Live activity feed */
const ACTIVITY = [
  { plot: "Plot 24-B",    event: "Allocation confirmed" },
  { plot: "Block A-12",   event: "Document uploaded"    },
  { plot: "Parcel C-7",   event: "Payment received"     },
  { plot: "Estate F-11",  event: "Survey completed"     },
];

/* ─────────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────────── */
export default function CityMap() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const cells  = useMemo(() => {
    const out = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        const isRoad = ROAD_COLS.has(c) || ROAD_ROWS.has(r);
        out.push({ id: `${r}-${c}`, r, c, isRoad, s: isRoad ? null : status(r, c) });
      }
    return out;
  }, []);

  const gridW = useMemo(() => calcGridW(), []);

  const [actIdx, setActIdx] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setActIdx(i => (i + 1) % ACTIVITY.length), 2800);
    return () => clearInterval(t);
  }, [inView]);

  /* count up stats */
  const stats = [
    { label: "Available", value: 32, color: "var(--muted)",   bg: "var(--plot-available)", border: "var(--plot-available-border)" },
    { label: "Allocated", value: 28, color: "var(--secondary)",bg: "var(--plot-allocated)", border: "var(--plot-allocated-border)" },
    { label: "Sold",      value: 20, color: "var(--success)",  bg: "var(--plot-sold)",      border: "var(--plot-sold-border)"      },
  ];

  return (
    <div ref={ref} className="relative w-full">
      {/* ── Main panel ── */}
      <div
        className="relative w-full rounded-xl overflow-hidden"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow-xl)",
        }}
      >

        {/* ─ Panel header bar ─ */}
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{
            background: "var(--primary)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div className="flex items-center gap-2">
            <MapPin size={13} color="rgba(255,255,255,0.8)" />
            <span className="text-[12px] font-semibold tracking-wide text-white">
              GIS Command — Estate View
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#4ADE80",
                  animation: "dot-pulse 2s ease-in-out infinite",
                }}
              />
              <span className="text-[11px] text-white/70">Live</span>
            </div>
            <Wifi size={12} color="rgba(255,255,255,0.5)" />
          </div>
        </div>

        {/* ─ Map view tabs ─ */}
        <div
          className="flex items-center gap-0 px-4 pt-2 pb-0"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          {["Map", "Satellite", "Terrain"].map((t, i) => (
            <div
              key={t}
              className="px-3 py-2 text-[11px] font-medium cursor-pointer"
              style={{
                color: i === 0 ? "var(--primary)" : "var(--muted)",
                borderBottom: i === 0 ? "2px solid var(--primary)" : "2px solid transparent",
                marginBottom: -1,
              }}
            >
              {t}
            </div>
          ))}
          <div className="ml-auto flex items-center gap-2 pb-2">
            <span className="text-[10px] px-2 py-1 rounded" style={{ background: "var(--card-bg)", color: "var(--muted)" }}>
              Zoom 14
            </span>
            <span className="text-[10px] px-2 py-1 rounded" style={{ background: "var(--card-bg)", color: "var(--muted)" }}>
              Export ↓
            </span>
          </div>
        </div>

        {/* ─ Plot grid ─ */}
        <div
          className="relative flex items-center justify-center p-5"
          style={{ background: "var(--card-bg)" }}
        >
          {/* Very subtle dot-grid bg */}
          <div className="absolute inset-0 dot-grid-light opacity-60 pointer-events-none" />

          <div className="relative inline-block">
            {/* Grid */}
            <motion.div
              style={{
                display: "grid",
                gridTemplateColumns: colTpl(),
                gridTemplateRows: rowTpl(),
                gap: `${GAP}px`,
                background: "var(--road-bg)", // gap colour = road colour
              }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {cells.map((cell, i) => (
                <motion.div
                  key={cell.id}
                  style={{
                    background: cellBg(cell.s, cell.isRoad),
                    border: cellBorder(cell.s, cell.isRoad),
                    borderRadius: cell.isRoad ? 0 : 2,
                    position: "relative",
                  }}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{
                    duration: 0.2,
                    delay: cell.isRoad ? 0 : 0.1 + (i % 25) * 0.01,
                  }}
                />
              ))}

              {/* GPS pins (inside grid, absolute positioned) */}
              {PINS.map((pin) => {
                const { x, y } = pinPos(pin.row, pin.col);
                return (
                  <motion.div
                    key={pin.label}
                    className="absolute flex flex-col items-center pointer-events-none"
                    style={{ left: x - 7, top: y - 18, zIndex: 10 }}
                    initial={{ opacity: 0, scale: 0.7, y: -4 }}
                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + PINS.indexOf(pin) * 0.18, duration: 0.25 }}
                  >
                    {/* Pin shape */}
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50% 50% 50% 0",
                        transform: "rotate(-45deg)",
                        background: "var(--primary)",
                        boxShadow: "0 2px 6px rgba(30,77,140,0.35)",
                      }}
                    />
                    {/* Label */}
                    <div
                      className="mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-semibold whitespace-nowrap"
                      style={{
                        background: "var(--surface)",
                        border: "1px solid var(--primary)",
                        color: "var(--primary)",
                        boxShadow: "0 1px 4px rgba(16,42,67,0.12)",
                      }}
                    >
                      {pin.label}
                    </div>
                  </motion.div>
                );
              })}

              {/* Scan line — subtle horizontal sweep */}
              {inView && (
                <motion.div
                  className="absolute top-0 bottom-0 w-0.5 pointer-events-none"
                  style={{
                    background: `linear-gradient(to bottom, transparent, var(--secondary) 30%, var(--secondary) 70%, transparent)`,
                    opacity: 0.35,
                    zIndex: 20,
                  }}
                  animate={{ x: [0, gridW] }}
                  transition={{
                    duration: 8,
                    ease: "linear",
                    repeat: Infinity,
                    delay: 1.5,
                  }}
                />
              )}
            </motion.div>
          </div>
        </div>

        {/* ─ Bottom status bar ─ */}
        <motion.div
          className="flex items-center justify-between px-4 py-2.5 gap-4"
          style={{
            borderTop: "1px solid var(--border)",
            background: "var(--surface)",
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          {/* Legend */}
          <div className="flex items-center gap-3">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-1.5">
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    background: s.bg,
                    border: `1px solid ${s.border}`,
                  }}
                />
                <span className="text-[10.5px]" style={{ color: "var(--muted)" }}>
                  <span style={{ color: s.color, fontWeight: 600 }}>{s.value}</span>
                  {" "}{s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Activity ticker */}
          <motion.div
            key={actIdx}
            className="flex items-center gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "var(--success)",
                flexShrink: 0,
              }}
            />
            <span className="text-[10px]" style={{ color: "var(--muted)" }}>
              <strong style={{ color: "var(--heading)" }}>{ACTIVITY[actIdx].plot}</strong>{" "}
              — {ACTIVITY[actIdx].event}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Three metric boxes below the panel ── */}
      <motion.div
        className="grid grid-cols-3 gap-3 mt-4"
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.35, delay: 0.85 }}
      >
        {[
          { value: "2.4M+",  label: "Plots GPS-mapped",    color: "var(--primary)"   },
          { value: "18M+",   label: "Documents indexed",   color: "var(--accent)"    },
          { value: "₦480B+", label: "Transactions tracked",color: "var(--secondary)" },
        ].map((m) => (
          <div
            key={m.label}
            className="metric-card px-4 py-3 text-center"
          >
            <p
              className="text-[18px] font-extrabold leading-tight"
              style={{ color: m.color }}
            >
              {m.value}
            </p>
            <p
              className="text-[10.5px] mt-0.5 leading-tight"
              style={{ color: "var(--muted)" }}
            >
              {m.label}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
