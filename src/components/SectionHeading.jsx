import Reveal from "./Reveal.jsx";

// Editorial section header: index number, hairline rule, mono label,
// and a bold display heading that carries a serif-italic accent word.
export default function SectionHeading({
  index,
  eyebrow,
  children,
  className = "",
  delay = 0,
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.2em] text-ember-hi">
          {index}
        </span>
        <span className="h-px w-8 bg-ember/50" aria-hidden="true" />
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-sand">
          {eyebrow}
        </p>
      </div>
      <h2 className="h-display mt-6 text-[clamp(2.2rem,4.6vw,3.8rem)]">
        {children}
      </h2>
    </Reveal>
  );
}
