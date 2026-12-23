import { useState } from "react";
import "./Architecture.css";
import { architectures } from "../data/portfolio";
import type { ArchitectureNode } from "../types/portfolio";
import systemArchImg from "../assets/system_arch.png";

function getNodeIcon(type: ArchitectureNode["type"]) {
  switch (type) {
    case "client":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case "gateway":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "backend":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case "queue":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "database":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case "integration":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

const defaultSpecs = [
  { label: "Pattern", value: "Decoupled Microservices & Worker Queues" },
  { label: "Reliability", value: "Auto-Retry Dead Letter Queues & Failover" },
  { label: "Security", value: "HMAC Signature Verification & Rate Limiting" },
  { label: "Persistence", value: "Atomic Operations & Distributed Redis Cache" },
];

interface ArchitectureProps {
  selectedId?: string;
  onSelectId?: (id: string) => void;
}

/** Each system drawn as a tower of floors: open a floor to see what it does. */
function Architecture({ selectedId: controlledId, onSelectId }: ArchitectureProps) {
  const [internalId, setInternalId] = useState<string>(architectures[0].id);
  const [floor, setFloor] = useState(0);
  const selectedId = controlledId ?? internalId;
  const setSelectedId = onSelectId ?? setInternalId;

  const activeArch =
    architectures.find((arch) => arch.id === selectedId) || architectures[0];

  return (
    <section className="bp" id="architecture">
      <h2 className="section-title">
        System <span className="gradient-text">Architectures</span>
      </h2>
      <p className="section-subtitle">Choose a system, then open a floor to follow the request through it.</p>

      <div className="bp-systems">
        {architectures.map((arch) => (
          <button
            key={arch.id}
            type="button"
            className={arch.id === activeArch.id ? "active" : ""}
            aria-pressed={arch.id === activeArch.id}
            onClick={() => {
              setSelectedId(arch.id);
              setFloor(0);
            }}
          >
            {arch.title.split(" - ")[0]}
          </button>
        ))}
      </div>

      <div className="bp-layout">
        <figure className="bp-art">
          <img src={systemArchImg} alt="Sona sitting on a tower of system architecture layers" />
        </figure>

        <div className="bp-main" key={activeArch.id}>
          <span className="bp-badge">{activeArch.badge ?? "Production Architecture"}</span>
          <h3>{activeArch.title}</h3>
          <p className="bp-overview">{activeArch.overview}</p>
          <ul className="bp-tags">
            {activeArch.highlights.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <ol className="bp-tower">
            {activeArch.nodes.map((node, index) => {
              const open = index === floor;
              return (
                <li key={node.name} className={open ? "open" : ""} style={{ "--i": index } as React.CSSProperties}>
                  <button type="button" aria-expanded={open} onClick={() => setFloor(index)}>
                    <span className="bp-icon">{getNodeIcon(node.type)}</span>
                    <span className="bp-name">
                      <small>
                        {String(index + 1).padStart(2, "0")} · {node.layer}
                      </small>
                      {node.name}
                    </span>
                    {node.protocol && <span className="bp-protocol">{node.protocol}</span>}
                  </button>
                  {open && <p>{node.detail}</p>}
                </li>
              );
            })}
          </ol>

          <details className="bp-more">
            <summary>Engineering decisions</summary>
            <ul>
              {activeArch.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </details>
          <details className="bp-more">
            <summary>System guarantees &amp; patterns</summary>
            <dl>
              {(activeArch.specs ?? defaultSpecs).map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>
    </section>
  );
}

export default Architecture;
