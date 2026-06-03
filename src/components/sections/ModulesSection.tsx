"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   Tab data — each tab owns an image + copy
───────────────────────────────────────────────────────────── */
const TABS = [
  {
    id:    "gis",
    title: "GIS Command Center",
    desc:  "Map every estate with GPS precision. View plot allocations, boundaries, and infrastructure nodes on a live interactive map — all updated in real time.",
    image: "/GIS_command.png",
  },
  {
    id:    "estate",
    title: "Estate Registry",
    desc:  "Your full portfolio in one searchable list. Every estate has a complete digital profile with spatial status, asset ID, and GPS coordinates always current.",
    image: "/estate-registry.png",
  },
  {
    id:    "memos",
    title: "Memos & Approvals",
    desc:  "Replace WhatsApp chains with a fully traceable memo system. Compose, sign digitally, and route to any department. Every approval is logged with a timestamp.",
    image: "/memo.png",
  },
  {
    id:    "finance",
    title: "Financial Intelligence",
    desc:  "Track every naira from allocation to settlement. Verify Paystack and Flutterwave payments in one click, generate bulk invoices, and watch revenue update live.",
    image: "/financcial-intelligence.png",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

/* ─────────────────────────────────────────────────────────────
   Section
───────────────────────────────────────────────────────────── */
export default function ModulesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView     = useInView(sectionRef, { once: true, margin: "-60px" });

  const [activeId, setActiveId]   = useState<TabId>("gis");
  const [indicator, setIndicator] = useState({ top: 0, height: 0 });
  const [mounted,   setMounted]   = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeTab  = TABS.find(t => t.id === activeId) ?? TABS[0];
  const activeIdx  = TABS.findIndex(t => t.id === activeId);

  /* Measure tab position and animate indicator */
  useEffect(() => {
    const el = tabRefs.current[activeIdx];
    if (!el) return;
    setIndicator({ top: el.offsetTop, height: el.offsetHeight });
    if (!mounted) setMounted(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  return (
    <section
      ref={sectionRef}
      style={{ background: "#FFFFFF", paddingTop: "100px", paddingBottom: "120px" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── Heading ── */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.48 }}
        >
          <h2
            style={{
              fontSize:      "clamp(28px, 3.5vw, 44px)",
              fontWeight:    700,
              letterSpacing: "-0.025em",
              lineHeight:    1.1,
              color:         "#000000",
              marginBottom:  14,
            }}
          >
            Everything your organisation
            <br />needs, built in.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "#6B7280", maxWidth: "52ch" }}>
            From GIS mapping to financial intelligence, every module is
            purpose-built for the way Nigerian real estate organisations
            actually operate.
          </p>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] gap-16 lg:gap-20 items-start">

          {/* LEFT — clickable tab list */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Container: position:relative so offsetTop of children is relative to this */}
            <div ref={listRef} className="relative" style={{ paddingLeft: 22 }}>

              {/* Static grey track — full height of the list */}
              <div
                style={{
                  position:   "absolute",
                  left:        0,
                  top:         0,
                  bottom:      0,
                  width:       1,
                  background:  "#E5E7EB",
                }}
              />

              {/* Animated indicator line — travels to active tab */}
              <motion.div
                animate={{ top: indicator.top, height: indicator.height }}
                transition={{
                  duration: 0.38,
                  ease:     [0.22, 1, 0.36, 1],
                }}
                style={{
                  position:   "absolute",
                  left:        0,
                  width:       2,
                  background:  "#0A0A0A",
                  /* No opacity:0 → avoids flash on first render */
                  opacity:     mounted ? 1 : 0,
                }}
              />

              {/* Tab items */}
              {TABS.map((tab, i) => {
                const active = tab.id === activeId;
                return (
                  <div
                    key={tab.id}
                    ref={el => { tabRefs.current[i] = el; }}
                    onClick={() => setActiveId(tab.id)}
                    style={{
                      paddingTop:    22,
                      paddingBottom: 22,
                      cursor:        "pointer",
                    }}
                  >
                    <p
                      style={{
                        fontSize:   16,
                        fontWeight:  active ? 700 : 500,
                        color:       active ? "#000000" : "#374151",
                        marginBottom: 6,
                        transition: "color 0.2s, font-weight 0.1s",
                      }}
                    >
                      {tab.title}
                    </p>
                    <p
                      style={{
                        fontSize:   14,
                        lineHeight:  1.68,
                        color:       active ? "#374151" : "#9CA3AF",
                        transition: "color 0.2s",
                        maxWidth:   "38ch",
                      }}
                    >
                      {tab.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT — crossfading tilted screenshot */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ position: "relative" }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1,    y: 0 }}
                exit={   { opacity: 0, scale: 0.97, y: -8 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
                style={{
                  /* Slight clockwise tilt — matches the Laravel Cloud reference */
                  transform:       "rotate(-5deg)",
                  transformOrigin: "center center",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeTab.image}
                  alt={activeTab.title}
                  style={{
                    width:        "100%",
                    display:      "block",
                    borderRadius: 12,
                    border:       "1px solid #E5E7EB",
                    boxShadow: [
                      "0 24px 64px rgba(0,0,0,0.10)",
                      "0  4px 16px rgba(0,0,0,0.06)",
                    ].join(", "),
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
