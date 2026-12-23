"use client";
import { useState, type PointerEvent } from "react";

export default function TiltCard() {
  const [t, setT] = useState({ x: 0, y: 0, active: false });

  function move(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT({ x: -py * 24, y: px * 24, active: true });
  }

  return (
    <div
      onPointerMove={move}
      onPointerLeave={() => setT({ x: 0, y: 0, active: false })}
      className="float [perspective:900px] pr-40 "
    >
      <figure
        style={{
          transform: `rotateX(${t.x}deg) rotateY(${t.y}deg) scale(${t.active ? 1.05 : 1})`,
          boxShadow: t.active
            ? `${-t.y}px ${t.x + 20}px 70px rgba(217,160,40,.55)`
            : "0 20px 50px rgba(217,160,40,.25)",
        }}
        className="w-56 rounded-2xl border border-amber-300/20 bg-black/60 p-3 transition-all duration-200"
      >
        <img
          src="/pp1.jpeg"
          alt="Portrait"
          className="aspect-[3/4] w-full rounded-xl object-cover ease-in-out  "
        />
        <figcaption className="mt-3 flex items-center justify-between text-xs">
          Prasuna
          <span className="rounded-md bg-amber-500 px-3 py-1 font-semibold text-black">
            Contact
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
