import { ArrowUpRight } from "lucide-react";
import { person, socials } from "../data/portfolio";
import MagneticButton from "./animations/MagneticButton";
import FadeIn from "./animations/FadeIn";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
    >
      <FadeIn>
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-muted">
          Let&apos;s connect
        </p>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(2.6rem, 9vw, 7rem)" }}
        >
          Let&apos;s build
          <br />
          something
          <br />
          intelligent.
        </h2>
        <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-ink-2 sm:text-lg">
          {person.availability}
        </p>
      </FadeIn>

      <FadeIn delay={0.12} className="mt-10 flex flex-wrap gap-3">
        <MagneticButton
          href={`mailto:${person.email}`}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ink accent-gradient"
        >
          Email
          <ArrowUpRight size={16} />
        </MagneticButton>
        {socials
          .filter((s) => s.label !== "Email")
          .map((s) => (
            <MagneticButton
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ink accent-gradient"
            >
              {s.label}
              <ArrowUpRight size={16} />
            </MagneticButton>
          ))}
      </FadeIn>
    </section>
  );
}
