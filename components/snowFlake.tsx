"use client";

import { useEffect, useRef } from "react";

export default function SnowFlake() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();

    let lastW = window.innerWidth;

    function onResize() {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      resize();
    }

    const flakes: {
      x: number;
      y: number;
      vy: number;
      phase: number;
      sway: number;
      r: number;
      alpha: number;
    }[] = [];

    for (let i = 0; i < 400; i++) {
      const depth = Math.random();
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        phase: Math.random() * Math.PI * 2,
        r: 1 + depth * 3,
        vy: 0.5 + depth * 2,
        sway: 0.2 + depth * 0.5,
        alpha: 0.3 + depth * 0.7,
      });
    }

    let raf = 0;
    let color = "white";

    function readColor() {
      const c = getComputedStyle(document.documentElement)
        .getPropertyValue("--snow")
        .trim();
      if (c) color = c;
    }
    readColor();
    const observer = new MutationObserver(readColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let time = 0;
    function loop() {
      time += 0.02;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = color;
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(time + f.phase) * f.sway;

        if (f.y > canvas.height) {
          f.y = 0;
        }
        if (f.x > canvas.width) {
          f.x = Math.random() * canvas.width;
        }
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    }

    loop();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.addEventListener("resize", onResize);
    };
  }, []);
  return (
    <div>
      <canvas
        ref={canvasRef}
        className="pointer-events-none inset-0 fixed"
      ></canvas>
    </div>
  );
}
