import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../data/projects';

type ProjectCardProps = {
  project: Project;
  onOpen: () => void;
};

function StatusBadge({ status }: { status: Project['status'] }) {
  if (status === 'In Progress') {
    return (
      <span className="rounded-full border border-accent/40 bg-accent-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
        In progress
      </span>
    );
  }
  return (
    <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
      Completed
    </span>
  );
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const isFeatured = Boolean(project.featured);

  return (
    <article
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {project.category} · {project.year}
        </span>
        <StatusBadge status={project.status} />
      </div>

      <h3 className="mt-5 font-serif text-2xl leading-tight transition-colors group-hover:text-accent sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/80">{project.summary}</p>

      {isFeatured ? (
        <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2 text-sm leading-relaxed text-ink/80">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-4 space-y-1.5">
          {project.highlights.slice(0, 2).map((highlight) => (
            <li key={highlight} className="flex gap-2 text-sm leading-relaxed text-ink/80">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tag) => (
          <span
            key={tag}
            className="rounded border border-line px-2 py-0.5 font-mono text-[10px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-4 pt-6">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-bg transition-opacity hover:opacity-90"
        >
          Case study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            <Github className="h-3.5 w-3.5" />
            Code
          </a>
        ) : null}
      </div>
    </article>
  );
}
