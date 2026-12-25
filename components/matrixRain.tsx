"use client";

import { useEffect, useRef } from "react";

type Drop = { x: number; y: number; vy: number; len: number; alpha: number };

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let w = 0;
    let h = 0;
    let drops: Drop[] = [];
    let raf = 0;
    let color = "rgb(61, 255, 154)";

    function readColor() {
      const c = getComputedStyle(document.documentElement)
        .getPropertyValue("--rain")
        .trim();
      if (c) color = c;
    }
    readColor();
    const observer = new MutationObserver(readColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    function init() {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.floor(w / (w < 700 ? 36 : 14));
      drops = Array.from({ length: count }, (_, i) => {
        const near = i % 2 === 1;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vy: near ? 3 + Math.random() * 2 : 0.6 + Math.random(),
          len: near ? 14 : 6,
          alpha: near ? 0.5 : 0.2,
        };
      });
    }
    const chars = "CABASH";

    function loop() {
      // fade the old frame towards transparent, so trails work on any background
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      ctx.fillStyle = color;
      for (const d of drops) {
        d.y += d.vy;
        if (d.y > h) {
          d.y = -d.len;
          d.x = Math.random() * w;
        }
        ctx.globalAlpha = d.alpha;
        // ctx.fillRect(d.x, d.y, 2, d.len);
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], d.x, d.y);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(loop);
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(init, 200);
    }

    init();
    if (!reduced) loop();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 h-full w-full opacity-40"
    />
  );
}
