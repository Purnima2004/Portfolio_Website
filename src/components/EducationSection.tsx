import { education } from "../data/portfolio";
import FadeIn from "./animations/FadeIn";
import SectionHeading from "./animations/SectionHeading";

export default function EducationSection() {
  const item = education[0];

  return (
    <section
      id="education"
      className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-muted">
        Why it matters
      </p>
      <SectionHeading>Education</SectionHeading>

      <FadeIn>
        <article className="glass-card max-w-3xl rounded-[28px] p-8 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
            {item.dates}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
            {item.degree}
          </h3>
          <p className="mt-2 text-sm uppercase tracking-[0.16em] text-ink-2">
            {item.school}
          </p>
          {item.metric ? (
            <p className="mt-6 text-lg font-light text-ink-2">{item.metric}</p>
          ) : null}
        </article>
      </FadeIn>
    </section>
  );
}
