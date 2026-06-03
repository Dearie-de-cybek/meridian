"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ClipboardList,
  BadgeCheck,
  ShieldCheck,
  Download,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   4 supplementary capabilities — one per column
───────────────────────────────────────────────────────────── */
const FEATURES = [
  {
    Icon:  ClipboardList,
    title: "Full audit trail",
    desc:  "Every allocation, document upload, and approval is permanently logged. An immutable record for compliance reviews and dispute resolution.",
  },
  {
    Icon:  BadgeCheck,
    title: "One-click verification",
    desc:  "Verify Paystack and Flutterwave payments instantly. Receipts are auto-generated and dispatched directly to the property owner.",
  },
  {
    Icon:  ShieldCheck,
    title: "Role-based access",
    desc:  "Staff see only what their department and grade level permits. Full organisational hierarchy and permission management built in.",
  },
  {
    Icon:  Download,
    title: "Bulk operations",
    desc:  "Generate invoices in bulk, export your entire estate registry, or verify multiple payments in a single action.",
  },
];

/* ─────────────────────────────────────────────────────────────
   Section
───────────────────────────────────────────────────────────── */
export default function CapabilitiesSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      style={{ background: "#FFFFFF", paddingBottom: "110px" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top border + content */}
        <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "80px" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
            {FEATURES.map(({ Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.38, delay: i * 0.08 }}
              >
                {/* Icon + title — same line, matching reference */}
                <div className="flex items-center gap-2.5 mb-3">
                  <div
                    style={{
                      width:       28,
                      height:      28,
                      borderRadius: "50%",
                      border:      "1px solid #D1D5DB",
                      display:     "flex",
                      alignItems:  "center",
                      justifyContent: "center",
                      flexShrink:  0,
                    }}
                  >
                    <Icon size={14} strokeWidth={1.75} color="#374151" />
                  </div>
                  <h3
                    style={{
                      fontSize:   15,
                      fontWeight:  600,
                      color:       "#111827",
                      lineHeight:  1.3,
                    }}
                  >
                    {title}
                  </h3>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize:   14,
                    lineHeight:  1.72,
                    color:       "#6B7280",
                  }}
                >
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
