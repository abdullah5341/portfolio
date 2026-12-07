import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { StaggerGroup, StaggerItem } from "./Stagger";
import { skillGroups } from "@/data/resume";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Toolbox" title="Skills" />
      </Reveal>

      <StaggerGroup className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <StaggerItem
            key={group.label}
            className="spot rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent-2/40"
          >
            <p className="mb-3 font-mono text-xs uppercase tracking-wide text-accent-2">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-surface-2 px-3 py-1 text-sm text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
