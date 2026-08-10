import { ArrowRight } from "@phosphor-icons/react";
import Reveal from "./Reveal.jsx";
import EmberLine from "./EmberLine.jsx";
import SectionHeading from "./SectionHeading.jsx";

const PAINS = [
  {
    index: "01",
    title: "The price moves mid-job",
    text: "You are quoted one number and billed another. Materials, labour and 'small extras' appear line by line.",
  },
  {
    index: "02",
    title: "The site stands still",
    text: "Different contractors drift in and out, and weeks pass with nothing finished in front of you.",
  },
  {
    index: "03",
    title: "A designer on paper, a stranger on site",
    text: "The person who sold you the vision is never the person building it. Nobody owns the result.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading index="01" eyebrow="The problem">
            The gap between the quote and the{" "}
            <span className="serif-accent">finished room.</span>
          </SectionHeading>
          <EmberLine className="mt-9 max-w-[160px]" />
        </div>

        <div className="flex flex-col">
          {PAINS.map((p, i) => (
            <Reveal key={p.index} delay={i * 0.08}>
              <article className="group grid gap-4 border-b border-line py-9 first:pt-0 sm:grid-cols-[72px_1fr] sm:gap-8">
                <span className="font-mono text-sm text-ember-hi/80 transition-colors group-hover:text-ember-hi">
                  {p.index}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold md:text-2xl">{p.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-sand">{p.text}</p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[34ch] font-display text-lg font-semibold leading-snug">
                That is why we do it differently. One crew, one fixed number, one
                accountable owner.
              </p>
              <a
                href="#services"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ember-hi"
              >
                How we work
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
