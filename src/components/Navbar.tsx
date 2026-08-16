import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, person } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/useMedia";

export default function Navbar() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const ids = ["about", "experience", "skills", "projects", "contact"];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.header
      initial={reduced ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-[background,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? "border-b border-line bg-bg/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="text-sm font-medium uppercase tracking-[0.28em] text-ink-2 transition-opacity duration-200 hover:opacity-70"
        >
          {person.firstName}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const id = item.href.slice(1);
            const isActive = active === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative text-xs font-medium uppercase tracking-[0.22em] transition-opacity duration-200 hover:opacity-70 ${
                    isActive ? "text-ink" : "text-muted"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span className="absolute -bottom-2 left-0 h-px w-full bg-ink-2/50" />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="md:hidden text-ink-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-line bg-bg/95 px-5 py-6 md:hidden">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium uppercase tracking-[0.22em] text-ink-2"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </motion.header>
  );
}
