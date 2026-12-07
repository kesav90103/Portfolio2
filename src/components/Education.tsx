import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type EducationItem = {
  period: string;
  title: string;
  org: string;
  score: string;
  detail: string;
  current?: boolean;
};

const education: EducationItem[] = [
  {
    period: '2024 – 2027',
    title: 'Diploma in Computer Engineering',
    org: 'Andhra Polytechnic, Kakinada',
    score: '89%',
    detail:
      'Coursework across computer architecture, programming paradigms, networking, database systems, and software engineering principles.',
    current: true,
  },
  {
    period: 'Completed 2024',
    title: 'Secondary School Certificate (SSC)',
    org: 'Siva Sivani Public School',
    score: '85%',
    detail:
      'Built a strong academic foundation with an early interest in computers, mathematics, and science.',
  },
];

export function Education() {
  return (
    <section id="education" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <SectionHeading
            index="04 — Education"
            title="Education"
            description="Where I'm learning and what I've studied so far."
          />
        </Reveal>

        <ol className="relative ml-1 border-l border-line">
          {education.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <li className="relative pb-10 pl-8 last:pb-0">
                <span
                  className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg ${
                    item.current ? 'bg-accent' : 'bg-muted'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                    {item.score}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl leading-tight">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.org}</p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/80">{item.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
