"use client";

import { useEffect, useRef } from "react";

const W = 320;
const H = 320;

type Pt = { x: number; y: number };
type Dot = Pt & {
  hx: number;
  hy: number;
  rx: number;
  ry: number;
  ease: number;
};

function arrowPoints(gap: number): Pt[] {
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const o = off.getContext("2d")!;

  o.fillStyle = "white";
  o.beginPath();
  o.rect(W / 2 - 7, 150, 14, 85); // the shaft
  o.moveTo(W / 2 - 38, 220); // the head, a triangle
  o.lineTo(W / 2 + 38, 220);
  o.lineTo(W / 2, 282);
  o.closePath();
  o.fill();

  const data = o.getImageData(0, 0, W, H).data;
  const pts: Pt[] = [];
  for (let y = 0; y < H; y += gap) {
    for (let x = 0; x < W; x += gap) {
      if (data[(y * W + x) * 4 + 3] > 128) pts.push({ x, y });
    }
  }
  return pts;
}

export default function ScrollDirection() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const dots: Dot[] = arrowPoints(4).map((p) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      hx: p.x,
      hy: p.y,
      rx: (Math.random() - 0.5) * 2,
      ry: (Math.random() - 0.5) * 2,
      ease: 0.05 + Math.random() * 0.08,
    }));

    let color = "rgb(255, 190, 120)";
    function readColor() {
      const c = getComputedStyle(document.documentElement)
        .getPropertyValue("--arrow")
        .trim();
      if (c) color = c;
    }
    readColor();
    const observer = new MutationObserver(readColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let smooth = 0;
    let raf = 0;

    function loop(t: number) {
      const target = Math.min(
        Math.max(window.scrollY / (window.innerHeight * 0.35), 0),
        1,
      );
      smooth += (target - smooth) * 0.1;

      const bob = reduced ? 0 : Math.sin(t * 0.004) * 6 * (1 - smooth);

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color;
      ctx.globalAlpha = 1 - smooth;

      for (const d of dots) {
        const tx = d.hx + d.rx * smooth * 200;
        const ty = d.hy + bob + d.ry * smooth * 100;
        d.x += (tx - d.x) * d.ease;
        d.y += (ty - d.y) * d.ease;
        ctx.fillRect(d.x, d.y, 3, 3);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{ width: W, height: H }}
      className="pointer-events-none fixed bottom-6 left-1/2 z-[5] -translate-x-1/2"
    />
  );
}

// import { useEffect, useState } from "react";
//
// interface ScrollDirectionProps {
//   stages: number;
// }
//
// export function ScrollDirection({ stages }: ScrollDirectionProps) {
//   const [visible, setVisible] = useState(false);
//
//   useEffect(() => {
//     function check() {
//       const progress = window.scrollY / window.innerHeight;
//       setVisible(progress > 0.5);
//     }
//     check();
//     window.addEventListener("scroll", check);
//     return () => window.removeEventListener("scroll", check);
//   }, [stages]);
//
//   return (
//     <div
//       className={`fixed bottom-20 left-[50%] transition-all ${visible ? "opacity-0" : "opacity-100"}`}
//     >
//       scroll down
//     </div>
//   );
// }
