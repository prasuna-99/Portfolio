export type Certificate = {
  title: string;
  issuer: string;
  category: string;
  date: string; // YYYY-MM
  description: string;
  image: string;
  verify?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Your Certificate Name",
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
  },
];