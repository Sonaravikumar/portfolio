import { useEffect, useRef, useState } from "react";
import { architectures, experiences, profile, projects, skillCategories } from "../../data/portfolio";
import "./Creative.css";

interface Endpoint {
  method: "GET" | "POST";
  path: string;
  hint: string;
  status: string;
  body: () => unknown;
}

// Every response is built from portfolio.ts, so it stays in step with the rest of the site.
const endpoints: Endpoint[] = [
  {
    method: "GET",
    path: "/v1/sona",
    hint: "Who is she?",
    status: "200 OK",
    body: () => ({
      name: profile.name,
      role: profile.role,
      location: "Madurai, Tamil Nadu, India",
      tagline: profile.tagline,
      openToWork: true,
    }),
  },
  {
    method: "GET",
    path: "/v1/experience",
    hint: "Where has she worked?",
    status: "200 OK",
    body: () =>
      experiences.map(({ role, company, duration }) => ({ role, company, duration })),
  },
  {
    method: "GET",
    path: "/v1/skills",
    hint: "What can she use?",
    status: "200 OK",
    body: () =>
      Object.fromEntries(skillCategories.slice(0, 4).map((c) => [c.title, c.skills])),
  },
  {
    method: "GET",
    path: "/v1/projects",
    hint: "What has she built?",
    status: "200 OK",
    body: () => projects.map(({ title, status }) => ({ title, status })),
  },
  {
    method: "GET",
    path: "/v1/projects/kelly-gang/pipeline",
    hint: "How does it work?",
    status: "200 OK",
    body: () => ({
      project: architectures[0].title,
      steps: architectures[0].nodes.map((n) => `${n.layer}: ${n.name}`),
    }),
  },
  {
    method: "POST",
    path: "/v1/hire",
    hint: "Let's work together",
    status: "201 Created",
    body: () => ({
      message: "Great choice! The contact form is one click away.",
      next: "#contact",
    }),
  },
];

const hops = ["Client", "Gateway", "Auth", "Service", "Data"];

function ApiPlayground() {
  const [active, setActive] = useState(0);
  const [hop, setHop] = useState(hops.length);
  const [typed, setTyped] = useState(Number.MAX_SAFE_INTEGER);
  const timerRef = useRef<number | null>(null);
  const consoleRef = useRef<HTMLDivElement>(null);

  const endpoint = endpoints[active];
  const response = JSON.stringify(endpoint.body(), null, 2);
  const inFlight = hop < hops.length;

  const stop = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
  };

  useEffect(() => stop, []);

  const send = (index: number) => {
    stop();
    setActive(index);

    // Stacked layout: the console sits below the buttons, so bring it into view
    if (window.matchMedia("(max-width: 860px)").matches) {
      consoleRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHop(hops.length);
      setTyped(Number.MAX_SAFE_INTEGER);
      return;
    }

    const total = JSON.stringify(endpoints[index].body(), null, 2).length;
    const step = Math.max(3, Math.ceil(total / 70));
    let currentHop = 0;
    let chars = 0;
    let ticks = 0;
    setHop(0);
    setTyped(0);

    timerRef.current = window.setInterval(() => {
      ticks += 1;
      if (currentHop < hops.length) {
        if (ticks % 7 === 0) setHop(++currentHop);
        return;
      }
      chars += step;
      setTyped(chars);
      if (chars >= total) stop();
    }, 20);
  };

  return (
    <section className="api-playground" id="api">
      <h2 className="section-title">
        Talk to my <span className="gradient-text">Backend</span>
      </h2>
      <p className="section-subtitle">
        Don&apos;t just read about me. Send a request and watch it travel through the stack.
      </p>

      <div className="api-shell">
        <div className="api-endpoints">
          {endpoints.map((item, i) => (
            <button
              key={item.path}
              type="button"
              className={`api-endpoint${i === active ? " active" : ""}`}
              aria-pressed={i === active}
              onClick={() => send(i)}
            >
              <span className={`api-method api-method-${item.method.toLowerCase()}`}>
                {item.method}
              </span>
              <span className="api-path">{item.path}</span>
              <span className="api-hint">{item.hint}</span>
            </button>
          ))}
        </div>

        <div className="api-console" ref={consoleRef}>
          <ol className="api-route" aria-hidden="true">
            {hops.map((name, i) => (
              <li key={name} className={i < hop ? "done" : i === hop ? "live" : ""}>
                {name}
              </li>
            ))}
          </ol>

          <div className="api-console-bar">
            <span className="api-request">
              {endpoint.method} {endpoint.path}
            </span>
            <span className={`api-status${inFlight ? " pending" : ""}`}>
              {inFlight ? "sending…" : endpoint.status}
            </span>
          </div>

          <pre className="api-response" tabIndex={0}>
            {inFlight ? "" : response.slice(0, typed)}
          </pre>

          <div className="api-console-foot">
            <span>Demo API, answered right in your browser</span>
            {endpoint.method === "POST" && !inFlight && (
              <a href="#contact" className="api-cta">
                Open contact form →
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ApiPlayground;
