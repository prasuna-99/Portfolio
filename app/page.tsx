import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import CursorTrail from "@/components/CursorTrail";

export default function Home() {
  return (
    <main>
      <CursorTrail />
      <Loader />
      <Navbar />
      <Hero />
      <Projects />
      <TechStack />
      <About />
      <Certificates />
      <Contact />
    </main>
  );
}
