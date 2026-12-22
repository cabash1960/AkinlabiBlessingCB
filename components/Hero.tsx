"use client";

import ParticleText from "@/components/particleText";
import { useEffect, useState } from "react";

import { ToggleSwitch } from "./toggleSwitch";
import CardHand from "./cardHand";

const texts = ["CABASH", "I BUILD INTERFACES", "PICK A CARD"];

export default function Hero() {
  const [theme, settheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia(`(prefer-color-scheme:dark))`).matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    settheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <section style={{ height: `${texts.length * 100}vh` }}>
      <ToggleSwitch theme={theme} onToggle={toggleTheme} />
      <CardHand />
      <ParticleText texts={texts} theme={theme} />
    </section>
  );
}
