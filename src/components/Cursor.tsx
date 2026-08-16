import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useIsTouch, usePrefersReducedMotion } from "../hooks/useMedia";

export default function Cursor() {
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (touch || reduced) return;

    document.documentElement.classList.add("has-custom-cursor");
    const style = document.createElement("style");
    style.dataset.cursor = "true";
    style.textContent =
      "@media (hover: hover) and (pointer: fine) { html.has-custom-cursor, html.has-custom-cursor * { cursor: none !important; } }";
    document.head.appendChild(style);

    const move = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setOn(true);
    };
    const over = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null;
      setHover(!!el?.closest("a, button, [data-cursor='hover']"));
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      style.remove();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [touch, reduced]);

  if (touch || reduced || !on) return null;

  return (
    <motion.div
      className="custom-cursor pointer-events-none fixed z-[60] hidden mix-blend-difference md:block"
      animate={{
        x: pos.x - (hover ? 18 : 5),
        y: pos.y - (hover ? 18 : 5),
        width: hover ? 36 : 10,
        height: hover ? 36 : 10,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 28, mass: 0.4 }}
      style={{
        borderRadius: 999,
        background: "#F4F7FA",
      }}
      aria-hidden
    />
  );
}
