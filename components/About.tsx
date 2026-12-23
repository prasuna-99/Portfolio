"use client";
import { useRef } from "react";
import Lanyard from "./Lanyard";
import Reveal from "./Reveal";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";

// Change these to your real details
const highlights = [
  { value: "7th Semester", title: "Student", text: "Kantipur City College" },
  {
    value: String(projects.length),
    title: "Projects",
    text: "Things I have built",
  },
  {
    value: String(certificates.length),
    title: "Certifications",
    text: "Click to view",
    href: "#certificates",
  },
  {
    value: String(projects.filter((p) => p.live).length),
    title: "Live deployments",
    text: "Online now",
  },
];
const intro =
  "I'm a Bachelor of Information Technology (BIT) student with a growing interest in Frontend designing ,software development and Artificial Intelligence. I enjoy turning ideas into practical projects, exploring new technologies, and solving problems through code.";

export default function About() {
  const resume = useRef<HTMLDialogElement>(null);
  const button =
    "rounded-full border border-white/20 px-5 py-2 text-sm hover:border-amber-400";

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl overflow-x-clip px-6 py-24"
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 100}>
            <a
              href={h.href}
              className="block h-full rounded-xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-amber-400"
            >
              <p className="font-serif text-4xl italic">{h.value}</p>
              <p className="mt-2 font-semibold">{h.title}</p>
              <p className="text-sm text-white/50">{h.text}</p>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid items-start gap-10 md:grid-cols-2">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            About me
          </p>
          <h2 className="mt-3 text-4xl font-light md:text-5xl">
            Crafting systems
            <br />
            with <em className="font-serif">clarity</em> &amp;{" "}
            <em className="font-serif">motion</em>
          </h2>
          <p className="my-6 leading-relaxed text-white/60">{intro}</p>
          <button
            onClick={() => resume.current?.showModal()}
            className={button}
          >
            View cover letter
          </button>
        </Reveal>
        <Lanyard />
      </div>

      <dialog
        ref={resume}
        className="m-auto w-[min(92vw,40rem)] rounded-2xl border border-white/15 bg-neutral-950 p-8 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <h3 className="font-serif text-3xl italic">Prasuna Shahi Dulal</h3>
        <p className="mt-4 text-white/70">{intro}</p>
        <h4 className="mt-6 font-semibold">Education</h4>
        <p className="text-white/70">
          {" "}
          Bachelor of Information Technology (BIT) student.
        </p>
        <div className="mt-8 flex gap-3">
          <a href="/cv.pdf" download className={button}>
            Download PDF
          </a>
          <button onClick={() => resume.current?.close()} className={button}>
            Close
          </button>
        </div>
      </dialog>
    </section>
  );
}
