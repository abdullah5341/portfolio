"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { StaggerGroup, item } from "./Stagger";
import { projects } from "@/data/resume";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Work" title="Projects" />
      </Reveal>

      <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => {
          const featured = i === 0;
          return (
            <motion.div
              key={project.title}
              variants={item}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`spot group flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border bg-surface p-6 transition-colors hover:border-accent/40 ${
                featured
                  ? "border-accent/30 sm:col-span-2 lg:row-span-1"
                  : "border-border"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                    featured
                      ? "border-accent-3/40 bg-accent-3/10 text-accent-3"
                      : "border-border bg-surface-2 text-accent-2"
                  }`}
                >
                  {featured ? "★ Featured · " : ""}
                  {project.kind}
                </span>
                <span className="whitespace-nowrap font-mono text-xs text-muted">
                  {project.start}
                </span>
              </div>

              <div>
                <h3
                  className={`font-display font-semibold text-foreground ${
                    featured ? "text-2xl" : "text-lg"
                  }`}
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{project.stack}</p>
              </div>
            </motion.div>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
