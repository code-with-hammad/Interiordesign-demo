import { Quotes } from "@phosphor-icons/react";
import { FOUNDER, BUSINESS } from "../data.js";
import Reveal from "./Reveal.jsx";
import EmberLine from "./EmberLine.jsx";
import SectionHeading from "./SectionHeading.jsx";

// Editorial magazine layout: tall portrait + pull quote + narrow bio,
// with a quiet index number ghosted behind the text column.
export default function Founder() {
  return (
    <section id="founder" className="section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <Reveal className="relative">
          <div className="relative overflow-hidden">
            <div className="relative overflow-hidden rounded-tile">
              <img
                src={FOUNDER.portrait}
                alt={FOUNDER.portraitAlt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-6 font-mono text-[10px] uppercase tracking-[0.24em] text-bone/80">
                {FOUNDER.caption}
              </p>
            </div>
            <span
              className="absolute -bottom-8 -right-2 select-none font-display text-[9rem] font-extrabold leading-none text-line-soft/30"
              aria-hidden="true"
            >
              01
            </span>
          </div>
        </Reveal>

        <div>
          <SectionHeading index="03" eyebrow="The founder">
            One pair of hands behind every{" "}
            <span className="serif-accent">finished room.</span>
          </SectionHeading>

          <Reveal delay={0.1}>
            <figure className="relative mt-10">
              <Quotes
                size={44}
                weight="fill"
                className="absolute -left-2 -top-5 text-ember/25"
                aria-hidden="true"
              />
              <blockquote className="font-serif text-3xl font-normal italic leading-snug text-bone md:text-[2.4rem]">
                &ldquo;{FOUNDER.quote}&rdquo;
              </blockquote>
            </figure>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-8 max-w-[54ch] text-sand">{FOUNDER.bio}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
                {BUSINESS.name}
              </p>
              <p className="mt-1 font-display text-lg font-bold">{FOUNDER.signature}</p>
              <EmberLine className="mt-6 w-24" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
