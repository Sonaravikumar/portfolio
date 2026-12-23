import "./CartoonSky.css";

// Hand-drawn style doodles, outlined like stickers, in the theme purples
const INK = "#d8b4fe";

const art = {
  rocket: (
    <>
      <path d="M32 4C44 14 46 30 42 46H22C18 30 20 14 32 4Z" fill="#8b35e8" />
      <circle cx="32" cy="23" r="7" fill="#08050d" />
      <path d="M22 34 10 50l13-4M42 34l12 16-13-4" fill="#a855f7" />
      <path className="sky-flame" d="M25 48q7 18 14 0Z" fill={INK} />
    </>
  ),
  cloud: (
    <>
      <path d="M16 46a12 12 0 0 1 2-23 16 16 0 0 1 30-3 13 13 0 0 1 1 26Z" fill="#3b1d6e" />
      <circle cx="25" cy="34" r="2.5" fill={INK} stroke="none" />
      <circle cx="41" cy="34" r="2.5" fill={INK} stroke="none" />
      <path d="M28 39q5 5 10 0" fill="none" />
    </>
  ),
  planet: (
    <>
      <circle cx="32" cy="32" r="17" fill="#a855f7" />
      <circle cx="26" cy="26" r="4" fill="#8b35e8" stroke="none" />
      <circle cx="39" cy="39" r="3" fill="#8b35e8" stroke="none" />
      <path d="M14 30C-4 42 8 52 33 42S68 18 50 22" fill="none" />
    </>
  ),
  star: (
    <>
      <path d="M32 6l8 17 18 2-13 13 4 19-17-10-17 10 4-19L6 25l18-2Z" fill="#b78bff" />
      <circle cx="26" cy="32" r="2.5" fill="#08050d" stroke="none" />
      <circle cx="38" cy="32" r="2.5" fill="#08050d" stroke="none" />
      <path d="M27 38q5 4 10 0" fill="none" stroke="#08050d" />
    </>
  ),
  clapper: (
    <>
      <rect x="8" y="26" width="48" height="30" rx="4" fill="#3b1d6e" />
      <path d="M8 24 54 10l3 10L11 34Z" fill="#8b35e8" />
      <path d="m18 21 5 9m9-14 5 9m9-14 5 9" />
      <path d="M16 40h32M16 48h20" />
    </>
  ),
  laptop: (
    <>
      <rect x="12" y="12" width="40" height="30" rx="4" fill="#3b1d6e" />
      <path d="m26 21-7 6 7 6m12-12 7 6-7 6" fill="none" />
      <path d="M4 48h56l-5 8H9Z" fill="#8b35e8" />
    </>
  ),
  coffee: (
    <>
      <path d="M14 26h32v18a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12Z" fill="#8b35e8" />
      <path d="M46 30h4a7 7 0 0 1 0 14h-5" fill="none" />
      <path className="sky-steam" d="M22 20q-5-6 0-12m9 12q-5-6 0-12m9 12q-5-6 0-12" fill="none" />
    </>
  ),
};

type Motion = "float" | "fly" | "spin" | "drift";

// [drawing, left %, top %, size px, motion, seconds]
const sprites: [keyof typeof art, number, number, number, Motion, number][] = [
  ["cloud", 0, 12, 150, "drift", 46],
  ["cloud", 0, 68, 110, "drift", 60],
  ["rocket", 4, 82, 80, "fly", 16],
  ["planet", 84, 14, 110, "float", 7],
  ["star", 9, 38, 44, "spin", 12],
  ["star", 93, 58, 34, "spin", 9],
  ["star", 52, 8, 28, "spin", 14],
  ["clapper", 90, 76, 66, "float", 6],
  ["laptop", 2, 58, 64, "float", 8],
  ["coffee", 95, 36, 52, "float", 5],
];

function CartoonSky() {
  return (
    <div className="cartoon-sky">
      {sprites.map(([name, left, top, size, motion, seconds], i) => (
        <span
          key={i}
          className={`sky-sprite sky-${motion}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            animationDuration: `${seconds}s`,
            animationDelay: `${-i * 3.7}s`,
          }}
        >
          <svg viewBox="0 0 64 64" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {art[name]}
          </svg>
        </span>
      ))}
    </div>
  );
}

export default CartoonSky;
