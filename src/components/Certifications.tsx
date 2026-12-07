import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { StaggerGroup, StaggerItem } from "./Stagger";
import { certifications } from "@/data/resume";

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Growth" title="Certifications" />
      </Reveal>

      <StaggerGroup className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => (
          <StaggerItem
            key={cert.title}
            className="flex items-start gap-3 spot rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/40"
          >
            <span className="mt-1 text-accent">✓</span>
            <div>
              <p className="text-sm font-medium text-foreground">
                {cert.title}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {cert.issuer ? `${cert.issuer} · ` : ""}
                {cert.date}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
