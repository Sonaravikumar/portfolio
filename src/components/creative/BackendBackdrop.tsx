import { useEffect, useRef } from "react";

const CELL = 56;

type Point = { x: number; y: number };
type Route = { points: Point[]; length: number; offset: number; speed: number };

/** Random right-angled path across the grid, like a service call hopping between machines. */
function makeRoute(width: number, height: number, index: number, total: number): Route {
  const snap = (v: number) => Math.round(v / CELL) * CELL;
  let x = -CELL;
  let y = snap(((index + 0.5) / total) * height);
  const points: Point[] = [{ x, y }];
  let length = 0;

  while (x < width) {
    const nextX = x + CELL * (3 + Math.floor(Math.random() * 5));
    points.push({ x: nextX, y });
    length += nextX - x;
    x = nextX;

    const step = CELL * (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2));
    const nextY = Math.min(snap(height), Math.max(0, y + step));
    points.push({ x, y: nextY });
    length += Math.abs(nextY - y);
    y = nextY;
  }

  return { points, length, offset: Math.random(), speed: 70 + Math.random() * 80 };
}

function pointAt(route: Route, distance: number): Point {
  let left = distance;
  for (let i = 1; i < route.points.length; i++) {
    const a = route.points[i - 1];
    const b = route.points[i];
    const segment = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
    if (left <= segment && segment > 0) {
      const t = left / segment;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    left -= segment;
  }
  return route.points[route.points.length - 1];
}

/** Backend network: a dot grid, thin service routes, and data packets travelling along them. */
function BackendBackdrop({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = document.createElement("canvas"); // grid and routes, drawn once per resize
    let routes: Route[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(base, 0, 0, width, height);

      routes.forEach((route) => {
        const head = (route.offset * route.length + (time / 1000) * route.speed) % route.length;

        // Fading tail behind each packet
        for (let i = 14; i >= 0; i--) {
          const d = head - i * 6;
          if (d < 0) continue;
          const p = pointAt(route, d);
          ctx.fillStyle = `rgba(139, 53, 232, ${0.75 * (1 - i / 15)})`;
          ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
        }

        // A node lights up as the packet passes through it
        let travelled = 0;
        route.points.forEach((node, i) => {
          if (i > 0) {
            const prev = route.points[i - 1];
            travelled += Math.abs(node.x - prev.x) + Math.abs(node.y - prev.y);
          }
          const since = head - travelled;
          if (i % 2 || since < 0 || since > 90) return;
          const fade = 1 - since / 90;
          ctx.strokeStyle = `rgba(166, 107, 240, ${fade * 0.8})`;
          ctx.strokeRect(node.x - 5 - (1 - fade) * 9, node.y - 5 - (1 - fade) * 9, 10 + (1 - fade) * 18, 10 + (1 - fade) * 18);
        });
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = base.width = width * dpr;
      canvas.height = base.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const total = Math.max(4, Math.round(height / 130));
      routes = Array.from({ length: total }, (_, i) => makeRoute(width, height, i, total));

      const g = base.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = "rgba(255, 255, 255, 0.07)";
      for (let x = 0; x <= width; x += CELL) {
        for (let y = 0; y <= height; y += CELL) g.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
      }
      routes.forEach(({ points }) => {
        g.strokeStyle = "rgba(139, 53, 232, 0.16)";
        g.beginPath();
        points.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
        g.stroke();
        g.fillStyle = "#050506";
        g.strokeStyle = "rgba(139, 53, 232, 0.42)";
        points.forEach((p, i) => {
          if (i % 2) return;
          g.fillRect(p.x - 3.5, p.y - 3.5, 7, 7);
          g.strokeRect(p.x - 3.5, p.y - 3.5, 7, 7);
        });
      });

      draw(0);
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className={`backend-canvas ${className}`} aria-hidden="true" />;
}

export default BackendBackdrop;
