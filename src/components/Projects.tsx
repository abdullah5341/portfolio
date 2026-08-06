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

      <StaggerGroup className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <motion.div
            key={project.title}
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent-2/0 opacity-0 transition-opacity duration-300 group-hover:from-accent/5 group-hover:to-accent-2/5 group-hover:opacity-100" />

            <div className="relative flex items-start justify-between gap-3">
              <h3 className="text-base font-medium text-foreground">
                {project.title}
              </h3>
              <span className="whitespace-nowrap font-mono text-xs text-muted">
                {project.start}
              </span>
            </div>
            <p className="relative mt-2 text-sm text-muted">
              {project.stack}
            </p>
          </motion.div>
        ))}
      </StaggerGroup>
    </section>
  );
}
