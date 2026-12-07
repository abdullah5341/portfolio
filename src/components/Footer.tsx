import { personal } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${personal.email}`}
            className="hover:text-accent"
          >
            Email
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            GitHub
          </a>
          <a href={personal.orcid} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            ORCID
          </a>
          <a href="#top" className="hover:text-accent">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
