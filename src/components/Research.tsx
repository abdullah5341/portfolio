import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { StaggerGroup, StaggerItem } from "./Stagger";
import CircuitDiagram from "./CircuitDiagram";
import {
  personal,
  researchFocus,
  researchQuestions,
  researchStatus,
} from "@/data/resume";

export default function Research() {
  return (
    <section id="research" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Beyond the code" title="Research" />
      </Reveal>

      <Reveal delay={0.05}>
        <p className="max-w-3xl font-display text-xl leading-snug text-foreground md:text-2xl">
          I want AI that is{" "}
          <span className="text-gradient">accurate, honest about its limits</span>{" "}
          and safe enough for medicine, and I&apos;m exploring whether quantum
          machine learning can help get it there.
        </p>
      </Reveal>

      <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2">
        {researchFocus.map((f, i) => (
          <StaggerItem
            key={f.title}
            className="spot rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl border font-display text-xl ${
                  i === 0
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-accent-2/40 bg-accent-2/10 text-accent-2"
                }`}
              >
                {f.icon}
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {f.title}
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{f.blurb}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {f.topics.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <Reveal delay={0.1}>
        <div className="spot mt-5 overflow-hidden rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-foreground">
              From qubits to clinical trust
            </h3>
            <span className="font-mono text-xs text-muted">
              variational circuit, illustrative
            </span>
          </div>
          <div className="mt-4">
            <CircuitDiagram />
          </div>
          <p className="mt-2 text-sm text-muted">
            Encode patient features into a quantum state, entangle, learn the
            rotation angles, then measure. The part I care most about comes
            after: <span className="text-accent-3">calibrating the output and
            quantifying uncertainty</span> so a clinician knows how far to
            trust it.
          </p>
        </div>
      </Reveal>

      <div className="mt-5 grid gap-5 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="spot h-full rounded-2xl border border-border bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Questions I want to answer
            </p>
            <ol className="mt-4 space-y-4">
              {researchQuestions.map((q, i) => (
                <li key={q} className="flex gap-4 text-sm leading-relaxed text-muted">
                  <span className="font-mono text-accent-3">0{i + 1}</span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <div className="spot flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-2">
              Research path
            </p>
            <dl className="mt-4 space-y-4">
              {researchStatus.map((s) => (
                <div key={s.label}>
                  <dt className="font-mono text-xs text-accent-3">{s.label}</dt>
                  <dd className="mt-0.5 text-sm text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={personal.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-border px-4 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#a6ce39] text-[9px] font-bold text-black">
                iD
              </span>
              ORCID {personal.orcidId}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
