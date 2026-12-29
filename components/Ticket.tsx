"use client";
import { useRef, useState, type PointerEvent } from "react";

export default function Ticket({ onTear }: { onTear: () => void }) {
  const start = useRef<number | null>(null);
  const [x, setX] = useState(0);
  const [torn, setTorn] = useState(false);

  function tear() {
    start.current = null;
    setTorn(true);
    setTimeout(onTear, 500);
  }
  function move(e: PointerEvent) {
    if (start.current === null) return;
    const dx = Math.max(0, e.clientX - start.current);
    setX(dx);
    if (dx > 90) tear();
  }
  function release() {
    start.current = null;
    setX(0); // snaps back if not pulled far enough
  }

  const notch = "absolute size-5 rounded-full bg-[#05060a]";

  return (
    <div className="float mx-auto mt-10 flex h-44 w-full max-w-sm text-left">
      {torn &&
        Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="spark"
            style={
              {
                "--x": `${Math.cos((i * Math.PI) / 12) * (60 + (i % 3) * 35)}px`,
                "--y": `${Math.sin((i * Math.PI) / 12) * (60 + (i % 3) * 35)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      <div className="relative flex-1 rounded-l-2xl border border-white/20 bg-gradient-to-br from-slate-800 to-slate-950 p-5 shadow-2xl shadow-sky-900/50">
        <span className="text-4xl">◎ ◆</span>
        <p className="mt-8 font-serif text-2xl italic">Let’s collaborate</p>
        <span className={`${notch} -right-2.5 -top-2.5`} />
        <span className={`${notch} -bottom-2.5 -right-2.5`} />
      </div>
      <button
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = e.clientX;
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onClick={(e) => e.detail === 0 && tear()}
        aria-label="Tear the ticket to send a message"
        style={{
          transform: torn
            ? "translate(140px, 80px) rotate(35deg)"
            : `translateX(${x}px) rotate(${x / 8}deg)`,
          opacity: torn ? 0 : 1,
        }}
        className="w-28 origin-bottom-left cursor-grab touch-none rounded-r-2xl border border-l-2 border-dashed border-white/40 bg-gradient-to-r from-blue-950 via-blue-800 to-blue-500 p-3 transition-[transform,opacity] duration-300 active:cursor-grabbing"
      >
        <span className="block text-xs text-white/50">TICKET</span>
        <span className="mt-2 block font-serif text-xl italic">Tear me →</span>
      </button>
    </div>
  );
}
