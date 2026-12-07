type SectionHeadingProps = {
  index: string;
  title: string;
  description?: string;
};

export function SectionHeading({ index, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl sm:mb-14">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{index}</p>
      <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-muted">{description}</p> : null}
    </div>
  );
}
