import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/useMedia";

export default function ScrollProgress() {
  const [p, setP] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (reduced) return null;

  return (
    <div
      className="fixed left-0 top-0 z-50 h-[2px] accent-gradient origin-left"
      style={{ width: `${p * 100}%` }}
      aria-hidden
    />
  );
}
