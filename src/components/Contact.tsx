"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { personal } from "@/data/resume";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <SectionHeading eyebrow="Get in touch" title="Contact" />
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8 text-center md:p-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-accent-2/10 blur-3xl" />

          <h3 className="relative font-display text-2xl font-semibold text-foreground md:text-4xl">
            Let&apos;s build, or research, something together.
          </h3>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-muted md:text-base">
            I&apos;m open to engineering roles, research collaborations and PhD supervision conversations. Feel free
            to reach out — I usually reply within a day.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-[#04121a] transition-shadow hover:shadow-[0_0_24px_2px_rgba(34,211,238,0.4)]"
            >
              Email Me
            </motion.a>
            <motion.a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              LinkedIn
            </motion.a>
            <motion.a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              GitHub
            </motion.a>
            <motion.a
              href={personal.orcid}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              ORCID
            </motion.a>
            <motion.a
              href={`tel:${personal.phone.replace(/\s/g, "")}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              {personal.phone}
            </motion.a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
