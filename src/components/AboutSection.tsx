import { aboutCopy } from "../data/portfolio";
import AnimatedText from "./animations/AnimatedText";
import SectionHeading from "./animations/SectionHeading";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative mx-auto min-h-[100svh] max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-muted">
        Who I am
      </p>
      <SectionHeading>About me</SectionHeading>
      <AnimatedText
        text={aboutCopy}
        className="max-w-4xl text-xl font-light leading-relaxed text-ink-2 sm:text-2xl md:text-3xl md:leading-snug"
      />
    </section>
  );
}
