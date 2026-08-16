import { useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsTouch, usePrefersReducedMotion } from "../hooks/useMedia";

const NODES = [
  { x: 50, y: 18, r: 3.2 },
  { x: 72, y: 32, r: 2.4 },
  { x: 82, y: 55, r: 2.8 },
  { x: 68, y: 78, r: 2.2 },
  { x: 42, y: 84, r: 2.6 },
  { x: 22, y: 66, r: 2.3 },
  { x: 18, y: 40, r: 2.7 },
  { x: 36, y: 24, r: 2.1 },
  { x: 50, y: 50, r: 4.4 },
];

const EDGES: [number, number][] = [
  [8, 0],
  [8, 1],
  [8, 2],
  [8, 3],
  [8, 4],
  [8, 5],
  [8, 6],
  [8, 7],
  [0, 1],
  [1, 2],
  [2, 3],
  [4, 5],
  [6, 7],
  [0, 7],
];

const ORBITS = [
  { label: "RAG", angle: 18, radius: 46 },
  { label: "LLM", angle: 88, radius: 50 },
  { label: "AGENTS", angle: 160, radius: 48 },
  { label: "ML", angle: 230, radius: 52 },
  { label: "PYTHON", angle: 300, radius: 47 },
];

export default function AIVisual() {
  const wrap = useRef<HTMLDivElement>(null);
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rxSrc = useMotionValue(0);
  const rySrc = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 18 });
  const y = useSpring(my, { stiffness: 60, damping: 18 });
  const rx = useSpring(rxSrc, { stiffness: 40, damping: 20 });
  const ry = useSpring(rySrc, { stiffness: 40, damping: 20 });

  const onMove = (e: PointerEvent) => {
    if (touch || reduced || !wrap.current) return;
    const rect = wrap.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px * 18);
    my.set(py * 14);
    rySrc.set(px * 10);
    rxSrc.set(-py * 10);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
    rxSrc.set(0);
    rySrc.set(0);
  };

  return (
    <motion.div
      ref={wrap}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x, y, rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="relative mx-auto aspect-square w-full max-w-[420px] lg:max-w-[520px]"
      aria-hidden
    >
      <div className="absolute inset-[8%] rounded-full border border-line" />
      <div className="absolute inset-[18%] rounded-full border border-line/70" />
      <div
        className="absolute inset-[12%] rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle at 38% 32%, rgba(182,0,168,0.28), transparent 52%), radial-gradient(circle at 68% 70%, rgba(190,76,0,0.22), transparent 48%), radial-gradient(circle at 50% 50%, rgba(118,33,176,0.18), transparent 60%)",
        }}
      />

      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {EDGES.map(([a, b], i) => (
          <line
            key={i}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="rgba(215,226,234,0.28)"
            strokeWidth="0.35"
          />
        ))}
        {NODES.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={i === 8 ? "#B600A8" : "#D7E2EA"}
            opacity={i === 8 ? 0.95 : 0.7}
          />
        ))}
      </svg>

      {ORBITS.map((o) => {
        const rad = (o.angle * Math.PI) / 180;
        const left = 50 + Math.cos(rad) * o.radius;
        const top = 50 + Math.sin(rad) * o.radius;
        return (
          <span
            key={o.label}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium uppercase tracking-[0.22em] text-ink-2/80 sm:text-xs"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            {o.label}
          </span>
        );
      })}
    </motion.div>
  );
}
