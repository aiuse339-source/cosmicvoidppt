/**
 * Cinematic loading sequence: a cosmic web assembles around an expanding central void
 * (anime.js drives the progress timeline + staggered title), then disintegrates into
 * particles when the viewer enters.
 */
import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { motion } from "motion/react";
import { BeamButton } from "@/components/ui";
import { mulberry32 } from "@/lib/rng";
import { settings } from "@/state/store";

const STATUS = [
  "Seeding primordial density fluctuations",
  "Letting gravity do its slow work",
  "Draining the voids",
  "Threading filaments between clusters",
  "Calibrating the dark",
];

interface Node {
  x: number;
  y: number;
  rank: number;
  vx: number;
  vy: number;
  s: number;
}

export default function Loader({ onEnter }: { onEnter: (sound: boolean) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const prog = useRef({ p: 0 });
  const leaving = useRef(0);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const [exiting, setExiting] = useState(false);

  // asset readiness: fonts + the 3D world chunk
  useEffect(() => {
    let alive = true;
    const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 2200))]);
    const world = settings.get().tier === "2d" ? Promise.resolve() : import("@/scenes/World").catch(() => null);
    Promise.all([fonts, world]).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  // title + progress timeline (anime.js)
  useEffect(() => {
    const reduced = settings.get().reducedMotion;
    const t = titleRef.current;
    if (t) {
      animate(t.querySelectorAll(".ll"), {
        opacity: [0, 1],
        translateY: [26, 0],
        delay: stagger(55, { start: 200 }),
        duration: reduced ? 1 : 1100,
        ease: "outExpo",
      });
    }
    const a = animate(prog.current, {
      p: 100,
      duration: reduced ? 600 : 3800,
      ease: "inOutQuad",
      onUpdate: () => {
        const p = prog.current.p;
        if (pctRef.current) pctRef.current.textContent = String(Math.round(p)).padStart(3, "0");
        if (statusRef.current) statusRef.current.textContent = STATUS[Math.min(STATUS.length - 1, Math.floor((p / 100) * STATUS.length))];
      },
      onComplete: () => setDone(true),
    });
    return () => {
      a.pause();
    };
  }, []);

  // web canvas
  useEffect(() => {
    const canvas = cv.current!;
    const ctx = canvas.getContext("2d")!;
    const r = mulberry32(42);
    const nodes: Node[] = [];
    for (let i = 0; i < 120; i++) {
      const a = r() * Math.PI * 2;
      const rad = 0.16 + Math.pow(r(), 0.7) * 0.62;
      nodes.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad * 0.75, rank: rad, vx: (r() - 0.5) * 0.002, vy: (r() - 0.5) * 0.002, s: 0.8 + r() * 1.8 });
    }
    const maxRank = Math.max(...nodes.map((n) => n.rank));
    const edges: { a: number; b: number; th: number }[] = [];
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, (nodes[i].y - nodes[j].y) / 0.75);
        if (d < 0.17) edges.push({ a: i, b: j, th: (nodes[i].rank + nodes[j].rank) / 2 / maxRank });
      }
    let W = 0;
    let H = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    let id = 0;
    let last = performance.now();
    const loop = (now: number) => {
      id = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const p = prog.current.p / 100;
      if (leaving.current > 0) leaving.current = Math.min(1, leaving.current + dt / 1.2);
      const L = leaving.current;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const sc = Math.min(W, H) * 1.05;
      // central void glow
      const vg = ctx.createRadialGradient(cx, cy, 0, cx, cy, sc * 0.2);
      vg.addColorStop(0, "rgba(3,4,10,1)");
      vg.addColorStop(0.7, "rgba(3,4,10,0.85)");
      vg.addColorStop(1, "rgba(112,80,184,0)");
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.arc(cx, cy, sc * 0.22, 0, 7);
      ctx.fill();
      const reveal = p * 1.12;
      ctx.lineWidth = 1;
      for (const e of edges) {
        const k = (reveal - e.th * 0.95) * 6;
        if (k <= 0) continue;
        const A = nodes[e.a];
        const B = nodes[e.b];
        const ox = L * L * (A.x * 900);
        const oy = L * L * (A.y * 900);
        ctx.strokeStyle = `rgba(131,232,255,${Math.min(1, k) * 0.28 * (1 - L)})`;
        ctx.beginPath();
        ctx.moveTo(cx + A.x * sc + ox, cy + A.y * sc + oy);
        ctx.lineTo(cx + B.x * sc + ox + (B.x - A.x) * L * 300, cy + B.y * sc + oy + (B.y - A.y) * L * 300);
        ctx.stroke();
      }
      for (const n of nodes) {
        n.x += n.vx * dt * 6;
        n.y += n.vy * dt * 6;
        const k = (reveal - (n.rank / maxRank) * 0.95) * 6;
        if (k <= 0) continue;
        const o = Math.min(1, k) * (1 - L);
        const ox = L * L * n.x * 900 + L * (n.vx * 60000);
        const oy = L * L * n.y * 900 + L * (n.vy * 60000);
        ctx.fillStyle = `rgba(245,247,255,${o})`;
        ctx.beginPath();
        ctx.arc(cx + n.x * sc + ox, cy + n.y * sc + oy, n.s * (1 + L * 1.5), 0, 7);
        ctx.fill();
        if (n.s > 2) {
          ctx.fillStyle = `rgba(131,232,255,${o * 0.18})`;
          ctx.beginPath();
          ctx.arc(cx + n.x * sc + ox, cy + n.y * sc + oy, n.s * 5, 0, 7);
          ctx.fill();
        }
      }
    };
    id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const enter = (sound: boolean) => {
    if (exiting) return;
    setExiting(true);
    leaving.current = 0.001;
    setTimeout(() => onEnter(sound), 350);
  };

  const word = "HOLES IN SPACE";
  return (
    <motion.div
      className="fixed inset-0 z-[60] bg-void"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    >
      <canvas ref={cv} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div ref={titleRef} className="display flex flex-wrap justify-center text-[clamp(30px,6vw,78px)] text-ink" aria-label={word}>
          {Array.from(word).map((c, i) => (
            <span key={i} className="ll inline-block opacity-0" aria-hidden>
              {c === " " ? "\u00A0\u00A0" : c}
            </span>
          ))}
        </div>
        <div className="mono-label mt-5 !text-ink/50">The Cosmic Voids &amp; Supervoids</div>
        <div className="mt-14 flex items-baseline gap-2 font-mono text-ink/90">
          <span ref={pctRef} className="text-5xl font-light tabular-nums">000</span>
          <span className="text-sm text-ink/40">%</span>
        </div>
        <div ref={statusRef} className="mono-label mt-3 h-4 !text-cyan/70" />
        <div className="mt-10 h-[84px]">
          {done && ready && !exiting && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4 sm:flex-row">
              <BeamButton onClick={() => enter(true)}>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_#83e8ff]" />
                Enter with sound
              </BeamButton>
              <button
                onClick={() => enter(false)}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50 transition-colors hover:text-cyan"
              >
                Enter silently
              </button>
            </motion.div>
          )}
          {done && !ready && <div className="mono-label animate-pulse !text-ink/40">Compiling the universe…</div>}
        </div>
      </div>
      <div className="absolute bottom-6 left-0 right-0 text-center font-mono text-[10px] tracking-[0.2em] text-ink/30">
        BEST EXPERIENCED FULL-SCREEN · USE ↑ ↓ OR SCROLL TO TRAVEL
      </div>
    </motion.div>
  );
}
