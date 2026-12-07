import { useState } from 'react';
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type Filter = 'All' | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="work" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <SectionHeading
            index="02 — Selected work"
            title="Projects"
            description="A few things I've built — from a full lab telemetry platform to network tooling and data experiments."
          />
        </Reveal>

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2">
            {projectCategories.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'bg-ink text-bg'
                      : 'border border-line text-muted hover:border-accent/50 hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.05}
              className={project.featured ? 'md:col-span-2' : undefined}
            >
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
