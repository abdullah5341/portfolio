import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { StaggerGroup, StaggerItem } from "./Stagger";
import { education } from "@/data/resume";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Background" title="Education" />
      </Reveal>

      <StaggerGroup className="flex flex-col gap-4">
        {education.map((item) => (
          <StaggerItem
            key={item.degree}
            className="flex flex-col gap-1 spot rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="text-base font-medium text-foreground">
                {item.degree}
              </h3>
              <p className="mt-0.5 text-sm text-muted">
                {item.institute} · {item.location}
                {item.detail ? ` · ${item.detail}` : ""}
              </p>
            </div>
            <span className="whitespace-nowrap font-mono text-xs text-accent">
              {item.start} — {item.end}
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
