import { marqueeRowOne, marqueeRowTwo } from "../data/portfolio";

function Row({
  items,
  reverse,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-10 py-3 ${reverse ? "marquee-reverse" : "marquee"}`}
        style={{ willChange: "transform" }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="outlined-type whitespace-nowrap text-3xl font-black uppercase tracking-tight sm:text-5xl md:text-6xl"
          >
            {item}
            <span className="mx-6 text-muted/40">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      aria-label="Focus areas"
      className="relative border-y border-line py-4"
    >
      <style>{`
        @keyframes marquee-shift {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-33.333%, 0, 0); }
        }
        .marquee { animation: marquee-shift 42s linear infinite; }
        .marquee-reverse { animation: marquee-shift 48s linear infinite reverse; }
        @media (prefers-reduced-motion: reduce) {
          .marquee, .marquee-reverse { animation: none; }
        }
      `}</style>
      <Row items={marqueeRowOne} />
      <Row items={marqueeRowTwo} reverse />
    </section>
  );
}
