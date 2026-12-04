import { useState } from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Roadmap from "./components/Roadmap";
import Skills from "./components/Skills";
import Experience from "./components/experience/Experience";
import Projects from "./components/projects/Projects";
import Architecture from "./components/Architecture";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import SectionGirlGuide from "./components/SectionGirlGuide";
import { architectures } from "./data/portfolio";

function App() {
  const [selectedArchId, setSelectedArchId] = useState<string>(architectures[0].id);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Roadmap />
      <Skills />
      <Experience />
      <Projects onSelectArchitecture={setSelectedArchId} />
      <Architecture selectedId={selectedArchId} onSelectId={setSelectedArchId} />
      <Certifications />
      <Contact />
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Sona Pandi. Built with React & TypeScript.</p>
      </footer>
      <SectionGirlGuide />
    </>
  );
}

export default App;