import { useState } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/portfolio";
import ProjectVisual from "./ProjectVisual";
import { usePrefersReducedMotion } from "../hooks/useMedia";

export default function ProjectCard({
  project,
  range,
  progress,
  targetScale,
}: {
  project: Project;
  range: [number, number];
  progress: MotionValue<number>;
  targetScale: number;
}) {
  const [broken, setBroken] = useState(false);
  const reduced = usePrefersReducedMotion();
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="sticky top-24 flex h-[100svh] items-start justify-center">
      <motion.article
        style={{ scale: reduced ? 1 : scale }}
        className="glass-panel group relative flex max-h-[calc(100svh-7rem)] w-full flex-col overflow-hidden overflow-y-auto rounded-[28px] lg:grid lg:max-h-none lg:min-h-[80vh] lg:grid-cols-2 lg:items-stretch lg:overflow-hidden"
      >
        <div className="project-media relative flex h-[38vh] min-h-[240px] w-full items-center justify-center bg-[#0a0a0a] sm:h-[42vh] lg:h-full lg:min-h-[80vh]">
          {!broken ? (
            <img
              src={project.image}
              alt={`${project.title} project visual`}
              loading="lazy"
              className="project-media-img"
              onError={() => setBroken(true)}
            />
          ) : (
            <div className="flex h-full items-center p-4">
              <ProjectVisual visual={project.visual} />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              {project.number} · {project.category}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-4 text-sm font-light leading-relaxed text-ink-2 sm:text-base">
              {project.description}
            </p>
            {project.outcome ? (
              <p className="mt-3 text-sm font-light leading-relaxed text-muted">
                {project.outcome}
              </p>
            ) : null}
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="pill">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink accent-gradient"
              >
                Source Code <ArrowUpRight size={14} />
              </a>
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink accent-gradient"
                >
                  Live <ArrowUpRight size={14} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
