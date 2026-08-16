import type { ExperienceItem } from "../data/portfolio";
import FadeIn from "./animations/FadeIn";
import { ArrowUpRight } from "lucide-react";

export default function ExperienceCard({
  item,
  index,
  onOpen,
}: {
  item: ExperienceItem;
  index: number;
  onOpen: () => void;
}) {
  const n = String(index + 1).padStart(2, "0");

  return (
    <FadeIn>
      <article className="glass-card flex flex-col justify-between rounded-[28px] p-6 sm:p-8 min-h-[280px] sm:min-h-[320px]">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
            {n}
            {item.date ? ` · ${item.date}` : ""}
          </p>
          <h3
            className="hero-heading mt-5 font-black uppercase leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.6rem)" }}
          >
            {item.company}
          </h3>
          <p className="mt-4 text-sm font-medium uppercase tracking-[0.16em] text-ink-2">
            {item.role}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-ink accent-gradient"
        >
          Know more about it
          <ArrowUpRight size={14} />
        </button>
      </article>
    </FadeIn>
  );
}
