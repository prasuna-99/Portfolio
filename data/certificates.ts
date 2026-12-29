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
    title: "HTML and CSS tutorial completion ",
    issuer: "Cursa",
    category: "Web Development",
    date: "2026-11",
    description: "HTMl and CSS base",
    image: "/certificates/certificate2.png",
  },
  {
    title: " Nepal Academay of Science and Technology (NAST)",
    issuer: "NAST in collaboration with ORION space Pvt.Ltd",
    category: "CUBESAT TRAINING",
    date: "2025-20",
    description: "A CubeSat operates using power (EPS), a computer (OBC), radios (COMMS), orientation control (ADCS), a protective frame (Structure/Thermal), and its mission instrument (Payload).",
    image: "/certificates/certificate1.png",
    extra: [
      { image: "/certificates/NAST1.jpeg", description: "At the workshop." },
    ],
  },
  {
    title: " C programming Hackathon",
    issuer: "Kantipur City College ",
    category: "Hackathon",
    date: "2024-08",
    description:
      "Enhanced my technical knowledge through practical problem-solving, brainstorming, and collaborative coding. Gained experience in developing ideas into working solutions, exploring new technologies, debugging, and adapting to challenges",
    image: "/certificates/certificate5.png.jpeg",
  },
  {
    title: "All Nepal Free Student Union",
    issuer: "Kantipur City College ",
    category: "Extra activity",
    date: "2024-5",
    description:""
,    image: "/certificates/certificate4.png.jpeg",
  },
  {
    title: "Certificate of achivement ",
    issuer: "Kantipur City College ",
    category: "EXtra activity",
    date: "2024-5",
    description: "Participate in Dance preeformance",
    image: "/certificates/certificate3.png.jpeg",
  },
];
