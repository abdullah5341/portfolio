"use client";

import { motion } from "framer-motion";
import { personal, experience, certifications } from "@/data/resume";
import RotatingRole from "./RotatingRole";
import QuantumField from "./QuantumField";
import BlochSphere from "./BlochSphere";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
    },
  }),
};

const stats = [
  { value: "2", label: "research tracks" },
  { value: `${experience.length}`, label: "teams & labs" },
  { value: `${certifications.length}`, label: "certifications" },
  { value: "M.Sc.", label: "in progress" },
];

export default function Hero() {
  const first = personal.name.split(" ")[0];
  return (
    <section id="top" className="relative overflow-hidden">
      <QuantumField className="absolute inset-0 h-full w-full opacity-70 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="blob absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="blob blob-accent2 absolute -right-16 top-10 h-80 w-80 rounded-full bg-accent-2/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 pt-16 md:grid-cols-[1.25fr_1fr] md:pt-28">
        <div className="flex flex-col items-start gap-6">
          <motion.span
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs text-muted backdrop-blur"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Open to opportunities & research collaborations
          </motion.span>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.05}
            variants={fadeUp}
            className="font-mono text-sm text-accent-3"
          >
            |ψ⟩ = α|engineer⟩ + β|researcher⟩
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-7xl"
          >
            {first}
            <span className="text-accent">.</span>
            <br />
            <RotatingRole />
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.18}
            variants={fadeUp}
            className="max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            {personal.about}
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.26}
            variants={fadeUp}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <motion.a
              href="#research"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-[#04121a] transition-shadow hover:shadow-[0_0_28px_2px_rgba(34,211,238,0.4)]"
            >
              Explore my research
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-border bg-surface/60 px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              View projects
            </motion.a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate="visible"
            custom={0.34}
            variants={fadeUp}
            className="mt-4 grid w-full max-w-xl grid-cols-4 gap-3 border-t border-border pt-5"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-semibold text-foreground">
                  {s.value}
                </dt>
                <dd className="text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative flex flex-col items-center"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-accent-2/10 blur-3xl" />
          <BlochSphere />
          <p className="mt-2 font-mono text-xs text-muted">
            one qubit · one very curious engineer
          </p>
        </motion.div>
      </div>
    </section>
  );
}
