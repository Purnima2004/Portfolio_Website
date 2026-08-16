import type { SkillGroup } from "../data/portfolio";
import { motion } from "framer-motion";
import SkillIcon from "./SkillIcon";

export default function SkillCategory({
  group,
  active,
}: {
  group: SkillGroup;
  active: boolean;
}) {
  if (!active) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <p className="mb-8 max-w-xl text-sm font-light leading-relaxed text-muted">
        {group.blurb}
      </p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {group.skills.map((skill) => (
          <li key={skill.name}>
            <article
              data-cursor="hover"
              className="glass-card flex h-full gap-4 rounded-2xl p-5 hover:-translate-y-1"
            >
              <span
                className="flex h-12 min-w-12 shrink-0 items-center justify-center rounded-2xl border border-line px-2.5 text-ink-2"
                style={{
                  background:
                    "linear-gradient(160deg, rgb(182 0 168 / 18%), rgb(190 76 0 / 10%))",
                }}
              >
                <SkillIcon name={skill.name} />
              </span>
              <div>
                <h3 className="text-lg font-medium tracking-tight text-ink">
                  {skill.name}
                </h3>
                <p className="mt-1 text-sm font-light leading-relaxed text-muted">
                  {skill.note}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
