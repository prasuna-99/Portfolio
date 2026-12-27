"use client";
import { useEffect, useRef } from "react";

const colors = ["255,215,100", "245,158,11", "255,240,180", "217,119,6"];

export default function CursorTrail() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let dots: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      life: number;
      c: string;
    }[] = [];
    let frame = 0;

    const resize = () => {
      el.width = window.innerWidth;
      el.height = window.innerHeight;
    };
    const add = (e: PointerEvent) => {
      for (let i = 0; i < 2; i++) {
        dots.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2,
          r: 6 + Math.random() * 10, // particle size
          life: 1,
          c: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.globalCompositeOperation = "lighter";
      dots = dots.filter((d) => d.life > 0);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        d.life -= 0.022; // how fast they fade
        const radius = d.r * Math.max(d.life, 0.01);
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, radius);
        g.addColorStop(0, `rgba(${d.c},${Math.max(d.life, 0) * 0.7})`);
        g.addColorStop(1, `rgba(${d.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", add);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", add);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[45]"
    />
  );
}
