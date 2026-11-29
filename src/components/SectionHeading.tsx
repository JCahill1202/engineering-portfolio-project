import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-baseline gap-4 border-b border-border pb-4">
        <span className="font-mono-label text-sm text-muted">{index}</span>
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      </div>
      {description && <p className="mt-4 max-w-2xl text-muted leading-relaxed">{description}</p>}
    </Reveal>
  );
}
