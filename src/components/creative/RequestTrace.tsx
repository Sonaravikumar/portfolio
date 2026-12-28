import { useEffect, useRef, useState } from "react";
import BackendBackdrop from "./BackendBackdrop";
import "./Backend.css";

// The page is read as one request: scrolling carries it from the client to a 200 response
const stages = ["client", "gateway", "auth", "service", "database", "200 OK"];

/** Site background after the intro: the backend network, plus a scroll-driven request trace. */
function RequestTrace() {
  const [stage, setStage] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      railRef.current?.style.setProperty("--trace", String(progress));
      setStage(Math.round(progress * (stages.length - 1)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div aria-hidden="true">
      <BackendBackdrop className="site-backdrop" />

      <div className="trace-rail" ref={railRef}>
        <div className="trace-fill" />
        {stages.map((name, i) => (
          <span
            key={name}
            className={`trace-stage${i <= stage ? " done" : ""}${i === stage ? " current" : ""}`}
            style={{ top: `${(i / (stages.length - 1)) * 100}%` }}
          >
            <em>{name}</em>
          </span>
        ))}
      </div>
    </div>
  );
}

export default RequestTrace;
