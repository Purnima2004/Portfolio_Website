import FadeIn from "./FadeIn";

export default function SectionHeading({
  kicker,
  children,
}: {
  kicker?: string;
  children: string;
}) {
  return (
    <FadeIn className="mb-10 md:mb-16">
      {kicker ? (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-muted">
          {kicker}
        </p>
      ) : null}
      <h2
        className="hero-heading font-black uppercase leading-none tracking-tight"
        style={{ fontSize: "clamp(2.75rem, 9vw, 7.5rem)" }}
      >
        {children}
      </h2>
    </FadeIn>
  );
}
