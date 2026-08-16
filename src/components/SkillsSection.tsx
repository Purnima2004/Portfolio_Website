import { useState } from "react";
import { skillGroups } from "../data/portfolio";
import SkillCategory from "./SkillCategory";
import SectionHeading from "./animations/SectionHeading";

export default function SkillsSection() {
  const [active, setActive] = useState(skillGroups[0].id);

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-muted">
        What I know
      </p>
      <SectionHeading>Skills</SectionHeading>

      <div
        role="tablist"
        aria-label="Skill categories"
        className="mb-10 flex flex-wrap gap-2"
      >
        {skillGroups.map((group) => {
          const selected = group.id === active;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(group.id)}
              className={`rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                selected
                  ? "accent-gradient text-ink"
                  : "btn-ghost text-muted hover:text-ink-2"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      {skillGroups.map((group) => (
        <SkillCategory
          key={group.id}
          group={group}
          active={group.id === active}
        />
      ))}
    </section>
  );
}
