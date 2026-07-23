import ParticlesBackground from "./Components/ParticlesBackground";
import Navbar from "./Components/Navbar";
import Intro from "./Components/Intro";
import React from 'react';
import Typewriter from 'typewriter-effect';
import Avatar from "./Components/Avatar";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Skills from "./Components/Skills";
import TerminalProjects from "./Components/Projects";
import ContactSection from "./Components/Contact";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden text-white bg-emerald-950/50">
      <Navbar />
      <section className="relative min-h-screen w-full overflow-hidden flex flex-col-reverse items-center justify-center gap-8 px-4 py-20 sm:px-8 md:px-12 lg:flex-row lg:justify-between lg:gap-12 lg:px-16 xl:px-24">
        <ParticlesBackground />
        <Avatar />
        <Intro />
      </section>
      <About />
      <Experience />
      <Skills />
      <TerminalProjects />
      <ContactSection />
      <footer className="px-4 py-8 text-center text-sm text-slate-400 sm:px-8 md:px-12 lg:px-16">
        <p>Copyright © {new Date().getFullYear()} - All right reserved by Varun async</p>
      </footer>
    </div>
  );
}

export default App;