"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CARDS } from "@/lib/cardData";
type CardProps = {
  isOpen: (id: string | null) => void;
  open: string | null;
  stages: number;
};

export default function CardHand({ isOpen, open, stages }: CardProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [vw, setVw] = useState(1024);
  const mid = (CARDS.length - 1) / 2;

  // card size comes from screen width: the whole fan is about 1.9 card-widths wide
  const cardW = Math.min(300, (vw - 32) / 1.9);
  const cardH = cardW * 1.4;
  const spread = cardW * 0.3;
  const tilt = vw < 640 ? 6 : 8;

  useEffect(() => {
    function onResize() {
      setVw(window.innerWidth);
    }
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    function check() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? (window.scrollY / maxScroll) * (stages - 1) : 0;
      setVisible(progress > stages - 1.5);
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [stages]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") isOpen(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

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
        className={`fixed inset-x-0 bottom-0 z-10 transition-opacity duration-500 px-4 ${
          visible
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        style={{ height: cardH * 0.8 }}
      >
        {CARDS.map((c, i) => {
          const off = i - mid;
          const isHover = hovered === c.id;
          const Icon = c.icon;
          return (
            <motion.button
              key={c.id}
              layoutId={`card-${c.id}`}
              onClick={() => isOpen(c.id)}
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setHovered(c.id)
              }
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(c.id)}
              onBlur={() => setHovered(null)}
              animate={{
                rotate: isHover ? 0 : off * tilt,
                x: off * spread,
                y: isHover ? -30 : Math.abs(off) * 14,
              }}
              className="absolute left-1/2  cursor-pointer flex flex-col justify-items-start gap-4  border-dashed border border-[var(--border)] bg-[var(--surface)]/70 p-4 text-left text-[var(--ink)]"
              style={{
                width: cardW,
                height: cardH,
                bottom: -cardH * 0.2,
                marginLeft: -cardW / 2,
                borderRadius: 16,
                zIndex: isHover ? 10 : i,
                opacity: open === c.id ? 0 : 1,
              }}
            >
              <div className="flex flex-col gap-3 ">
                <span className="font-mono text-xs text-[var(--muted)] ">
                  0{i + 1}
                </span>
                <span
                  className={`text-lg font-semibold sm:text-xl text-[var(--card-${c.color})]`}
                >
                  {c.label}
                </span>
              </div>

              <Icon className="w-[64px]  " />
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            layoutId={`card-${open}`}
            className="fixed inset-x-0 bottom-0 top-[30vh] z-20 overflow-y-auto bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-6 text-[var(--ink)] sm:p-12"
            style={{ borderRadius: "24px 24px 0 0" }}
          >
            <button
              onClick={() => isOpen(null)}
              className="min-h-11 min-w-11 cursor-pointer rounded-lg border border-[var(--border)] px-3 font-mono text-xs text-[var(--muted)] hover:text-[var(--ink)]"
            >
              esc
            </button>
            <h2 className="mt-6 text-2xl font-semibold sm:text-4xl">
              {CARDS.find((c) => c.id === open)?.label}
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
