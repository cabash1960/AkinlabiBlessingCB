"use client";

import { useEffect, useState } from "react";
import { ToggleSwitch } from "./toggleSwitch";

import SocialLinks from "./socialLinks";

type Props = {
  stages: number;
  theme: string | undefined;
  onToggleTheme: () => void;
};

const btn =
  "pointer-events-auto min-h-11 min-w-11 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent px-3 font-mono text-xs tracking-wide text-[var(--muted)] transition-colors hover:text-[var(--ink)]";

export default function Hud({ stages, theme, onToggleTheme }: Props) {
  const [stage, setStage] = useState(1);

  useEffect(() => {
    function onScroll() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? (window.scrollY / maxScroll) * (stages - 1) : 0;
      setStage(Math.min(Math.round(progress), stages - 1) + 1);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [stages]);

  function skip() {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between pt-[max(1.5rem,env(safe-area-inset-top))] pr-[max(1.5rem,env(safe-area-inset-right))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(1.5rem,env(safe-area-inset-left))] font-mono text-xs tracking-wide text-[var(--muted)]">
      {/* top row */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[var(--ink)] ">cabash.dev</div>
          <div className="hidden  text-sm sm:block">
            Frontend developer · Lagos
          </div>
          <SocialLinks theme={theme} onToggleTheme={onToggleTheme} />
        </div>
        <ToggleSwitch theme={theme} onToggle={onToggleTheme} />
      </div>

      {/* bottom row */}
      <div className="flex items-end justify-between gap-4">
        <div>
          {pad(stage)} / {pad(stages)}
        </div>

        <button className={btn} onClick={skip}>
          skip →
        </button>
      </div>
    </div>
  );
}
