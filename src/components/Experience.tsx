import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Career" title="Work Experience" />
      </Reveal>

      <ol className="relative border-l border-border pl-6">
        {experience.map((item, i) => (
          <Reveal
            key={`${item.company}-${item.start}`}
            as="li"
            delay={Math.min(i * 0.08, 0.4)}
            className="group relative mb-10 last:mb-0"
          >
            <span className="absolute -left-[31px] mt-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background transition-shadow group-hover:shadow-[0_0_12px_2px_rgba(94,234,212,0.5)]" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-medium text-foreground">
                {item.role}
              </h3>
              <span className="font-mono text-xs text-muted">
                {item.start} — {item.end}
              </span>
            </div>

            <p className="mt-0.5 text-sm text-accent">
              {item.website ? (
                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {item.company}
                </a>
              ) : (
                item.company
              )}
              <span className="text-muted"> · {item.location}</span>
            </p>

            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
