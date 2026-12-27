"use client";
import { useEffect, useRef, useState } from "react";
import { certificates, type Certificate } from "@/data/certificates";

const sorted = [...certificates].sort((a, b) => b.date.localeCompare(a.date));
// repeat the cards so the screen is always full
const cards = sorted.length
  ? Array.from(
      { length: sorted.length * Math.ceil(10 / sorted.length) },
      (_, i) => sorted[i % sorted.length],
    )
  : [];

function Gallery({
  onOpen,
  paused,
}: {
  onOpen: (c: Certificate) => void;
  paused: boolean;
}) {
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const offset = useRef(0);
  const hover = useRef(false);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = (now: number) => {
      if (!paused && !hover.current && !still)
        offset.current += (now - last) / 4000; // speed
      last = now;
      const screen = window.innerWidth;
      const SIZE = screen < 640 ? 0.45 : 0.22; // change these to resize
      const w = screen * SIZE;

      const area = items.current[0]?.parentElement;
      if (area) area.style.height = `${w * 1.9}px`;
      const n = cards.length;
      items.current.forEach((el, i) => {
        if (!el) return;
        const p = ((i + offset.current) % n) - n / 2;
        const a = p * 0.35; // angle of each card
        const x = 3 * w * Math.sin(a);
        const z = 3 * w * (1 - Math.cos(a)); // side cards come closer, so look bigger
        el.style.width = `${w}px`;
        el.style.transform = `translate(-50%, -50%) perspective(${w * 3.4}px) translate3d(${x}px, 0, ${z}px) rotateY(${-a}rad)`;
        el.style.visibility = Math.abs(p) > 3.6 ? "hidden" : "visible";
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      {cards.map((c, i) => (
        <button
          key={i}
          ref={(el) => {
            items.current[i] = el;
          }}
          onClick={() => onOpen(c)}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hover.current = true;
          }}
          onPointerLeave={() => {
            hover.current = false;
          }}
          aria-label={c.title}
          className="invisible absolute left-1/2 top-1/2 aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-2xl"
        >
          <img src={c.image} alt="" className="h-full w-full object-contain" />
        </button>
      ))}
    </div>
  );
}

function Details({
  cert,
  onClose,
}: {
  cert: Certificate;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const photos = [
    { image: cert.image, description: cert.description },
    ...(cert.extra ?? []),
  ];
  const step = (n: number) =>
    setI((c) => (c + n + photos.length) % photos.length);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      className="cert-in m-auto max-h-[90vh] w-[min(94vw,48rem)] rounded-2xl border border-white/15 bg-neutral-950 p-5 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex justify-between gap-4">
        <h3 className="font-serif text-2xl italic">{cert.title}</h3>
        <button onClick={() => dialog.current?.close()} aria-label="Close">
          ✕
        </button>
      </div>
      <p className="mb-3 text-sm text-white/40">
        {cert.issuer} · {cert.date}
      </p>
      <img
        key={i}
        src={photos[i].image}
        alt={cert.title}
        className="cert-in h-64 w-full rounded-xl bg-black object-contain md:h-96"
      />
      <p className="mt-3 text-white/70">{photos[i].description}</p>
      {photos.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-6">
          <button onClick={() => step(-1)} aria-label="Previous photo">
            ‹ Prev
          </button>
          <span className="text-sm text-white/50">
            {i + 1} / {photos.length}
          </span>
          <button onClick={() => step(1)} aria-label="Next photo">
            Next ›
          </button>
        </div>
      )}
      {cert.verify && (
        <a
          href={cert.verify}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-amber-400"
        >
          Verify ↗
        </a>
      )}
    </dialog>
  );
}

export default function Certificates() {
  const [more, setMore] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [selected, setSelected] = useState<Certificate | null>(null);

  function toggle() {
    setLeaving(true);
    setTimeout(() => {
      setMore((m) => !m);
      setLeaving(false);
    }, 500);
  }

  return (
    <section id="certificates" className="min-h-screen py-24 text-center">
      <h2 className="text-4xl font-light md:text-5xl">
        My <em className="font-serif">certificates</em>
      </h2>

      <div
        className={`transition-all duration-500 ${leaving ? "scale-90 opacity-0 blur-sm" : ""}`}
      >
        {more ? (
          <div className="mx-auto grid max-w-6xl gap-4 px-6 py-10 text-left sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((c, i) => (
              <button
                key={c.title}
                onClick={() => setSelected(c)}
                style={{ animationDelay: `${i * 100}ms` }}
                className="cert-in rounded-xl border border-white/10 bg-white/5 p-4 text-left hover:border-amber-400"
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="aspect-[4/3] w-full rounded-md bg-white object-contain"
                />
                <span className="mt-3 block font-serif text-xl italic">
                  {c.title}
                </span>
                <span className="block text-sm text-white/50">{c.issuer}</span>
              </button>
            ))}
          </div>
        ) : (
          <Gallery onOpen={setSelected} paused={selected !== null} />
        )}
      </div>

      <button
        onClick={toggle}
        disabled={leaving}
        className="rounded-full border border-white/20 px-6 py-2 text-sm hover:border-amber-400"
      >
        {more ? "Back to gallery ↑" : "See more ↓"}
      </button>

      {selected && (
        <Details cert={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
