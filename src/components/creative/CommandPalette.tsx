import { useEffect, useRef, useState } from "react";
import { profile } from "../../data/portfolio";
import robot from "../../assets/CUTE AI ROBOT.png";
import "./Creative.css";

interface Command {
  label: string;
  tag: string;
  run: () => void;
}

const goTo = (id: string) => () =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const open = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");

const commands: Command[] = [
  ...[
    ["hero", "Home"],
    ["about", "About"],
    ["api", "API playground"],
    ["roadmap", "Roadmap"],
    ["skills", "Skills"],
    ["experience", "Experience"],
    ["projects", "Projects"],
    ["architecture", "Architecture"],
    ["certifications", "Certifications"],
    ["contact", "Contact"],
  ].map(([id, label]) => ({ label, tag: "Go to", run: goTo(id) })),
  {
    label: "Download CV",
    tag: "Action",
    run: () => {
      const link = document.createElement("a");
      link.href = "/Sona_Pandi_AI_Backend_Developer.pdf";
      link.download = "Sona_Pandi_AI_Backend_Developer.pdf";
      link.click();
    },
  },
  { label: "Open GitHub", tag: "Link", run: open(profile.github) },
  { label: "Open LinkedIn", tag: "Link", run: open(profile.linkedin) },
];

function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const [fallen, setFallen] = useState(false);

  const matches = commands.filter((c) =>
    `${c.tag} ${c.label}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  const toggle = (next: boolean) => {
    setIsOpen(next);
    setQuery("");
    setCursor(0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((v) => !v);
        setQuery("");
        setCursor(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    listRef.current?.children[cursor]?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  const runCommand = (command: Command) => {
    toggle(false);
    command.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") toggle(false);
    if (e.key === "Tab") e.preventDefault();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, matches.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    }
    if (e.key === "Enter" && matches[cursor]) runCommand(matches[cursor]);
  };

  return (
    <>
      {/* The robot is its own control, a sibling of the button, so poking it can never open the menu */}
      <button type="button" className="cmdk-buddy" onClick={() => setFallen(true)} aria-label="Poke the robot">
        <img
          className={`cmdk-robot${fallen ? " fallen" : ""}`}
          src={robot}
          alt=""
          onAnimationEnd={() => setFallen(false)}
        />
        <span className="cmdk-hi" aria-hidden="true">
          {fallen ? "Whoa! 😵" : "Hi! 👋"}
        </span>
      </button>

      <button type="button" className="cmdk-fab" onClick={() => toggle(true)} aria-label="Open quick menu">
        <span aria-hidden="true">✦</span>
        <span className="cmdk-label">Quick jump</span>
        <kbd>Ctrl K</kbd>
      </button>

      {isOpen && (
        <div className="cmdk-backdrop" onClick={() => toggle(false)}>
          <div
            className="cmdk-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Quick menu"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              className="cmdk-input"
              autoFocus
              value={query}
              placeholder="Type a command… (projects, cv, github)"
              aria-label="Search commands"
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
              onKeyDown={onInputKey}
            />
            <ul className="cmdk-list" ref={listRef}>
              {matches.map((command, i) => (
                <li key={command.label}>
                  <button
                    type="button"
                    className={`cmdk-item${i === cursor ? " active" : ""}`}
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => runCommand(command)}
                  >
                    <span>{command.label}</span>
                    <small>{command.tag}</small>
                  </button>
                </li>
              ))}
              {!matches.length && <li className="cmdk-empty">404: command not found</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default CommandPalette;
