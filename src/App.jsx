import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

const App = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white antialiased selection:bg-[#2563EB] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Education />
      </main>
      <Contact />
    </div>
  );
};

export default App;
