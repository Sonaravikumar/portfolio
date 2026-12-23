import "./LoadingBackdrop.css";

// [width, height] of each cartoon building in one repeat of the skyline
const buildings: [number, number][] = [
  [90, 150], [60, 230], [110, 110], [70, 190], [100, 260], [60, 140], [90, 200], [80, 120],
];
const SKYLINE_WIDTH = buildings.reduce((sum, [w]) => sum + w, 0);

/** Loading scene: a cartoon city scrolling past under a smiling moon, with a rocket overhead. */
function LoadingBackdrop() {
  return (
    <div className="load-backdrop" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className="load-star"
          style={{ left: `${(i * 41) % 100}%`, top: `${(i * 23) % 55}%`, animationDelay: `${-(i % 7) * 0.2}s` }}
        >
          ✦
        </span>
      ))}

      <svg className="load-moon" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="28" fill="#d8b4fe" />
        <circle cx="18" cy="20" r="5" fill="#b78bff" />
        <circle cx="45" cy="47" r="4" fill="#b78bff" />
        <path d="M19 30q4-5 8 0m10 0q4-5 8 0M24 40q8 8 16 0" fill="none" stroke="#3b1d6e" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <svg className="load-rocket" viewBox="0 0 64 64" stroke="#d8b4fe" strokeWidth="2.5" strokeLinejoin="round">
        <path className="load-flame" d="M25 48q7 20 14 0Z" fill="#d8b4fe" />
        <path d="M32 4C44 14 46 30 42 46H22C18 30 20 14 32 4Z" fill="#8b35e8" />
        <path d="M22 34 10 50l13-4M42 34l12 16-13-4" fill="#a855f7" />
        <circle cx="32" cy="23" r="7" fill="#08050d" />
      </svg>

      {/* Two layers moving at different speeds give the city some depth */}
      {["far", "near"].map((layer) => (
        <svg key={layer} className={`load-city load-city-${layer}`} width="100%" height="280">
          <defs>
            <pattern id={`city-${layer}`} width={SKYLINE_WIDTH} height="280" patternUnits="userSpaceOnUse">
              {buildings.map(([w, h], i) => {
                const x = buildings.slice(0, i).reduce((sum, [bw]) => sum + bw, 0);
                return (
                  <g key={i}>
                    <rect x={x + 3} y={280 - h} width={w - 6} height={h + 10} rx="10" className="load-building" />
                    {Array.from({ length: Math.floor((h - 30) / 34) }, (_, row) =>
                      [0, 1].map((col) => (
                        <rect
                          key={`${row}-${col}`}
                          x={x + 16 + col * (w - 44)}
                          y={280 - h + 18 + row * 34}
                          width="12"
                          height="16"
                          rx="3"
                          className={(row + col + i) % 3 ? "load-window" : "load-window lit"}
                        />
                      ))
                    )}
                  </g>
                );
              })}
            </pattern>
          </defs>
          <rect width="100%" height="280" fill={`url(#city-${layer})`} />
        </svg>
      ))}

      <div className="load-road" />
    </div>
  );
}

export default LoadingBackdrop;
