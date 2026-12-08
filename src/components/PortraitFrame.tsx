/**
 * Editorial portrait. To use a real photo later, replace
 * `public/images/portrait.png` — the frame styling stays the same.
 */
export function PortraitFrame() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface-2">
        <img
          src="/images/portrait.svg"
          alt="Illustrated portrait of Chennakesava Naidu Bandaru"
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
      </div>
      <div
        className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-2xl border border-line"
        aria-hidden="true"
      />
    </div>
  );
}
