"use client";

import { useEffect, useRef } from "react";

type Theme = "dark" | "light";

const PALETTES = {
  dark: {
    blend: "lighter" as GlobalCompositeOperation,
    a: "rgb(255, 100, 20)",
    b: "rgb(255, 185, 70)",
    c: "rgb(255, 240, 225)",
  },

  light: {
    blend: "source-over" as GlobalCompositeOperation,
    a: " rgba(217, 72, 15, 0.75)",
    b: " rgba(60, 90, 200, 0.6)",
    c: "rgb(28, 21, 18)",
  },
};

type Props = {
  texts: string[];
  theme: "dark" | "light";
  focus: number | null;
  extra: string[];
};
type Pt = { x: number; y: number };
type Particle = {
  x: number;
  y: number;

  pts: Pt[]; // one target per text
  rx: number;
  ry: number; // random scatter direction
  ease: number;
  jx: number;
  jy: number; // grain shake
};

function samplePoints(
  text: string,
  w: number,
  h: number,
  gap: number,
  yOff = 0,
): Pt[] {
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const o = off.getContext("2d")!;

  let size = 160;
  o.font = `bold ${size}px sans-serif`;
  while (o.measureText(text).width > w * 0.85 && size > 20) {
    size -= 4;
    o.font = `bold ${size}px sans-serif`;
  }
  o.fillStyle = "white";
  o.textAlign = "center";
  o.textBaseline = "middle";
  o.fillText(text, w / 2, h / 2 + yOff);

  const data = o.getImageData(0, 0, w, h).data;
  const pts: Pt[] = [];
  for (let y = 0; y < h; y += gap) {
    for (let x = 0; x < w; x += gap) {
      if (data[(y * w + x) * 4 + 3] > 128) pts.push({ x, y });
    }
  }
  // shuffle so extra particles spread evenly when texts differ in size
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  return pts;
}

export default function ParticleText({ texts, theme, focus, extra }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<Theme>(theme);
  const focusRef = useRef<number | null>(focus);
  const lastFocus = useRef(0);

  useEffect(() => {
    focusRef.current = focus;
    if (focus !== null) lastFocus.current = focus;
  }, [focus]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let dot = 2;
    let split = 1.5;
    let shake = 1.5;
    let h = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let smooth = 0;
    let mix = 0;
    const mouse = { x: -9999, y: -9999 };
    const last = texts.length - 1;

    function init() {
      w = Math.floor(window.innerWidth);
      h = Math.floor(window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const small = w < 700;
      const gap = small ? 3 : 5;
      dot = small ? 1.5 : 2;
      split = small ? 0.6 : 1.5;
      shake = small ? 0.6 : 1.5;
      const sets = [
        ...texts.map((t) => samplePoints(t, w, h, gap)),
        ...extra.map((t) => samplePoints(t, w, h, gap, -h * 0.28)),
      ];
      const n = Math.max(...sets.map((s) => s.length));

      particles = Array.from({ length: n }, (_, k) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        pts: sets.map((s) => s[k % s.length]),
        rx: (Math.random() - 0.5) * 2,
        ry: (Math.random() - 0.5) * 2,
        ease: 0.04 + Math.random() * 0.08,
        jx: 0,
        jy: 0,
      }));
    }

    function loop() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const target =
        maxScroll > 0
          ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) * last
          : 0;
      smooth += (target - smooth) * 0.08;

      const i = Math.floor(smooth);
      const j = Math.min(i + 1, last);
      const f = i >= last ? 0 : smooth - i;

      // hold each text for a while, then transition in the middle
      const f2 = Math.min(Math.max((f - 0.25) / 0.5, 0), 1);
      const e = f2 * f2 * (3 - 2 * f2); // smoothstep
      const burst = Math.sin(f2 * Math.PI); // 0 → 1 → 0
      const spread = Math.min(w, h) * 0.5;

      mix += ((focusRef.current !== null ? 1 : 0) - mix) * 0.06;
      const fb = Math.sin(mix * Math.PI);
      const fIndex = last + 1 + lastFocus.current;

      for (const p of particles) {
        const a = p.pts[i];
        const b = p.pts[j];
        const scrollX = a.x + (b.x - a.x) * e + p.rx * burst * spread;
        const scrollY = a.y + (b.y - a.y) * e + p.ry * burst * spread;
        const c = p.pts[fIndex];

        const tx = scrollX + (c.x - scrollX) * mix + p.rx * fb * spread * 0.6;
        const ty = scrollY + (c.y - scrollY) * mix + p.ry * fb * spread * 0.6;

        // mouse pull
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 && dist > 1) {
          const force = (150 - dist) / 150;
          p.x += (dx / dist) * force * 4;
          p.y += (dy / dist) * force * 4;
        }

        p.x += (tx - p.x) * p.ease;
        p.y += (ty - p.y) * p.ease;
        p.jx = (Math.random() - 0.5) * shake;
        p.jy = (Math.random() - 0.5) * shake;
      }

      const pal = PALETTES[themeRef.current];

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = pal.blend;

      ctx.fillStyle = pal.a;
      for (const p of particles)
        ctx.fillRect(p.x + p.jx - split, p.y + p.jy, dot, dot);
      ctx.fillStyle = pal.b;
      for (const p of particles)
        ctx.fillRect(p.x + p.jx + split, p.y + p.jy, 2, 2);
      ctx.fillStyle = pal.c;
      for (const p of particles) ctx.fillRect(p.x + p.jx, p.y + p.jy, 2, 2);

      raf = requestAnimationFrame(loop);
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return; // ignore fingers
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }
    function onLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    let lastW = window.innerWidth;
    function onResize() {
      if (window.innerWidth === lastW) return; // height-only changes: ignore
      lastW = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(init, 200);
    }
    init();
    loop();

    window.addEventListener("pointermove", onMove);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [texts, extra]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
