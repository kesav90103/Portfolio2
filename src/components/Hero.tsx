import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { Reveal } from './Reveal';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-content px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {profile.status}
            </p>

            <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl">
              {profile.firstName}
              <br />
              <span className="italic text-accent">{profile.lastName}</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-muted">{profile.tagline}</p>

            <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {profile.role}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                View projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/50"
              >
                <Download className="h-4 w-4" />
                Download resume
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:justify-self-end">
            <PortraitFrame />
          </Reveal>
        </div>

        <Reveal delay={0.25}>
          <a
            href="#about"
            className="mt-16 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            Scroll to explore
          </a>
        </Reveal>
      </div>
    </section>
  );
}
