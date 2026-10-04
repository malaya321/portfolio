import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PointerFx from "@/components/PointerFx";

export default function Home() {
  return (
    <main>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-bg focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {/* Decorative layers — all styled in globals.css */}
      <div className="backdrop" aria-hidden="true">
        <div className="aurora" />
        <div className="aurora" />
        <div className="aurora" />
        <div className="cursor-light" />
      </div>
      <div className="frame hidden xl:block" aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
      <PointerFx />

      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
