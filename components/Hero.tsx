"use client";
import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";
import {
  FaGithub,
  FaEnvelope,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";

// Change these to your own details
const me = {
  name: ["Prasuna", "Shahi Dulal"],
  subtitle: "Frontend developer | UI/UX enthusiast",
  roles: ["Frontend Developer", "UI/UX Enthusiast", "Learning Full Stack & AI"],
  bio: "I enjoy building clear, responsive interfaces. I’m looking for a frontend or UI/UX internship, and I’m working towards full stack development and AI.",
  handle: "Prasuna",
  email: "sakurashahidulal@gmail.com",
};

const socials = [
  { label: "GitHub", href: "https://github.com/prasuna-99", Icon: FaGithub },
  { label: "Email", href: `mailto:${me.email}`, Icon: FaEnvelope },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prasuna-shahidulal/",
    Icon: FaLinkedin,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/pr_charlie_",
    Icon: FaInstagram,
  },
  {
    label: "Whats app",
    href: "https://wa.me/9779765354623?s=t",
    Icon: FaWhatsapp,
  },
];

function useTyping(words: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const full = !deleting && text === word;
    const t = setTimeout(
      () => {
        if (full) setDeleting(true);
        else if (deleting && text === "") {
          setDeleting(false);
          setI(i + 1);
        } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      },
      full ? 1500 : deleting ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return text;
}

export default function Hero() {
  const role = useTyping(me.roles);

  return (
    <section
      id="home"
      className="glow relative flex min-h-screen flex-col px-6 md:px-16"
    >
      <div className="flex flex-1 flex-col-reverse items-start justify-center gap-10 pb-10 pt-24 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h1 className="text-6xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
            <span className="enter block" style={{ animationDelay: "0s" }}>
              {me.name[0]}
            </span>
            <span className="enter block" style={{ animationDelay: "0.15s" }}>
              {me.name[1]}
            </span>
          </h1>
          <p
            className="enter mt-4 text-sm tracking-[0.2em] text-white/60"
            style={{ animationDelay: "0.3s" }}
          >
            {me.subtitle}
          </p>
          <p className="enter mt-8 text-xl" style={{ animationDelay: "0.45s" }}>
            I am <strong>{role}</strong>
            <span className="animate-pulse text-amber-400">|</span>
          </p>
          <p
            className="enter mt-4 rounded-lg border-l-2 border-amber-500 bg-white/5 p-4 leading-relaxed text-white/70"
            style={{ animationDelay: "0.6s" }}
          >
            {me.bio}
          </p>
          <div
            className="enter mt-6 flex gap-4"
            style={{ animationDelay: "0.75s" }}
          >
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="grid size-12 place-items-center rounded-xl border border-white/20 bg-white/5 text-xl transition hover:-translate-y-1 hover:border-amber-400 hover:text-amber-400"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="enter" style={{ animationDelay: "0.3s" }}>
          <TiltCard />
        </div>
      </div>
    </section>
  );
}
