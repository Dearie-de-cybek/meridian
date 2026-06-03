"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Globe, ArrowUpRight } from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   [NigeriaAtlasMap removed — replaced with map-atlas.jpg image]
───────────────────────────────────────────────────────────── */
function _unused() {
  /* Nigeria border path — simplified but recognisable outline */
  const OUTLINE =
    "M 75,65 " +
    "C 92,46 122,24 168,18 C 205,14 248,11 292,16 " +
    "C 334,20 362,28 392,46 " +
    "L 420,84 L 434,144 " +
    "C 436,170 430,185 426,200 " +
    "C 420,218 414,238 410,256 " +
    "L 388,304 " +
    "C 374,326 362,342 356,352 " +
    "C 340,368 316,384 290,390 " +
    "C 264,396 240,394 218,386 " +
    "C 196,376 172,360 152,340 " +
    "C 134,322 116,304 104,280 " +
    "C 94,256 87,228 81,204 " +
    "C 76,180 70,156 67,136 " +
    "C 67,116 70,94 75,72 Z";

  /* Major geo-political zone dividers */
  const ZONE_LINES = [
    /* NW | NC divider */
    "M 196,22 C 198,70 200,120 204,148 C 210,172 222,184 236,196",
    /* NC | NE divider */
    "M 306,22 C 304,70 302,120 298,148 C 290,172 266,186 236,196",
    /* North | South divider (Middle Belt) */
    "M 80,200 C 120,198 180,196 236,196 C 292,196 350,198 418,200",
    /* SW | SE divider */
    "M 236,196 C 236,260 236,320 238,388",
  ];

  /* Approximate state borders (selective key ones) */
  const STATE_LINES = [
    "M 130,148 C 158,158 196,168 236,196", /* Kwara boundary */
    "M 330,155 C 300,168 268,182 236,196", /* Kogi/Nasarawa */
    "M 178,310 C 200,298 218,252 236,196", /* Ondo/Ogun/Lagos cluster */
    "M 295,320 C 278,298 258,248 236,196", /* Edo/Delta cluster */
  ];

  /* River Niger + Benue */
  const RIVERS = [
    /* Niger — enters from NW, flows SE to delta */
    "M 105,150 C 132,182 174,218 194,250 C 212,278 222,312 228,344",
    /* Benue — flows W to confluence */
    "M 348,198 C 308,214 268,228 240,246 C 220,258 204,260 194,250",
  ];

  /* Cities */
  const CITIES = [
    { x:236, y:196, label:"Abuja",           r:5.5, bright:true,  side:"left"  },
    { x:132, y:330, label:"Lagos",            r:5.0, bright:true,  side:"right" },
    { x:220, y:90,  label:"Kano",             r:4.5, bright:true,  side:"right" },
    { x:296, y:366, label:"Port Harcourt",    r:4.0, bright:true,  side:"right" },
    { x:198, y:135, label:"Kaduna",           r:3.5, bright:false, side:"left"  },
    { x:310, y:268, label:"Enugu",            r:3.5, bright:false, side:"right" },
    { x:374, y:90,  label:"Maiduguri",        r:3.2, bright:false, side:"right" },
    { x:260, y:162, label:"Jos",              r:3.2, bright:false, side:"right" },
    { x:87,  y:70,  label:"Sokoto",           r:3.2, bright:false, side:"right" },
    { x:175, y:224, label:"Ilorin",           r:3.0, bright:false, side:"left"  },
    { x:357, y:317, label:"Calabar",          r:3.0, bright:false, side:"right" },
    { x:155, y:286, label:"Ibadan",           r:3.2, bright:false, side:"left"  },
  ];

  /* Connection lines (transport/communication links) */
  const LINKS = [
    [236,196, 220,90 ],  /* Abuja – Kano       */
    [236,196, 132,330],  /* Abuja – Lagos      */
    [236,196, 310,268],  /* Abuja – Enugu      */
    [236,196, 374,90 ],  /* Abuja – Maiduguri  */
    [236,196, 198,135],  /* Abuja – Kaduna     */
    [236,196, 296,366],  /* Abuja – PH         */
    [132,330, 296,366],  /* Lagos – PH coastal */
    [220,90,  374,90 ],  /* Kano – Maiduguri   */
  ];

  /* Zone label positions */
  const ZONE_LABELS = [
    { x:128, y:115, label:"NORTH-WEST"  },
    { x:248, y:115, label:"NORTH-CENTRAL" },
    { x:388, y:115, label:"NORTH-EAST" },
    { x:112, y:300, label:"SOUTH-WEST"  },
    { x:235, y:300, label:"SOUTH-SOUTH" },
    { x:348, y:284, label:"SOUTH-EAST"  },
  ];

  return (
    <svg
      viewBox="0 0 500 420"
      style={{ width: "100%", display: "block" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── Grid lines (atlas graticule) ── */}
      <defs>
        <pattern id="atlas-grid" x="0" y="0" width="58" height="58" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="58" y2="0" stroke="#CBD5E1" strokeWidth="0.45"/>
          <line x1="0" y1="0" x2="0" y2="58" stroke="#CBD5E1" strokeWidth="0.45"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="500" height="420" fill="url(#atlas-grid)" opacity="0.55"/>

      {/* ── Nigeria fill ── */}
      <path d={OUTLINE} fill="#E8F0FB" />

      {/* ── State cluster lines (internal, light) ── */}
      {STATE_LINES.map((d, i) => (
        <path key={`sl-${i}`} d={d} stroke="#93B4D8" strokeWidth="0.7"
          strokeDasharray="4 5" opacity="0.5" />
      ))}

      {/* ── Geo-political zone dividers (more prominent) ── */}
      {ZONE_LINES.map((d, i) => (
        <path key={`zl-${i}`} d={d} stroke="#4F6FAF" strokeWidth="1.1"
          strokeDasharray="6 5" opacity="0.55" />
      ))}

      {/* ── Zone labels ── */}
      {ZONE_LABELS.map(z => (
        <text key={z.label} x={z.x} y={z.y}
          fontSize="6.5" fontWeight="700" letterSpacing="0.06em"
          fill="#4F6FAF" opacity="0.4" textAnchor="middle"
          style={{ userSelect:"none" }}>
          {z.label}
        </text>
      ))}

      {/* ── Nigeria outline (on top of fill) ── */}
      <path d={OUTLINE} fill="none" stroke="#1E4D8C" strokeWidth="2.4"
        strokeLinejoin="round" strokeLinecap="round" />

      {/* ── Rivers (blue, clearly visible) ── */}
      {RIVERS.map((d, i) => (
        <path key={`rv-${i}`} d={d} stroke="#2563EB" strokeWidth="1.6"
          opacity="0.55" strokeLinecap="round" strokeLinejoin="round" />
      ))}

      {/* ── Connection lines (dashed, atlas transport-route style) ── */}
      {LINKS.map(([x1,y1,x2,y2], i) => (
        <line key={`lk-${i}`}
          x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="#1E4D8C" strokeWidth="0.85"
          strokeDasharray="5 4" opacity="0.30" />
      ))}

      {/* ── City markers ── */}
      {CITIES.map(c => (
        <g key={c.label}>
          {/* Halo */}
          <circle cx={c.x} cy={c.y} r={c.r + 3.5}
            fill={c.bright ? "rgba(0,98,241,0.14)" : "rgba(30,77,140,0.10)"} />
          {/* Dot */}
          <circle cx={c.x} cy={c.y} r={c.r}
            fill={c.bright ? "#0062F1" : "#1E4D8C"} opacity={c.bright ? 1 : 0.8} />
          {/* Label */}
          <text
            x={c.side === "left" ? c.x - c.r - 4 : c.x + c.r + 4}
            y={c.y + 3.8}
            fontSize={c.bright ? 9.5 : 8}
            fontWeight={c.bright ? 700 : 600}
            fill="#1E4D8C" opacity={0.85}
            textAnchor={c.side === "left" ? "end" : "start"}
            style={{ userSelect:"none", pointerEvents:"none" }}>
            {c.label}
          </text>
        </g>
      ))}

      {/* ── Cartographic decorations ── */}

      {/* "NIGERIA" centred label */}
      <text x="236" y="210" fontSize="11" fontWeight="800"
        fill="#1E4D8C" opacity="0.18" textAnchor="middle"
        letterSpacing="0.25em" style={{ userSelect:"none" }}>
        NIGERIA
      </text>

      {/* "GULF OF GUINEA" below south coast */}
      <text x="200" y="408" fontSize="8" fontWeight="600"
        fill="#2563EB" opacity="0.35" textAnchor="middle"
        letterSpacing="0.12em" style={{ userSelect:"none" }}>
        GULF OF GUINEA
      </text>

      {/* North arrow */}
      <g transform="translate(470, 34)" opacity="0.55">
        <line x1="0" y1="16" x2="0" y2="-2" stroke="#1E4D8C" strokeWidth="1.2"/>
        <polygon points="0,-8 -4,4 0,1 4,4" fill="#1E4D8C"/>
        <text x="0" y="24" fontSize="8" fill="#1E4D8C"
          textAnchor="middle" fontWeight="800">N</text>
      </g>

      {/* Scale bar */}
      <g transform="translate(358, 404)" opacity="0.45">
        <rect x="0" y="0" width="72" height="2.5" fill="none"
          stroke="#1E4D8C" strokeWidth="0.8"/>
        <rect x="0" y="0" width="36" height="2.5" fill="#1E4D8C" opacity="0.45"/>
        <line x1="0"  y1="0" x2="0"  y2="5" stroke="#1E4D8C" strokeWidth="0.8"/>
        <line x1="36" y1="0" x2="36" y2="4" stroke="#1E4D8C" strokeWidth="0.8"/>
        <line x1="72" y1="0" x2="72" y2="5" stroke="#1E4D8C" strokeWidth="0.8"/>
        <text x="36" y="13" fontSize="7" fill="#1E4D8C"
          textAnchor="middle">0 — 500 km</text>
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Estate registration card
───────────────────────────────────────────────────────────── */
const ESTATES = [
  { name: "Heritage Estate",         mapped: true  },
  { name: "Golf Estate Phase 1",     mapped: true  },
  { name: "Veritage Estate",         mapped: true  },
  { name: "Rangers Estate Phase 1",  mapped: true  },
  { name: "Maryland Estate",         mapped: false },
];

function RegistrationCard({ visible }: { visible: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="rounded-xl overflow-hidden"
      style={{
        border:     "1px solid #E5E7EB",
        boxShadow:  "0 8px 32px rgba(0,0,0,0.08)",
        background: "#FFFFFF",
      }}
    >
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{ borderBottom: "1px solid #F3F4F6" }}
      >
        <Globe size={14} color="#9CA3AF" />
        <span className="flex-1 text-[13px]" style={{ color: "#9CA3AF" }}>
          Search estate or enter GPS coordinates…
        </span>
        <button
          className="px-3 py-1.5 rounded-md text-[12px] font-semibold text-white"
          style={{ background: "#111827" }}
        >
          Register
        </button>
      </div>

      {ESTATES.map((e, i) => (
        <div
          key={e.name}
          className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer"
          style={{ borderBottom: i < ESTATES.length - 1 ? "1px solid #F3F4F6" : "none" }}
        >
          <span className="text-[13px] font-medium" style={{ color: "#111827" }}>
            {e.name}
          </span>
          <div className="flex items-center gap-4">
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
              style={{ color: e.mapped ? "#16A34A" : "#9CA3AF" }}
            >
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: e.mapped ? "#16A34A" : "#D1D5DB",
                display: "inline-block",
              }} />
              {e.mapped ? "Mapped" : "Pending"}
            </span>
            <span className="text-[12px]" style={{ color: "#9CA3AF" }}>Enugu</span>
            <ArrowUpRight size={12} color="#D1D5DB" />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Section
───────────────────────────────────────────────────────────── */
export default function SpatialSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      style={{ background: "#F2F4F7", paddingTop: "96px", paddingBottom: "110px" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.48 }}
        >
          <h2 style={{
            fontSize: "clamp(28px, 3.8vw, 46px)", fontWeight: 700,
            letterSpacing: "-0.025em", lineHeight: 1.1,
            color: "#000000", marginBottom: 14,
          }}>
            Precision mapping across
            <br />Nigeria and West Africa.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.72, color: "#6B7280" }}>
            Every estate, plot, and parcel tracked with GPS precision.
            2.4M+ plots already mapped across Nigeria — one command
            centre for your entire portfolio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* LEFT — atlas map */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                border: "1px solid #D1D5DB", display: "flex",
                alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <MapPin size={13} strokeWidth={1.75} color="#374151" />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>
                Estate coverage
              </h3>
            </div>
            <p className="mb-8" style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280", maxWidth: "38ch" }}>
              Plot every estate across Nigeria with GPS precision.
              2.4M+ plots already mapped — live in the system.
            </p>

            {/* Atlas map image — mix-blend-mode removes the white bg */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/map-atlas.jpg"
              alt="Nigeria atlas map"
              style={{
                width:         "100%",
                display:       "block",
                mixBlendMode:  "multiply",   /* dissolves white → transparent on light bg */
                filter:        "contrast(1.05) saturate(1.1)",
                borderRadius:  8,
              }}
            />
          </motion.div>

          {/* RIGHT — registration card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                border: "1px solid #D1D5DB", display: "flex",
                alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Globe size={13} strokeWidth={1.75} color="#374151" />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>
                Instant registration
              </h3>
            </div>
            <p className="mb-8" style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280", maxWidth: "38ch" }}>
              Register new estates, define plot boundaries, and assign
              allocations in one platform — with zero manual paperwork.
            </p>
            <RegistrationCard visible={inView} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
