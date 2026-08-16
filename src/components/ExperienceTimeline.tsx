import { useState } from "react";
import { experience, type ExperienceItem } from "../data/portfolio";
import ExperienceCard from "./ExperienceCard";
import ExperienceDetail from "./ExperienceDetail";
import SectionHeading from "./animations/SectionHeading";

export default function ExperienceTimeline() {
  const [active, setActive] = useState<ExperienceItem | null>(null);

  return (
    <section
      id="experience"
      className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-muted">
        Where I have worked
      </p>
      <SectionHeading>Experience</SectionHeading>

      <div className="grid gap-5 md:grid-cols-3">
        {experience.map((item, i) => (
          <ExperienceCard
            key={item.id}
            item={item}
            index={i}
            onOpen={() => setActive(item)}
          />
        ))}
      </div>

      <ExperienceDetail item={active} onClose={() => setActive(null)} />
    </section>
  );
}
