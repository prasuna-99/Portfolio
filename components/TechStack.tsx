"use client";
import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FaCode, FaCss3Alt } from "react-icons/fa6";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiJsonwebtokens,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
} from "react-icons/si";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import { projects, type Project } from "@/data/projects";

const icons: Record<string, [IconType, string]> = {
  React: [SiReact, "#61dafb"],
  "Next.js": [SiNextdotjs, "#ffffff"],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  "Express.js": [SiExpress, "#ffffff"],
  PostgreSQL: [SiPostgresql, "#6b9bd2"],
  Prisma: [SiPrisma, "#ffffff"],
  JWT: [SiJsonwebtokens, "#d63aff"],
  JavaScript: [SiJavascript, "#f7df1e"],
  TypeScript: [SiTypescript, "#3178c6"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  HTML: [SiHtml5, "#e34f26"],
  CSS: [FaCss3Alt, "#2965f1"],
};

// Add things you're learning that aren't in a project yet
const learning: string[] = [];

// Write what you understand. Names must match your concepts exactly.
const notes: Record<string, string> = {
  "REST API development":
    "I understand that a REST API lets the frontend and backend communicate using requests like GET, POST, PUT and DELETE.",
  "Database management":
    "It means organising data in tables so it can be saved, searched, updated and deleted properly.",
  "Password hashing (bcrypt)":
    "Passwords are turned into a one-way hash before saving, so the real password is never stored.",
  "JWT authentication":
    "After login, the server gives the user a signed token that is sent with later requests to prove who they are.",
  "Association Rule Mining":
    "It finds patterns in data, such as products that are often bought together.",
  "Apriori algorithm":
    "It finds frequent item combinations step by step, dropping those that don’t appear often enough.",
  "Frequent itemsets":
    "These are groups of items that appear together at least a chosen number of times.",
  "Recommendation systems":
    "They suggest items a user may like, based on patterns in past data.",
    "HTML5":
    "this thst",
};

const tech = [...new Set(projects.flatMap((p) => p.tech))];
const concepts = [
  ...new Set([...projects.flatMap((p) => p.concepts), ...learning]),
];
const related = (c: string) => projects.filter((p) => p.concepts.includes(c));

export default function TechStack() {
  const [index, setIndex] = useState<number | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const concept = index === null ? null : concepts[index];
  const [showAllTech, setShowAllTech] = useState(false);
  const [showAllConcepts, setShowAllConcepts] = useState(false);
  const move = (n: number) =>
    setIndex((i) => ((i ?? 0) + n + concepts.length) % concepts.length);

  useEffect(() => {
    if (concept && !dialog.current?.open) dialog.current?.showModal();
  }, [concept]);

  return (
    <>
      <section id="tech-stack" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-4xl font-bold">Tech Stack</h2>
        <p className="mb-8 mt-2 text-white/60">
          Technologies used in my projects.
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {(showAllTech ? tech : tech.slice(0, 12)).map((name, i) => {
            const [Icon, color] = icons[name] ?? [FaCode, "#fbbf24"];
            return (
              <Reveal key={name} delay={(i % 4) * 100}>
                <div className="flex h-full flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-amber-400">
                  <Icon size={36} color={color} />
                  <span className="text-sm">{name}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
        {tech.length > 8 && (
          <button
            onClick={() => setShowAllTech(!showAllTech)}
            className="mt-6 rounded-full border border-white/20 px-5 py-2 text-sm transition hover:border-amber-400"
          >
            {showAllTech ? "See less ↑" : "See more ↓"}
          </button>
        )}
      </section>

      <section id="concepts" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-4xl font-bold">Concepts</h2>
        <p className="mb-8 mt-2 text-white/60">
          What I have explored and practiced.
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {" "}
          {(showAllConcepts ? concepts : concepts.slice(0, 8)).map((c, i) => (
            <Reveal key={c} delay={(i % 3) * 120}>
              <button
                onClick={() => setIndex(i)}
                className="flex h-full w-full flex-col justify-between gap-6 rounded-xl border border-white/10 bg-white/5 p-5 text-left transition hover:-translate-y-1 hover:border-amber-400"
              >
                <span className="text-xl font-semibold">{c}</span>
                <span className="text-xs text-white/50">
                  {related(c).length} related project(s) · View ↗
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        {concepts.length > 9 && (
          <button
            onClick={() => setShowAllConcepts(!showAllConcepts)}
            className="mt-6 rounded-full border border-white/20 px-5 py-2 text-sm transition hover:border-amber-400"
          >
            {showAllConcepts ? "See less ↑" : "See more ↓"}
          </button>
        )}
      </section>

      {concept && (
        <dialog
          ref={dialog}
          onClose={() => setIndex(null)}
          className="enter m-auto w-[min(92vw,36rem)] rounded-2xl border border-white/15 bg-neutral-950 p-6 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
          <div className="mb-4 flex justify-end gap-4 text-xl">
            <button onClick={() => move(-1)} aria-label="Previous concept">
              ‹
            </button>
            <button onClick={() => move(1)} aria-label="Next concept">
              ›
            </button>
            <button onClick={() => dialog.current?.close()} aria-label="Close">
              ✕
            </button>
          </div>
          <h3 className="mb-4 text-2xl font-bold">{concept}</h3>
          <h4 className="text-sm font-semibold text-amber-400">
            What I understand
          </h4>
          <p className="mb-5 mt-1 leading-relaxed text-white/70">
            {notes[concept] ?? "I’m still learning this one."}
          </p>
          <h4 className="mb-2 text-sm font-semibold text-amber-400">
            Related projects
          </h4>
          {related(concept).length === 0 && (
            <p className="text-white/60">Still practicing. No project yet.</p>
          )}
          <div className="space-y-3">
            {related(concept).map((p) => (
              <button
                key={p.title}
                onClick={() => {
                  setIndex(null);
                  setProject(p);
                }}
                className="flex w-full items-center gap-4 rounded-xl border border-white/10 p-3 text-left hover:border-amber-400"
              >
                <img
                  src={p.images[0]}
                  alt=""
                  className="h-14 w-20 rounded-md object-cover"
                />
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        </dialog>
      )}
      {project && (
        <ProjectModal project={project} onClose={() => setProject(null)} />
      )}
    </>
  );
}
