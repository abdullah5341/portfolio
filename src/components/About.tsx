import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { StaggerGroup, StaggerItem } from "./Stagger";

const highlights = [
  {
    label: "Core Stack",
    value: ".NET & SQL Server",
  },
  {
    label: "Also Building With",
    value: "React, Next.js, Angular, Flutter",
  },
  {
    label: "Also An",
    value: "Implementation Consultant for international clients",
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Introduction" title="About Me" />
      </Reveal>

      <div className="grid gap-10 md:grid-cols-3">
        <Reveal delay={0.1} className="md:col-span-2">
          <p className="text-base leading-relaxed text-muted md:text-lg">
            I&apos;m a Full Stack Developer based in Karachi, Pakistan, with
            strong expertise in .NET and SQL Server, and hands-on experience
            across React, Flutter, Next.js, and Angular. Alongside
            development, I&apos;ve worked as an Implementation Consultant,
            collaborating directly with international clients on requirement
            gathering, product deployment, and issue resolution. I care about
            building scalable architectures, managing state efficiently, and
            shipping reliable, user-centric applications.
          </p>
        </Reveal>

        <StaggerGroup className="flex flex-col gap-4">
          {highlights.map((item) => (
            <StaggerItem
              key={item.label}
              className="rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-accent/40"
            >
              <p className="font-mono text-xs uppercase tracking-wide text-accent">
                {item.label}
              </p>
              <p className="mt-1 text-sm text-foreground">{item.value}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
