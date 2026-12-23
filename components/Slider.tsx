"use client";
import { useEffect, useState } from "react";

export default function Slider({ images, alt, auto, className }: { images: string[]; alt: string; auto?: boolean; className: string }) {
  const [i, setI] = useState(0);
  const step = (n: number) => setI((c) => (c + n + images.length) % images.length);

  useEffect(() => {
    if (!auto || images.length < 2) return;
    const t = setInterval(() => setI((c) => (c + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [auto, images.length]);

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <div className="flex h-full transition-transform duration-700" style={{ transform: `translateX(-${i * 100}%)` }}>
        {images.map((src) => (
          <img key={src} src={src} alt={alt} className={`h-full w-full shrink-0 ${auto ? "object-cover" : "object-contain"}`} />
        ))}
      </div>
      {!auto && images.length > 1 && (
        <>
          <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 size-10 rounded-full bg-black/70">‹</button>
          <button onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 size-10 rounded-full bg-black/70">›</button>
          <span className="absolute bottom-2 left-3 rounded bg-black/70 px-2 text-xs">{i + 1} / {images.length}</span>
        </>
      )}
    </div>
  );
}