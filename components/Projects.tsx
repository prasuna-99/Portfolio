"use client";
import { useState } from "react";
import Slider from "./Slider";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";
import { projects, type Project } from "@/data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [newest, setNewest] = useState(true);
  const [list, setList] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const shown = projects
    .filter((p) => filter === "All" || p.category === filter)
    .sort((a, b) =>
      newest ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
    );
  const pill =
    "rounded-full border border-white/20 px-4 py-1 text-sm hover:border-amber-400";

  return (
    <section id="projects" className="mx-auto max-w-6xl px-18 py-24 ">
      <h2 className="text-4xl font-bold md:text-5xl">
        Featured <em className="font-serif">projects</em>
      </h2>
      <div className="my-6 flex flex-wrap gap-6">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`${pill} ${filter === c ? "bg-white text-black" : ""}`}
          >
            {c}
          </button>
        ))}
        <button
          onClick={() => setNewest(!newest)}
          className={`${pill} md:ml-auto`}
        >
          {newest ? "Newest first ↓" : "Oldest first ↑"}
        </button>
        <button onClick={() => setList(!list)} className={pill}>
          {list ? "Grid view" : "List view"}
        </button>
      </div>

      <div className={`grid gap-6 ${list ? "" : "md:grid-cols-2"}`}>
        {shown.map((p) => (
          <div key={p.title} className={list ? "" : "md:last:odd:col-span-2"}>
            <Reveal>
              <button
                onClick={() => setSelected(p)}
                className=" w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left transition hover:border-amber-400"
              >
                <Slider
                  images={p.images}
                  alt={p.title}
                  auto
                  className="h-56 md:h-52"
                />
                <div className="p-5 ">
                  <p className="text-xs uppercase tracking-widest text-white/50">
                    {p.category} · {p.date}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-white/60 line-clamp-3 ">
                    {p.description}
                  </p>
                  <p className="mt-3 text-xs text-amber-400">
                    {p.tech.join(" · ")}
                  </p>
                </div>
              </button>
            </Reveal>
          </div>
        ))}
      </div>
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
