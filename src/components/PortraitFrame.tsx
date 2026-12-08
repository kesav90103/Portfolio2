/**
 * Placeholder for the portrait / 3D visual. Swap with an <img> or a
 * canvas/three scene later — the frame styling stays the same.
 */
export function PortraitFrame() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface-2">
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgb(var(--line)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--line)) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-serif text-7xl text-ink/80">CB</span>
          <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            Portrait / 3D visual
          </span>
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span>Placeholder</span>
          <span>Replace later</span>
        </div>
      </div>
      <div className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-2xl border border-line" aria-hidden="true" />
    </div>
  );
}
