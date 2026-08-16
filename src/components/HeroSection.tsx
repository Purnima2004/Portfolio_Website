import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { person } from "../data/portfolio";
import HeroPortrait from "./HeroPortrait";
import MagneticButton from "./animations/MagneticButton";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useMedia";

export default function HeroSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(118,33,176,0.16),transparent_55%)]" />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-start gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-muted"
          >
            {person.role}
          </motion.p>

          <h1
            className="hero-heading max-w-full font-black uppercase leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.6rem, 10.5vw, 9.5rem)" }}
          >
            <span className="block">HI,</span>
            <span className="block">I&apos;M PURNIMA.</span>
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-6 max-w-md text-sm font-light uppercase tracking-[0.18em] text-ink-2 sm:text-base"
          >
            {person.tagline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink accent-gradient shadow-[0_0_40px_rgba(182,0,168,0.18)] transition-opacity duration-200 hover:opacity-90"
            >
              View my work
              <ArrowDownRight size={16} />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink accent-gradient shadow-[0_0_40px_rgba(182,0,168,0.18)] transition-opacity duration-200 hover:opacity-90"
            >
              Let&apos;s connect
              <ArrowUpRight size={16} />
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="pointer-events-auto mx-auto w-full"
        >
          <HeroPortrait />
        </motion.div>
      </div>
    </section>
  );
}
