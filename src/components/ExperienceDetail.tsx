import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ExperienceItem } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/useMedia";

export default function ExperienceDetail({
  item,
  onClose,
}: {
  item: ExperienceItem | null;
  onClose: () => void;
}) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  return createPortal(
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center sm:p-8"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close details"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-detail-title"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="glass-panel relative z-10 max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-6 sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 rounded-full p-2 text-ink-2 btn-ghost"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {item.date ? (
              <p className="pr-10 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
                {item.date}
              </p>
            ) : null}
            <h3
              id="experience-detail-title"
              className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              {item.role}
            </h3>
            <p className="mt-1 text-sm uppercase tracking-[0.16em] text-ink-2">
              {item.company}
            </p>
            <p className="mt-6 text-base font-light leading-relaxed text-ink-2">
              {item.summary}
            </p>
            <ul className="mt-6 space-y-3 text-sm font-light leading-relaxed text-muted">
              {item.points.map((point) => (
                <li key={point} className="relative pl-4">
                  <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-ink-2/50" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span key={tech} className="pill">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
