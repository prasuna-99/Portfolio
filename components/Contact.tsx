"use client";
import { useRef, useState, type FormEvent, type PointerEvent } from "react";
import Ticket from "./Ticket";
import { FaGithub, FaEnvelope, FaLinkedin, FaInstagram } from "react-icons/fa6";

const EMAIL = "sakurashahidulal@gmail.com";
const types = ["Website", "Frontend design", "Internship", "Collaboration"];
const socials = [
  { label: "GitHub", href: "https://github.com/prasuna-99", Icon: FaGithub },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: FaEnvelope },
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
];

export default function Contact() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [type, setType] = useState(types[0]);
  const [round, setRound] = useState(0);
  const [status, setStatus] = useState("");

  function move(e: PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 30,
      y: ((e.clientX - r.left) / r.width - 0.5) * 40,
    });
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("type", type);
    setStatus("Sending...");

    try {
      const res = await fetch("https://formspree.io/f/maejlarj", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus("Could not send. Please email me directly.");
    }
  }

  const field =
    "w-full rounded-lg border border-white/15 bg-white/5 p-3 outline-none focus:border-amber-400";

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 text-center"
    >
      {Array.from({ length: 70 }, (_, i) => (
        <span
          key={i}
          className="absolute size-0.5 animate-pulse rounded-full bg-white/70"
          style={{
            left: `${(i * 37) % 101}%`,
            top: `${(i * 61) % 97}%`,
            animationDelay: `${(i % 10) * 0.3}s`,
          }}
        />
      ))}

      <div
        aria-hidden
        className="marquee flex w-max whitespace-nowrap font-serif text-6xl italic md:text-8xl"
      >
        {[0, 1].map((n) => (
          <span key={n}>{"BUILDING THE FUTURE • ".repeat(3)}</span>
        ))}
      </div>

      <div className="relative px-6">
        <h2 className="mt-16 text-4xl font-light md:text-5xl">
          Let’s build your next
          <br />
          <em className="font-serif">digital product</em> together.
        </h2>
        <p className="mt-4 text-sm text-white/50">
          Move over the card, then click it to send a message.
        </p>

        <Ticket key={round} onTear={() => dialog.current?.showModal()} />

        <div className="mt-14 flex justify-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="grid size-12 place-items-center rounded-full border border-white/20 bg-white/5 text-xl transition hover:-translate-y-1 hover:border-amber-400 hover:text-amber-400"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <dialog
        onClose={() => setRound((r) => r + 1)}
        ref={dialog}
        className="m-auto w-[min(92vw,32rem)] rounded-2xl border border-white/15 bg-neutral-950 p-6 text-left text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="mb-4 flex justify-between">
          <h3 className="font-serif text-3xl italic">Start a conversation.</h3>
          <button onClick={() => dialog.current?.close()} aria-label="Close">
            ✕
          </button>
        </div>
        <form onSubmit={send} className="space-y-3">
          <input
            name="name"
            required
            placeholder="Your name"
            className={field}
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className={field}
          />
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setType(t)}
                className={`rounded-full border border-white/20 px-3 py-1 text-sm ${type === t ? "bg-white text-black" : ""}`}
              >
                {t}
              </button>
            ))}
          </div>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Your message"
            className={field}
          />
          <button className="w-full rounded-full bg-amber-500 py-3 font-semibold text-black">
            Send message
          </button>
          <p role="status" className="text-center text-sm text-white/70">
            {status}
          </p>
        </form>
      </dialog>
    </section>
  );
}
