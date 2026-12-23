import { useEffect, useRef, useState } from "react";
import robot from "../../assets/CUTE AI ROBOT.png";
import CartoonSky from "./CartoonSky";
import "./Creative.css";

/** Appears after the hero: a cartoon sky, plus a robot that runs with the scroll. */
function RunningBackdrop() {
  const [visible, setVisible] = useState(false);
  const [running, setRunning] = useState(false);
  const laneRef = useRef<HTMLDivElement>(null);
  const idleRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      laneRef.current?.style.setProperty("--run", String(max > 0 ? window.scrollY / max : 0));
      setVisible(window.scrollY > window.innerHeight * 0.6);
      // The career run has its own runner, so the little robot steps aside there
      const run = document.getElementById("roadmap")?.getBoundingClientRect();
      const inCareerRun = !!run && run.top < window.innerHeight * 0.5 && run.bottom > window.innerHeight * 0.5;
      if (laneRef.current) laneRef.current.style.visibility = inCareerRun ? "hidden" : "";
      setRunning(true);
      if (idleRef.current) window.clearTimeout(idleRef.current);
      idleRef.current = window.setTimeout(() => setRunning(false), 180);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleRef.current) window.clearTimeout(idleRef.current);
    };
  }, []);

  return (
    <div className={`run-backdrop${visible ? " visible" : ""}`} aria-hidden="true">
      <CartoonSky />

      <div className={`run-lane${running ? " running" : ""}`} ref={laneRef}>
        <div className="run-runner">
          <img src={robot} alt="" />
        </div>
      </div>
    </div>
  );
}

export default RunningBackdrop;
