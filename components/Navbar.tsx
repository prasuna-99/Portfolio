"use client";
import { useEffect, useState } from "react";

// Add your new options here
const links = ["Home", "Projects","Tech stack","Concepts","About", "Certificates", "Contact"];
const toId = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(toId(l));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const items = links.map((l) => {
    const id = toId(l);
    return (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => setOpen(false)}
        className={`whitespace-nowrap border-b-2 pb-1 transition-colors ${active === id ? "border-amber-400 text-amber-400" : "border-transparent hover:text-amber-300"}`}
      >
        {l}
      </a>
    );
  });

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex flex-col items-end px-4 text-sm lg:items-center">
      <nav className="hidden gap-6 rounded-full border border-white/15 bg-black/40 px-6 py-3 backdrop-blur lg:flex">
        {items}
      </nav>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
        className="rounded-full border border-white/15 bg-black/60 px-4 py-2 text-xl backdrop-blur lg:hidden"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <nav className="mt-2 flex max-h-[75vh] w-56 flex-col items-start gap-4 overflow-y-auto rounded-2xl border border-white/15 bg-black/90 p-5 lg:hidden">
          {items}
        </nav>
      )}
    </header>
  );
}