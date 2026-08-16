import { achievements } from "../data/portfolio";
import FadeIn from "./animations/FadeIn";

export default function AchievementsSection() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
      <FadeIn>
        <h2 className="mb-10 text-xs font-medium uppercase tracking-[0.28em] text-muted">
          Achievements
        </h2>
      </FadeIn>
      <ul className="grid gap-3 md:grid-cols-2">
        {achievements.map((item, i) => (
          <li key={item.title}>
            <FadeIn delay={i * 0.05} y={16} className="h-full">
              <article className="glass-card h-full rounded-2xl p-6">
                <p className="text-lg font-medium tracking-tight text-ink">
                  {item.title}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
                  {item.organization}
                  {item.date ? ` · ${item.date}` : ""}
                </p>
                <p className="mt-3 text-sm font-light leading-relaxed text-ink-2">
                  {item.description}
                </p>
              </article>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
