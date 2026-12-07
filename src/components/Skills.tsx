import { focusAreas, skillGroups } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <SectionHeading
            index="03 — Toolkit"
            title="Skills & tools"
            description="The languages, frameworks, and tools I use to build and ship projects."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.04}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-bg px-2.5 py-1 text-sm text-ink/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Interests
            </span>
            {focusAreas.map((area) => (
              <span key={area} className="text-sm text-muted">
                {area}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
