"use client";
import { useEffect, useState } from "react";

const words = ["Design", "Create", "Inspire"];

export default function Loader() {
  const [count, setCount] = useState(0);
  const done = count >= 100;
  const word = words[Math.min(Math.floor(count / 34), words.length - 1)];

  // always start at the top after a refresh
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.history.replaceState(null, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setCount((c) => c + 1), 20);
    return () => clearTimeout(t);
  }, [count, done]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => document.body.classList.add("loaded"), 200);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-50 bg-[#121712] transition-all delay-300 duration-700 ease-in-out ${done ? "invisible -translate-y-full" : ""}`}
    >
      <p className="absolute left-6 top-6 text-xs uppercase tracking-[0.3em] text-white/60">
        Portfolio — Prasuna
      </p>

      <div className="grid h-full place-items-center">
        <span
          key={word}
          className="word font-serif text-5xl italic md:text-7xl"
        >
          {word}
        </span>
      </div>

      <span className="absolute bottom-6 right-6 font-serif text-6xl italic tabular-nums md:text-8xl">
        {count}
      </span>
      <div
        className="absolute bottom-0 left-0 h-1 bg-amber-500"
        style={{ width: `${count}%` }}
      />
    </div>
  );
}
