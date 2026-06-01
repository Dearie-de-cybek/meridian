"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, Menu, X, LayoutGrid,
  Map, FolderOpen, GitMerge, BarChart3,
  Building2, Ruler, Users, SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

/* ─────────────────────────────────────────────────────────────
   Tokens — dark nav palette
───────────────────────────────────────────────────────────── */
const NAV_TEXT       = "rgba(255,255,255,0.75)";
const NAV_TEXT_HOVER = "#ffffff";
const NAV_BG         = "rgba(0,0,30,0.82)";       /* #00001E base */
const NAV_BG_SCROLL  = "rgba(0,0,30,0.97)";
const NAV_BORDER     = "rgba(255,255,255,0.07)";
const NAV_BORDER_SCR = "rgba(255,255,255,0.10)";
const SEPARATOR      = "rgba(255,255,255,0.10)";

/* ─────────────────────────────────────────────────────────────
   Nav data
───────────────────────────────────────────────────────────── */
interface DropdownItem {
  label: string;
  sub:   string;
  href:  string;
  icon:  LucideIcon;
  color: string;
}
interface NavItem {
  label:     string;
  href?:     string;
  dropdown?: DropdownItem[];
}

const NAV: NavItem[] = [
  {
    label: "Platform",
    dropdown: [
      { label: "GIS Command",            sub: "GPS plot mapping & estate visualisation", href: "#gis",      icon: Map,              color: "#3B82F6" },  /* vivid blue   */
      { label: "Document Vault",         sub: "Centralised document archive & search",   href: "#docs",     icon: FolderOpen,        color: "#06B6D4" },  /* vivid cyan   */
      { label: "Workflow Engine",        sub: "Digital memos, approvals & routing",      href: "#workflow", icon: GitMerge,          color: "#22C55E" },  /* vivid green  */
      { label: "Financial Intelligence", sub: "Payments, receipts & live dashboards",    href: "#finance",  icon: BarChart3,         color: "#F59E0B" },  /* vivid amber  */
    ],
  },
  {
    label: "Modules",
    dropdown: [
      { label: "Estate Registry",   sub: "Full estate profiles & infrastructure",     href: "#registry", icon: Building2,         color: "#60A5FA" },  /* light blue   */
      { label: "Building Plans",    sub: "Architecture submissions & digital stamps",  href: "#plans",    icon: Ruler,             color: "#34D399" },  /* emerald      */
      { label: "Staff & KYC",       sub: "Role-based directories & identity checks",   href: "#staff",    icon: Users,             color: "#A78BFA" },  /* violet       */
      { label: "Configuration Hub", sub: "Fees, templates & gateway settings",         href: "#config",   icon: SlidersHorizontal, color: "#E2E8F0" },  /* near-white   */
    ],
  },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing",   href: "#pricing"   },
  { label: "Resources", href: "#resources" },
  { label: "Contact",   href: "#contact"   },
];

/* ─────────────────────────────────────────────────────────────
   Dropdown panel — dark, matches navbar
───────────────────────────────────────────────────────────── */
const DD_BG     = "#00071A";
const DD_HOVER  = "rgba(255,255,255,0.06)";
const DD_LABEL  = "rgba(255,255,255,0.45)";  /* white shade — section header  */
const DD_TITLE  = "rgba(255,255,255,0.96)";  /* white shade — item title      */
const DD_SUB    = "rgba(255,255,255,0.55)";  /* white shade — item sub-text   */

function DropdownPanel({ items, label }: { items: DropdownItem[]; label: string }) {
  return (
    <div className="p-3" style={{ background: DD_BG }}>
      <p
        className="px-2 pb-2 text-[10px] font-semibold tracking-[0.12em] uppercase"
        style={{ color: DD_LABEL }}
      >
        {label}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px" }}>
        {items.map((d) => {
          const Icon = d.icon;
          return (
            <Link
              key={d.label}
              href={d.href}
              className="flex items-start gap-3 rounded-lg p-2.5 transition-colors duration-100"
              style={{ textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = DD_HOVER)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div
                className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                style={{
                  background: `${d.color}20`,
                  border: `1px solid ${d.color}35`,
                }}
              >
                <Icon size={15} strokeWidth={1.75} style={{ color: d.color }} />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold leading-tight" style={{ color: DD_TITLE }}>
                  {d.label}
                </p>
                <p className="text-[11px] mt-0.5 leading-snug" style={{ color: DD_SUB }}>
                  {d.sub}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Header
───────────────────────────────────────────────────────────── */
export default function Header() {
  const [scrolled,   setScrolled]   = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const h = scrolled ? "56px" : "60px";

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
        style={{
          height: h,
          background: scrolled ? NAV_BG_SCROLL : NAV_BG,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: `1px solid ${scrolled ? NAV_BORDER_SCR : NAV_BORDER}`,
          boxShadow: scrolled ? "0 1px 16px rgba(0,0,0,0.35)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-full gap-8">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0" style={{ textDecoration: "none" }}>
            <div
              className="w-[28px] h-[28px] rounded-[6px] flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--primary)", boxShadow: "0 0 12px rgba(30,77,140,0.5)" }}
            >
              <LayoutGrid size={13} strokeWidth={2.5} color="#ffffff" />
            </div>
            <div className="flex flex-col leading-none gap-px">
              <span className="text-[14.5px] font-bold tracking-[0.09em] uppercase" style={{ color: "#ffffff" }}>
                Meridian
              </span>
              <span className="text-[9px] tracking-[0.11em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
                Real Estate Intelligence
              </span>
            </div>
          </Link>

          {/* ── Logo / nav separator — full height ── */}
          <div
            className="hidden lg:block flex-shrink-0 self-stretch"
            style={{ width: 1, background: SEPARATOR }}
          />

          {/* ── Desktop nav ── */}
          <nav
            className="hidden lg:flex items-center gap-0 flex-1 justify-center"
            onMouseLeave={() => setActiveMenu(null)}
          >
            {NAV.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="relative" onMouseEnter={() => setActiveMenu(item.label)}>
                  <button
                    className="flex items-center gap-[5px] px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-150"
                    style={{
                      color: activeMenu === item.label ? NAV_TEXT_HOVER : NAV_TEXT,
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                    <ChevronDown
                      size={13}
                      strokeWidth={2.2}
                      style={{
                        color: activeMenu === item.label ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.35)",
                        transform: activeMenu === item.label ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.18s ease",
                      }}
                    />
                  </button>

                  <AnimatePresence>
                    {activeMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.14, ease: "easeOut" }}
                        className="absolute mt-1 rounded-xl overflow-hidden"
                        style={{
                          top: "100%",
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: 440,
                          background: DD_BG,
                          border: "1px solid rgba(255,255,255,0.09)",
                          boxShadow: "0 24px 60px rgba(0,0,0,0.7), 0 4px 16px rgba(0,0,0,0.4)",
                        }}
                      >
                        <DropdownPanel items={item.dropdown} label={item.label} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  className="px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-150"
                  style={{ color: NAV_TEXT, textDecoration: "none" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = NAV_TEXT_HOVER)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = NAV_TEXT)}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            {/* Sign in style */}
            <Link
              href="#demo"
              className="px-4 py-2 text-[13.5px] font-medium transition-colors duration-150"
              style={{ color: NAV_TEXT, textDecoration: "none" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = NAV_TEXT_HOVER)}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = NAV_TEXT)}
            >
              Book Demo
            </Link>

            {/* Sign up style — outlined */}
            <Link
              href="#trial"
              className="px-4 py-[7px] text-[13.5px] font-semibold rounded-md transition-all duration-150"
              style={{
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.28)",
                background: "rgba(255,255,255,0.06)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(255,255,255,0.12)";
                el.style.borderColor = "rgba(255,255,255,0.45)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(255,255,255,0.06)";
                el.style.borderColor = "rgba(255,255,255,0.28)";
              }}
            >
              Start Free Trial
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="lg:hidden p-2 rounded-md"
            style={{ color: "rgba(255,255,255,0.8)" }}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed z-40 left-0 right-0 overflow-hidden"
            style={{
              top: h,
              background: "rgba(11,17,32,0.98)",
              borderBottom: `1px solid ${NAV_BORDER}`,
              boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            }}
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV.map((item) => (
                <div key={item.label}>
                  {item.dropdown ? (
                    <div className="mb-1">
                      <p className="px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>
                        {item.label}
                      </p>
                      {item.dropdown.map((d) => {
                        const Icon = d.icon;
                        return (
                          <Link
                            key={d.label}
                            href={d.href}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg"
                            style={{ textDecoration: "none" }}
                            onClick={() => setMobileOpen(false)}
                          >
                            <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: `${d.color}20` }}>
                              <Icon size={13} strokeWidth={1.75} style={{ color: d.color }} />
                            </div>
                            <span className="text-[13px] font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>
                              {d.label}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ) : (
                    <Link
                      href={item.href!}
                      className="block px-3 py-2.5 text-[13.5px] font-medium rounded-md"
                      style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="mt-3 pt-4 flex flex-col gap-2" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <Link href="#demo" className="w-full py-2.5 text-center text-[13.5px] font-medium rounded-md" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }} onClick={() => setMobileOpen(false)}>
                  Book Demo
                </Link>
                <Link href="#trial" className="w-full py-2.5 text-center text-[13.5px] font-semibold rounded-md" style={{ color: "#ffffff", border: "1px solid rgba(255,255,255,0.25)", textDecoration: "none" }} onClick={() => setMobileOpen(false)}>
                  Start Free Trial
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
