"use client";

import { useEffect, useRef } from "react";

/** A small neural network drifting behind the page. Nodes link up, and reach for the cursor. */
export function TechBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, raf = 0;
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const size = () => {
      const d = Math.min(devicePixelRatio, 2);
      w = innerWidth;
      h = innerHeight;
      c.width = w * d;
      c.height = h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      nodes = Array.from({ length: Math.min(70, Math.round((w * h) / 20000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }));
      draw();
    };
    const link = (ax: number, ay: number, bx: number, by: number, reach: number) => {
      const dist = Math.hypot(ax - bx, ay - by);
      if (dist > reach) return;
      g.strokeStyle = `rgba(82,143,255,${(1 - dist / reach) * 0.28})`;
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
      g.stroke();
    };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      nodes.forEach((n, i) => {
        for (let j = i + 1; j < nodes.length; j++) link(n.x, n.y, nodes[j].x, nodes[j].y, 130);
        link(n.x, n.y, mouse.x, mouse.y, 190);
        g.fillStyle = "rgba(125,190,255,0.55)";
        g.beginPath();
        g.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        g.fill();
      });
    };
    const tick = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    size();
    if (!still) tick();
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-70" />;
}
