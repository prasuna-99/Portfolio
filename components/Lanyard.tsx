"use client";
import { useEffect, useRef, type PointerEvent } from "react";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiHtml5,
  SiPython,
  SiNodedotjs,
  SiTailwindcss,
} from "react-icons/si";
import { FaCode } from "react-icons/fa6";

const L = 140; // strap length

export default function Lanyard() {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const strap = useRef<SVGLineElement>(null);
  const s = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    r: 0,
    vr: 0,
    face: 0,
    drag: false,
    px: 0,
    py: 0,
    moved: 0,
  });

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const p = s.current;
      if (!p.drag) {
        p.vx = (p.vx - p.x * 0.012) * 0.975;
        p.vy = (p.vy - p.y * 0.05) * 0.92;
        p.x += p.vx;
        p.y += p.vy;
      }
      p.vr = (p.vr + (p.face - p.r) * 0.01 + p.vx * 0.04) * 0.93;
      p.r += p.vr;
      const angle = -Math.atan2(p.x, L + p.y);
      card.current!.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${angle}rad)`;
      inner.current!.style.transform = `rotateY(${p.r}deg)`;
      strap.current!.setAttribute("x2", String(150 + p.x));
      strap.current!.setAttribute("y2", String(L + p.y));
      frame = requestAnimationFrame(tick);
    };
    tick();

   const seen = new IntersectionObserver(
  ([e]) => {
    if (e.isIntersecting) {
      s.current.vx = 2.4;
      s.current.vy = 0;
    }
  },
  { threshold: 0.4 }
);
    seen.observe(box.current!);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, []);

  function down(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(s.current, {
      drag: true,
      px: e.clientX,
      py: e.clientY,
      moved: 0,
    });
  }
  function move(e: PointerEvent) {
    const p = s.current;
    if (!p.drag) return;
    const dx = e.clientX - p.px;
    const dy = e.clientY - p.py;
    p.x += dx;
    p.y += dy;
    p.vx = dx;
    p.vy = dy;
    p.px = e.clientX;
    p.py = e.clientY;
    p.moved += Math.abs(dx) + Math.abs(dy);
  }
  function up() {
    const p = s.current;
    if (p.drag && p.moved < 6) p.face += 180; // click to flip
    p.drag = false;
  }

  const side =
    "absolute inset-0 rounded-2xl border border-white/20 p-3 [backface-visibility:hidden]";

  return (
    <div ref={box} className="relative mx-auto h-[500px] w-[300px] select-none">
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="premium-strap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4a321c" />
            <stop offset="20%" stopColor="#c49a55" />
            <stop offset="45%" stopColor="#382819" />
            <stop offset="75%" stopColor="#b58a48" />
            <stop offset="100%" stopColor="#3d2b1b" />
          </linearGradient>

          <filter id="strap-shadow">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Soft shadow */}
        <line
          x1="150"
          y1="0"
          x2="150"
          y2={L}
          stroke="#000"
          strokeWidth="23"
          opacity="0.25"
          filter="url(#strap-shadow)"
        />

        {/* Premium fabric strap */}
        <line
          ref={strap}
          x1="150"
          y1="0"
          x2="150"
          y2={L}
          stroke="url(#premium-strap)"
          strokeWidth="18"
          strokeLinecap="round"
        />
      </svg>
      <div
        ref={card}
        style={{ top: L }}
        className="absolute left-[40px] z-10 h-[310px] w-[220px] origin-top [perspective:900px]"
      >
        {/* Premium metallic ID clip */}
        <div className="absolute -top-7 left-1/2 z-20 -translate-x-1/2">
          <div className="mx-auto h-5 w-5 rounded-full border-[3px] border-neutral-400 bg-neutral-800 shadow-md" />

          <div className="mx-auto h-7 w-10 rounded-b-xl border-2 border-neutral-400 bg-gradient-to-b from-neutral-300 via-neutral-500 to-neutral-700 shadow-lg" />

          <div className="mx-auto -mt-1 h-3 w-5 rounded-b-md border border-neutral-400 bg-neutral-600" />
        </div>{" "}
        <div
          ref={inner}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className="relative h-full cursor-grab touch-none [transform-style:preserve-3d] active:cursor-grabbing"
        >
          {/* FRONT SIDE */}
          <div className={`${side} overflow-hidden bg-neutral-950 shadow-2xl`}>
            {/* Decorative top line */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-amber-700 via-amber-300 to-amber-700" />

            {/* Portrait */}
            <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
              <img
                src="/pp1.jpeg"
                alt="Prasuna Shahi Dulal"
                draggable={false}
                className="h-48 w-full object-cover object-center"
              />
            </div>

            {/* Name and identity */}
            <div className="mt-4">
              <p className="text-center text-lg font-bold tracking-wide text-white">
                Prasuna Shahi Dulal
              </p>

              <p className="mt-1 text-center text-[9px] font-medium tracking-[3px] text-amber-400">
                BUILD • LEARN • CREATE
              </p>
            </div>

            {/* ID number */}
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[8px] tracking-widest text-neutral-500">
                DEVELOPER ID
              </span>
              <span className="font-mono text-[9px] text-neutral-400">
                PS-2026-001
              </span>
            </div>

          
          </div>

          {/* BACK SIDE */}
          <div
            className={`${side} overflow-hidden bg-neutral-950 [transform:rotateY(180deg)]`}
          >
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-amber-700 via-amber-300 to-amber-700" />

            <p className="mt-5 text-center text-xs font-semibold tracking-[4px] text-amber-400">
              MY TOOLKIT
            </p>

            <p className="mt-2 text-center text-[9px] text-neutral-500">
              Learning • Building • Exploring
            </p>

            {/* Scattered technology stickers */}
            <div className="relative mt-5 h-52">
              <div className="absolute left-3 top-2 rotate-[-12deg] rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-3 text-yellow-400 shadow-lg">
                <SiJavascript size={27} />
              </div>

              <div className="absolute right-5 top-5 rotate-[12deg] rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-400 shadow-lg">
                <SiTypescript size={27} />
              </div>

              <div className="absolute left-16 top-16 rotate-[8deg] rounded-xl border border-sky-400/30 bg-sky-400/10 p-3 text-sky-400 shadow-lg">
                <SiReact size={30} />
              </div>

              <div className="absolute right-5 top-24 rotate-[-10deg] rounded-xl border border-orange-400/30 bg-orange-400/10 p-3 text-orange-400 shadow-lg">
                <SiHtml5 size={27} />
              </div>

              <div className="absolute left-5 bottom-2 rotate-[10deg] rounded-xl border border-blue-400/30 bg-blue-400/10 p-3 text-blue-400 shadow-lg">
                <FaCode size={27} />
              </div>

              <div className="absolute right-16 bottom-1 rotate-[-8deg] rounded-xl border border-yellow-300/30 bg-yellow-300/10 p-3 text-yellow-300 shadow-lg">
                <SiPython size={27} />
              </div>

              <div className="absolute left-24 bottom-12 rotate-[-5deg] rounded-xl border border-green-400/30 bg-green-400/10 p-3 text-green-400 shadow-lg">
                <SiNodedotjs size={27} />
              </div>

              <div className="absolute right-1 top-1/2 rotate-[8deg] rounded-xl border border-cyan-300/30 bg-cyan-300/10 p-2 text-cyan-300 shadow-lg">
                <SiTailwindcss size={24} />
              </div>
            </div>

            <p className="absolute bottom-5 left-0 w-full text-center font-mono text-[9px] tracking-widest text-neutral-500">
              ALWAYS UNDER CONSTRUCTION_
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
