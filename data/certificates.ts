export type Certificate = {
  title: string;
  issuer: string;
  category: string;
  date: string; // YYYY-MM
  description: string;
  image: string;
  verify?: string;
  extra?: { image: string; description: string }[];
};

export const certificates: Certificate[] = [
  {
    title: "HTML and CSS tutorial complition ",
    issuer: "Who gave it",
    category: "Web Development",
    date: "2026-10",
    description: "What you learned.",
    image: "/certificates/certificate2.png",
  },
  {
    title: " NAST",
    issuer: "Who gave it",
    category: "Web Development",
    date: "2026-10",
    description: "What you learned.",
    image: "/certificates/certificate1.png",
    extra: [
      { image: "/certificates/NAST1.jpeg", description: "At the workshop." },
    ],
  },
  {
    title: " C programming Hackathon",
    issuer: "Kantipur City College ",
    category: "Hackathon",
    date: "2026-10",
    description:
      "Enhanced my technical knowledge through practical problem-solving, brainstorming, and collaborative coding. Gained experience in developing ideas into working solutions, exploring new technologies, debugging, and adapting to challenges",
    image: "/certificates/certificate5.png.jpeg",
  },
  {
    title: "All Nepal Free Student Union",
    issuer: "Kantipur City College ",
    category: "Hackathon",
    date: "2026-10",
    description:
      "Enhanced my technical knowledge through practical problem-solving, brainstorming, and collaborative coding. Gained experience in developing ideas into working solutions, exploring new technologies, debugging, and adapting to challenges",
    image: "/certificates/certificate4.png.jpeg",
  },
  {
    title: "Certificate of achivement ",
    issuer: "Kantipur City College ",
    category: "Hackathon",
    date: "2026-10",
    description: "",
    image: "/certificates/certificate3.png.jpeg",
  },
];
