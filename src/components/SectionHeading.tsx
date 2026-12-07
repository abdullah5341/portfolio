export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-end gap-4">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-foreground md:text-4xl">
          {title}
        </h2>
      </div>
      <div className="mb-2 h-px flex-1 bg-border" />
    </div>
  );
}
