"use client";
import { useEffect, useRef, useState } from "react";
import Slider from "./Slider";
import type { Project } from "@/data/projects";

export default function ProjectModal({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState("Overview");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  const pill =
    "rounded-full border border-white/20 px-4 py-1 text-sm hover:border-amber-400";

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) {
          dialog.current?.close();
        }
      }}
      className="m-auto max-h-[90vh] w-[min(94vw,64rem)] overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-0 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="space-y-4 p-6">
        <div className="flex justify-between gap-4">
          <h3 className="text-2xl font-bold">{p.title}</h3>
          <button onClick={() => dialog.current?.close()} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Overview", "Features & Tech"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`${pill} ${tab === t ? "bg-white text-black" : ""}`}
            >
              {t}
            </button>
          ))}
          <button
            className={pill}
            onClick={async () => {
              await navigator.clipboard.writeText(
                p.live ?? p.code ?? location.href,
              );
              setCopied(true);
            }}
          >
            {copied ? "Link copied" : "Share"}
          </button>
          <button
            className={pill}
            onClick={() => gallery.current?.requestFullscreen?.()}
          >
            Full screen
          </button>
        </div>
        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 md:gap-8">
          {/* LEFT SIDE: Project images */}
          <div ref={gallery} className="min-w-0">
            <Slider
              images={p.images}
              alt={p.title}
              className="h-64 rounded-xl md:h-[28rem] [:fullscreen>&]:h-full"
            />
          </div>

          {/* RIGHT SIDE: Project explanation */}
          <div className="min-w-0 space-y-5">
            {tab === "Overview" ? (
              <>
                <div>
                  <h4 className="mb-2 text-lg font-semibold">Overview</h4>
                  <p className="leading-relaxed text-white/70">
                    {p.description}
                  </p>
                </div>

                {[
                  { heading: "Tech stack & technologies", items: p.tech },
                  { heading: "Concepts", items: p.concepts },
                ].map(({ heading, items }) => (
                  <div key={heading}>
                    <h4 className="mb-2 text-sm font-semibold">{heading}</h4>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-sm text-amber-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex flex-wrap gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-black hover:bg-amber-400"
                    >
                      Live demo ↗
                    </a>
                  )}

                  {p.code && (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={pill}
                    >
                      GitHub code ↗
                    </a>
                  )}
                </div>
              </>
            ) : (
              <div>
                <h4 className="mb-3 text-lg font-semibold">Features</h4>
                <ul className="list-disc space-y-2 pl-5 text-white/70">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
