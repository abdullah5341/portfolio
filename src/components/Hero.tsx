"use client";

import { motion } from "framer-motion";
import { personal } from "@/data/resume";
import RotatingRole from "./RotatingRole";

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

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex max-w-5xl flex-col items-start gap-6 overflow-hidden px-6 pb-24 pt-20 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="blob blob-accent absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <div className="blob blob-accent2 absolute -right-16 top-10 h-80 w-80 rounded-full bg-accent-2/20 blur-3xl" />
      </div>

      <motion.span
        initial="hidden"
        animate="visible"
        custom={0}
        variants={fadeUp}
        className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
        Open to new opportunities
      </motion.span>

      <motion.h1
        initial="hidden"
        animate="visible"
        custom={0.08}
        variants={fadeUp}
        className="text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl"
      >
        Hi, I&apos;m {personal.name.split(" ")[0]}
        <span className="text-accent">.</span>
        <br />
        <RotatingRole />
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="visible"
        custom={0.16}
        variants={fadeUp}
        className="max-w-2xl text-base leading-relaxed text-muted md:text-lg"
      >
        {personal.about}
      </motion.p>

      <motion.div
        initial="hidden"
        animate="visible"
        custom={0.24}
        variants={fadeUp}
        className="flex flex-wrap items-center gap-4 pt-2"
      >
        <motion.a
          href="#projects"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-[#04120e] shadow-[0_0_0_0_rgba(94,234,212,0.5)] transition-shadow hover:shadow-[0_0_24px_2px_rgba(94,234,212,0.35)]"
        >
          View Projects
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
        >
          Get in Touch
        </motion.a>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        custom={0.32}
        variants={fadeUp}
        className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-sm text-muted"
      >
        <span>📍 {personal.location}</span>
        <a href={`mailto:${personal.email}`} className="hover:text-accent">
          {personal.email}
        </a>
        <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="hover:text-accent">
          {personal.phone}
        </a>
      </motion.div>
    </section>
  );
}
