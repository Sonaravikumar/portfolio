import BackendBackdrop from "./BackendBackdrop";
import "./Backend.css";

const bootLog = [
  ["init", "node server.ts"],
  ["db", "mongodb connected"],
  ["auth", "jwt middleware loaded"],
  ["routes", "/about /skills /projects"],
  ["ai", "agent pipelines ready"],
];

/** Loading screen: the portfolio "boots" like a server. The curtain lasts 3s. */
function BootScreen() {
  return (
    <>
      <BackendBackdrop />

      <div className="boot-panel" role="status" aria-label="Loading portfolio">
        <div className="boot-bar">
          <span>sona@portfolio</span>
          <span>~/boot</span>
        </div>
        <ul className="boot-log">
          {bootLog.map(([tag, text], i) => (
            <li key={tag} style={{ animationDelay: `${0.15 + i * 0.32}s` }}>
              <b>{tag}</b>
              <span>{text}</span>
              <i>ok</i>
            </li>
          ))}
          <li className="boot-ready" style={{ animationDelay: "1.85s" }}>
            <span>GET /portfolio → 200 OK</span>
          </li>
        </ul>
        <div className="boot-progress" />
      </div>
    </>
  );
}

export default BootScreen;
