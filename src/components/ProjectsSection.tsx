import { useRef } from "react";
import { useScroll } from "framer-motion";
import { projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./animations/SectionHeading";

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  const total = projects.length;

  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-muted">
          What I have built
        </p>
        <SectionHeading>Projects</SectionHeading>
      </div>

      <div ref={container} className="relative mx-auto max-w-[1400px]">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            range={[index / total, 1]}
            progress={scrollYProgress}
            targetScale={1 - (total - 1 - index) * 0.03}
          />
        ))}
      </div>
    </section>
  );
}
