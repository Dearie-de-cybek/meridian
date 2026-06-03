"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   Square avatar — tries <img>, falls back to styled initials.
   Drop real photos into /public/avatars/[slug].jpg to activate.
───────────────────────────────────────────────────────────── */
function Avatar({
  src, initials, bg, size = 40, light = false,
}: {
  src?: string; initials: string; bg: string; size?: number; light?: boolean;
}) {
  const [err, setErr] = useState(false);
  return (
    <div style={{
      width: size, height: size,
      borderRadius: 6,               /* ← square */
      overflow: "hidden",
      flexShrink: 0,
      background: bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.34, fontWeight: 700,
      color: light ? "rgba(255,255,255,0.9)" : "#fff",
      userSelect: "none",
    }}>
      {src && !err ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={initials}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={() => setErr(true)}
        />
      ) : initials}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Org logo badge — square logo treatment for featured cards
───────────────────────────────────────────────────────────── */
function OrgBadge({
  src, name, abbr, bg, textColor = "#fff",
}: {
  src?: string; name: string; abbr: string; bg: string; textColor?: string;
}) {
  const [err, setErr] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 7,
        background: bg, overflow: "hidden", flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 13, fontWeight: 800, color: textColor,
      }}>
        {src && !err ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={name}
            style={{ width: "100%", height: "100%", objectFit: "contain", padding: 4 }}
            onError={() => setErr(true)} />
        ) : abbr}
      </div>
      <span style={{ fontSize: 15, fontWeight: 600, color: textColor, opacity: 0.82 }}>
        {name}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Dark featured card — grayish black (not navy)
───────────────────────────────────────────────────────────── */
function DarkCard() {
  return (
    <div style={{
      background:    "#1C1C1C",   /* grayish black */
      borderRadius:   16,
      padding:        "32px",
      display:        "flex",
      flexDirection:  "column",
      gap:            24,
    }}>
      <OrgBadge
        src="/logos/eshdc.png"   /* drop real logo here */
        name="ESHDC"
        abbr="E"
        bg="#2E8540"
      />

      <p style={{
        fontSize: "1.15rem", fontWeight: 500,
        lineHeight: 1.65, color: "#ffffff", flex: 1,
      }}>
        "Before Meridian, we tracked 2,400 plots across spreadsheets and
        WhatsApp groups. Within two weeks we had complete visibility over
        every allocation, every document, and every naira transacted.
        It changed how we operate."
      </p>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#ffffff", marginBottom: 2 }}>
            Engr. Chukwuemeka Nwosu
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>
            Director of Operations, ESHDC
          </p>
        </div>
        <Avatar
          src="/avatars/chukwuemeka-nwosu.jpg"
          initials="CN"
          bg="#2E8540"
          size={40}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Blue featured card — hero gradient blues
───────────────────────────────────────────────────────────── */
function BlueCard() {
  return (
    <div style={{
      /* Same gradient family as the hero section */
      background:    "linear-gradient(145deg, #00099C 0%, #0046C7 45%, #0062F1 80%, #1A7FFF 100%)",
      borderRadius:   16,
      padding:        "32px",
      display:        "flex",
      flexDirection:  "column",
      gap:            24,
    }}>
      <OrgBadge
        src="/logos/rangers-estate.png"
        name="Rangers Estate"
        abbr="R"
        bg="rgba(255,255,255,0.15)"
      />

      <p style={{
        fontSize: "1.15rem", fontWeight: 500,
        lineHeight: 1.65, color: "#ffffff", flex: 1,
      }}>
        "Our MD asked for a live dashboard showing estate revenue in real
        time. We set it up on Meridian in an afternoon. He hasn't called
        Finance for a manual report since."
      </p>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.88)", marginBottom: 2 }}>
            Chidinma Okafor
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.48)" }}>
            Head of Operations, Rangers Estate Group
          </p>
        </div>
        <Avatar
          src="/avatars/chidinma-okafor.jpg"
          initials="CO"
          bg="rgba(255,255,255,0.18)"
          size={40}
          light
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Standard white card
───────────────────────────────────────────────────────────── */
interface CardData {
  quote:    string;
  name:     string;
  role:     string;
  slug:     string; /* /avatars/[slug].jpg */
  initials: string;
  avatarBg: string;
}

function WhiteCard({ quote, name, role, slug, initials, avatarBg }: CardData) {
  return (
    <div style={{
      background:    "#ffffff",
      borderRadius:   12,
      border:         "1px solid #E5E7EB",
      padding:        "24px",
      display:        "flex",
      flexDirection:  "column",
      gap:            20,
    }}>
      <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#374151", flex: 1 }}>
        "{quote}"
      </p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 2 }}>
            {name}
          </p>
          <p style={{ fontSize: 12, color: "#9CA3AF" }}>{role}</p>
        </div>
        <Avatar
          src={`/avatars/${slug}.jpg`}
          initials={initials}
          bg={avatarBg}
          size={38}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Section
───────────────────────────────────────────────────────────── */
export default function TestimonialsSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const col = (i: number) => ({
    initial:    { opacity: 0, y: 20 },
    animate:    inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay: i * 0.12 },
  });

  return (
    <section
      ref={ref}
      style={{ background: "#F4F5F7", paddingTop: "100px", paddingBottom: "110px" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.48 }}
        >
          <h2 style={{
            fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 700,
            letterSpacing: "-0.025em", lineHeight: 1.15,
            color: "#000000", marginBottom: 12,
          }}>
            Trusted by real estate organisations
            <br />across Nigeria.
          </h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.7, color: "#6B7280" }}>
            From government housing agencies to private developers — teams
            that manage at scale trust Meridian.
          </p>
        </motion.div>

        {/* 3-column masonry */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, alignItems: "start" }}>

          {/* COL 1 */}
          <motion.div style={{ display: "flex", flexDirection: "column", gap: 16 }} {...col(0)}>
            <DarkCard />
            <WhiteCard
              quote="Double allocations used to be our biggest legal headache. We've had zero disputes since deploying Meridian."
              name="Arc. Samuel Eze"
              role="Managing Director, Veritage Estates"
              slug="samuel-eze"
              initials="SE"
              avatarBg="#7C3AED"
            />
          </motion.div>

          {/* COL 2 */}
          <motion.div style={{ display: "flex", flexDirection: "column", gap: 16 }} {...col(1)}>
            <WhiteCard
              quote="We went live in under 90 minutes. The GIS mapping alone replaced three months of manual surveying work."
              name="Alhaji Musa Ibrahim"
              role="General Manager, Heritage Property Group"
              slug="musa-ibrahim"
              initials="MI"
              avatarBg="#1E4D8C"
            />
            <WhiteCard
              quote="The document vault replaced our entire filing room overnight. 18 years of records — fully searchable in seconds."
              name="Barrister Tobi Adegoke"
              role="Legal Director, Lagos State Dev. Corp."
              slug="tobi-adegoke"
              initials="TA"
              avatarBg="#D97706"
            />
            <WhiteCard
              quote="Workflow approvals now happen in hours, not weeks. Staff no longer chase signatures on paper memos."
              name="Dr. Funmi Adeyemi"
              role="Head of Administration, Federal Housing Authority"
              slug="funmi-adeyemi"
              initials="FA"
              avatarBg="#BE185D"
            />
          </motion.div>

          {/* COL 3 */}
          <motion.div style={{ display: "flex", flexDirection: "column", gap: 16 }} {...col(2)}>
            <WhiteCard
              quote="Our finance team now verifies payments in seconds. The Paystack integration is seamless — receipts go out automatically."
              name="Mrs. Adaobi Okonkwo"
              role="Chief Finance Officer, Crown Estate Managers"
              slug="adaobi-okonkwo"
              initials="AO"
              avatarBg="#0F8B8D"
            />
            <BlueCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
