import { person, socials } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-ink-2">
          {person.fullName}
        </p>
        <ul className="flex flex-wrap gap-5">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={s.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="text-xs font-medium uppercase tracking-[0.18em] text-muted transition-opacity duration-200 hover:opacity-70"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-6 max-w-[1400px] text-[11px] uppercase tracking-[0.16em] text-muted">
        © {year} {person.fullName}
      </p>
    </footer>
  );
}
