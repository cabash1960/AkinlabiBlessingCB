"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const CARDS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "other-side", label: "The Other Side" },
  { id: "contact", label: "Contact" },
];

export default function CardHand() {
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const mid = (CARDS.length - 1) / 2;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    history.replaceState(
      null,
      "",
      open ? `#${open}` : window.location.pathname,
    );
  }, [open]);

  return (
    <>
      <div
        style={{
          position: "fixed",
          bottom: 40,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          height: 220,
        }}
      >
        {CARDS.map((c, i) => {
          const off = i - mid;
          const isHover = hovered === c.id;
          return (
            <motion.button
              key={c.id}
              layoutId={`card-${c.id}`}
              onClick={() => setOpen(c.id)}
              onMouseEnter={() => setHovered(c.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(c.id)}
              onBlur={() => setHovered(null)}
              animate={{
                rotate: isHover ? 0 : off * 8,
                x: off * 90,
                y: isHover ? -30 : Math.abs(off) * 14,
              }}
              style={{
                position: "absolute",
                width: 150,
                height: 210,
                borderRadius: 16,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--ink)",
                cursor: "pointer",
                zIndex: isHover ? 10 : i,
                opacity: open === c.id ? 0 : 1,
              }}
            >
              {c.label}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            layoutId={`card-${open}`}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 20,
              background: "var(--surface)",
              color: "var(--ink)",
              padding: 48,
              borderRadius: 0,
            }}
          >
            <button onClick={() => setOpen(null)}>esc</button>
            <h2>{CARDS.find((c) => c.id === open)?.label}</h2>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
