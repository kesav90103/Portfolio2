import { profile } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const facts = [
  { label: 'Based in', value: 'Kakinada, Andhra Pradesh, India' },
  { label: 'Education', value: 'Diploma in Computer Engineering' },
  { label: 'Studying', value: '2024 – 2027 · In progress' },
  { label: 'Focus', value: 'Backend systems, networking, AI & data' },
];

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <SectionHeading index="01 — About" title="A little about me" />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink/90">{profile.summary}</p>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Right now I'm focused on growing as a backend and systems developer — shipping projects
              that solve real problems, working with databases and APIs, and going deeper into
              networking and cybersecurity along the way.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Backend Systems', 'Web Technologies', 'Cybersecurity', 'Android', 'AI & Data'].map(
                (area) => (
                  <span
                    key={area}
                    className="rounded-full border border-line px-3 py-1.5 text-xs text-muted"
                  >
                    {area}
                  </span>
                ),
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="divide-y divide-line rounded-2xl border border-line bg-surface">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1 px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
