"use client";

import ParticleText from "@/components/particleText";
import { useEffect, useState } from "react";

import CardHand from "./cardHand";
import Hud from "./hud";
import ScrollDirection from "./scrollDirection";
import MatrixRain from "./matrixRain";
import { useTheme } from "next-themes";
import { CARDS } from "@/lib/cardData";

const texts = [
  "I'M BLESSING",
  "A FRONTEND DEVELOPER",
  "LETS PLAY A GAME",
  "PICK A CARD",
];
const SECTIONS = ["PROJECTS", "EXPERIENCE", "THE OTHER SIDE", "CONTACT"];

export default function Hero() {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const theme: "dark" | "light" = resolvedTheme === "light" ? "light" : "dark";

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <section style={{ height: `${texts.length * 100}vh` }}>
      <MatrixRain />
      <Hud
        stages={texts.length}
        theme={mounted ? resolvedTheme : undefined}
        onToggleTheme={toggleTheme}
      />
      <ParticleText
        texts={texts}
        theme={theme}
        extra={SECTIONS}
        focus={open ? CARDS.findIndex((c) => c.id === open) : null}
      />
      <CardHand open={open} isOpen={setOpen} stages={texts.length} />

      <ScrollDirection />
    </section>
  );
}
