"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  const [filter, setFilter] = useState("All");
  const [list, setList] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [showAll, setShowAll] = useState(false);

  const categories = ["All", ...new Set(certificates.map((c) => c.category))];
  const shown = certificates
    .filter((c) => filter === "All" || c.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date));
  const visibleCertificates = showAll ? shown : shown.slice(0, 6);
  const current = index === null ? null : shown[index];
  const move = (n: number) => {
    setZoom(false);
    setIndex((i) => ((i ?? 0) + n + shown.length) % shown.length);
  };

  useEffect(() => {
    if (current && !dialog.current?.open) dialog.current?.showModal();
  }, [current]);

  const pill =
    "rounded-full border border-white/20 px-4 py-1 text-sm hover:border-amber-400";

  return (
    <section id="certificates" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-4xl font-light md:text-5xl">
        Verified <em className="font-serif">certificates</em>
      </h2>
      <div className="my-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => {
              setFilter(c);
              setShowAll(false);
            }}
            className={`${pill} ${filter === c ? "bg-white text-black" : ""}`}
          >
            {c} (
            {certificates.filter((x) => c === "All" || x.category === c).length}
            )
          </button>
        ))}
        <button onClick={() => setList(!list)} className={`${pill} md:ml-auto`}>
          {list ? "Grid view" : "List view"}
        </button>
      </div>

      <div
        className={`grid gap-4 ${list ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}
      >
        {visibleCertificates.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 120}>
            <button
              onClick={() => {
                setZoom(false);
                setIndex(i);
              }}
              className={`flex h-full w-full gap-4 rounded-xl border border-white/10 bg-white/5 p-4 text-left transition hover:-translate-y-1 hover:border-amber-400 ${list ? "items-center" : "flex-col"}`}
            >
              <img
                src={c.image}
                alt={c.title}
                className={`rounded-md bg-white/10 object-cover ${list ? "h-20 w-28 shrink-0" : "aspect-[4/3] w-full"}`}
              />
              <span>
                <span className="block text-xs uppercase tracking-widest text-white/40">
                  {c.issuer} · {c.date}
                </span>
                <span className="mt-1 block font-serif text-xl italic">
                  {c.title}
                </span>
                <span className="mt-1 block text-sm text-white/60">
                  {c.description}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {shown.length > 6 && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="rounded-full border border-white/20 px-7 py-3 text-sm transition-all duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-black"
          >
            {showAll ? "See less ↑" : "See more ↓"}
          </button>
        </div>
      )}

      {current && (
        <dialog
          ref={dialog}
          onClose={() => setIndex(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          className="enter m-auto max-h-[90vh] w-[min(94vw,52rem)] rounded-2xl border border-white/15 bg-neutral-950 p-4 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-sm">
              {index! + 1} / {shown.length} · {current.title}
            </span>
            <div className="flex gap-4 text-xl">
              <button onClick={() => move(-1)} aria-label="Previous">
                ‹
              </button>
              <button onClick={() => move(1)} aria-label="Next">
                ›
              </button>
              <button
                onClick={() => dialog.current?.close()}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="max-h-[70vh] overflow-auto">
            <img
              src={current.image}
              alt={current.title}
              onClick={() => setZoom(!zoom)}
              className={
                zoom
                  ? "w-[180%] max-w-none cursor-zoom-out"
                  : "w-full cursor-zoom-in"
              }
            />
          </div>
          {current.verify && (
            <a
              href={current.verify}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} mt-3 inline-block`}
            >
              Verify ↗
            </a>
          )}
        </dialog>
      )}
    </section>
  );
}
