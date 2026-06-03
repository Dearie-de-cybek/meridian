"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Zap, Building2, RefreshCw, Globe } from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Left UI card — Bulk operations
───────────────────────────────────────────────────────────── */
function BulkCard() {
  const rows = [
    { name: "Heritage Estate",        plots: 45,  checked: true  },
    { name: "Golf Estate Phase 1",    plots: 128, checked: true  },
    { name: "Veritage Estate",        plots: 67,  checked: true  },
    { name: "Rangers Estate Phase 1", plots: 203, checked: false },
  ];

  const Checkbox = ({ checked }: { checked: boolean }) => (
    <div style={{
      width: 16, height: 16, borderRadius: 4, flexShrink: 0,
      background:  checked ? "#111827" : "transparent",
      border:      `1.5px solid ${checked ? "#111827" : "#D1D5DB"}`,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      {checked && (
        <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
          <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );

  return (
    <div className="rounded-xl overflow-hidden" style={{
      border:     "1px solid #E5E7EB",
      boxShadow:  "0 4px 20px rgba(0,0,0,0.06)",
      background: "#FFFFFF",
    }}>
      {/* Select-all header */}
      <div className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: "1px solid #F3F4F6" }}>
        <div className="flex items-center gap-2.5">
          {/* Indeterminate checkbox */}
          <div style={{
            width: 16, height: 16, borderRadius: 4, background: "#111827",
            border: "1.5px solid #111827", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 8, height: 1.5, background: "white", borderRadius: 1 }}/>
          </div>
          <span className="text-[13px] font-medium" style={{ color: "#111827" }}>
            All estates
          </span>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md"
          style={{ background: "#F3F4F6", color: "#6B7280" }}>
          240 plots selected
        </span>
      </div>

      {/* Estate rows */}
      {rows.map((r) => (
        <div key={r.name}
          className="flex items-center justify-between px-4 py-2.5"
          style={{ borderBottom: "1px solid #F3F4F6" }}>
          <div className="flex items-center gap-2.5">
            <Checkbox checked={r.checked} />
            <span className="text-[12.5px]" style={{ color: "#111827" }}>{r.name}</span>
          </div>
          <span className="text-[11px]" style={{ color: "#9CA3AF" }}>{r.plots} plots</span>
        </div>
      ))}

      {/* Action row */}
      <div className="flex items-center gap-2.5 px-4 py-3">
        <button className="flex-1 py-2 rounded-lg text-[12px] font-semibold transition-colors"
          style={{ border: "1px solid #E5E7EB", color: "#374151", background: "#FAFAFA" }}>
          Generate Invoices
        </button>
        <button className="flex-1 py-2 rounded-lg text-[12px] font-semibold text-white"
          style={{ background: "#111827" }}>
          Allocate Selected
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Right UI card — Automated workflow settings
───────────────────────────────────────────────────────────── */
function Toggle({ on }: { on: boolean }) {
  return (
    <div style={{
      width: 38, height: 22, borderRadius: 11, flexShrink: 0,
      background: on ? "#2563EB" : "#D1D5DB",
      position: "relative",
    }}>
      <div style={{
        width: 18, height: 18, borderRadius: "50%", background: "white",
        position: "absolute",
        top: 2, right: on ? 2 : "auto", left: on ? "auto" : 2,
        boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
      }} />
    </div>
  );
}

function WorkflowCard() {
  return (
    <div className="rounded-xl overflow-hidden" style={{
      border:     "1px solid #E5E7EB",
      boxShadow:  "0 4px 20px rgba(0,0,0,0.06)",
      background: "#FFFFFF",
    }}>
      {/* Auto-verification */}
      <div className="px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
        <div className="flex items-start justify-between gap-4 mb-1.5">
          <p className="text-[13px] font-semibold" style={{ color: "#111827" }}>
            Auto-verification
          </p>
          <Toggle on={true} />
        </div>
        <p className="text-[12px] leading-relaxed" style={{ color: "#9CA3AF", maxWidth: "34ch" }}>
          Verify Paystack and Flutterwave payments automatically when
          the gateway confirms receipt.
        </p>
      </div>

      {/* Escalation timeout */}
      <div className="px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
        <p className="text-[13px] font-semibold mb-1.5" style={{ color: "#111827" }}>
          Escalation timeout
        </p>
        <p className="text-[12px] leading-relaxed mb-3" style={{ color: "#9CA3AF", maxWidth: "34ch" }}>
          Time before a pending approval is automatically escalated
          to management.
        </p>
        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ border: "1px solid #E5E7EB", background: "#FAFAFA" }}>
          <span className="text-[14px] font-bold" style={{ color: "#111827" }}>48</span>
          <span className="text-[12px]" style={{ color: "#9CA3AF" }}>hours</span>
        </div>
      </div>

      {/* Owner notifications */}
      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-4 mb-1.5">
          <p className="text-[13px] font-semibold" style={{ color: "#111827" }}>
            Owner notifications
          </p>
          <Toggle on={true} />
        </div>
        <p className="text-[12px] leading-relaxed" style={{ color: "#9CA3AF", maxWidth: "34ch" }}>
          Notify property owners automatically when their allocation
          or payment status changes.
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   3-column mini features
───────────────────────────────────────────────────────────── */
const MINI = [
  {
    Icon:  Building2,
    title: "Unlimited scale",
    desc:  "No caps on estates, plots, documents, or users. Meridian grows with your organisation — no tier upgrades needed.",
  },
  {
    Icon:  RefreshCw,
    title: "Real-time sync",
    desc:  "Every allocation, payment, and document update propagates instantly across your entire organisation.",
  },
  {
    Icon:  Globe,
    title: "Multi-location",
    desc:  "Manage estates across multiple states, cities, or countries from a single command centre.",
  },
];

/* ─────────────────────────────────────────────────────────────
   Section
───────────────────────────────────────────────────────────── */
export default function ScaleSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const stagger = (i: number) => ({
    initial:    { opacity: 0, y: 16 },
    animate:    inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.42, delay: i * 0.1 },
  });

  return (
    <section ref={ref} style={{ background: "#FFFFFF", paddingTop: "100px" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── Heading ── */}
        <motion.div className="mb-16 max-w-2xl" {...stagger(0)}>
          <h2 style={{
            fontSize: "clamp(30px, 4vw, 52px)", fontWeight: 700,
            letterSpacing: "-0.03em", lineHeight: 1.1,
            color: "#000000", marginBottom: 14,
          }}>
            Manage at scale,
            <br />without the chaos.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.72, color: "#6B7280", maxWidth: "54ch" }}>
            From 50 plots to 50,000 — Meridian handles the complexity so your team
            stays focused. Bulk operations, automated approvals, and real-time
            visibility across your whole organisation.
          </p>
        </motion.div>

        {/* ── Two feature columns ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">

          {/* LEFT — Bulk operations */}
          <motion.div {...stagger(1)}>
            <div className="flex items-center gap-2.5 mb-3">
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                border: "1px solid #D1D5DB", display: "flex",
                alignItems: "center", justifyContent: "center",
              }}>
                <Layers size={13} strokeWidth={1.75} color="#374151" />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>
                Bulk operations
              </h3>
            </div>
            <p className="mb-6" style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280", maxWidth: "44ch" }}>
              Allocate plots, verify payments, and generate invoices in bulk.
              Handle thousands of records in a single action — no more
              one-by-one manual updates.
            </p>
            <BulkCard />
          </motion.div>

          {/* RIGHT — Automated workflows */}
          <motion.div {...stagger(2)}>
            <div className="flex items-center gap-2.5 mb-3">
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                border: "1px solid #D1D5DB", display: "flex",
                alignItems: "center", justifyContent: "center",
              }}>
                <Zap size={13} strokeWidth={1.75} color="#374151" />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>
                Automated workflows
              </h3>
            </div>
            <p className="mb-6" style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280", maxWidth: "44ch" }}>
              Set rules for automatic payment verification, approval escalations,
              and owner notifications. The system works even when your team
              is off the clock.
            </p>
            <WorkflowCard />
          </motion.div>
        </div>

        {/* ── 3-col mini strip ── */}
        <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "64px", paddingBottom: "80px" }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
            {MINI.map(({ Icon, title, desc }, i) => (
              <motion.div key={title} {...stagger(3 + i)}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    border: "1px solid #D1D5DB", display: "flex",
                    alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={13} strokeWidth={1.75} color="#374151" />
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>{title}</h3>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280" }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom rule */}
        <div style={{ borderTop: "1px solid #E5E7EB" }} />
      </div>
    </section>
  );
}
