import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-serif text-lg">{profile.name}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Built with React, Vite & Tailwind · {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
            >
              {social.label}
            </a>
          ))}
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent/50 hover:text-ink"
          >
            Top
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
