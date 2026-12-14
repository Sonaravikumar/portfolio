import { useState, useEffect, useRef } from "react";
import HeaderIntro from "./components/HeaderIntro";
import loadingVideo from "./assets/loading.mp4";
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
  const [enteredPortfolio, setEnteredPortfolio] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedArchId, setSelectedArchId] = useState<string>(architectures[0].id);
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    };
  }, []);

  const handleExplore = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    swapTimerRef.current = window.setTimeout(() => {
      setEnteredPortfolio(true);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 1500);

    endTimerRef.current = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 3000);
  };

  return (
    <>
      {!enteredPortfolio ? (
        <HeaderIntro onExplore={handleExplore} />
      ) : (
        <div className="portfolio-shell-enter">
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
        </div>
      )}

      {isTransitioning && (
        <div className="portfolio-transition-curtain" aria-hidden="true">
          <div className="curtain-glow-line" />
          <div className="video-transition-stage">
            <div className="video-transition-wrap">
              <video
                src={loadingVideo}
                autoPlay
                muted
                playsInline
                className="transition-loading-video"
              />
            </div>

            <div className="loading-dot-bar-wrap">
              <span className="loading-dot-label">Loading Portfolio</span>
              <div className="loading-dot-bar">
                {Array.from({ length: 7 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="loading-dot-node"
                    style={{ "--dot-idx": idx } as React.CSSProperties}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;