import { Star, ArrowUpRight } from "@phosphor-icons/react";
import { REVIEWS, BUSINESS } from "../data.js";
import Reveal from "./Reveal.jsx";
import EmberLine from "./EmberLine.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Reviews() {
  return (
    <section id="reviews" className="section-y bg-ink-900">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading index="06" eyebrow="Word of mouth">
            What clients say <span className="serif-accent">after handover.</span>
          </SectionHeading>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-4 rounded-tile border border-line px-5 py-4">
              <div className="flex gap-0.5" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} weight="fill" className="text-ember-hi" />
                ))}
              </div>
              <div>
                <p className="font-display text-xl font-bold leading-none">
                  {BUSINESS.rating}
                  <span className="ml-1 font-mono text-xs text-mute">on Google</span>
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                  {BUSINESS.reviewCount} reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col border-t border-line pt-9">
                <blockquote className="flex-1 font-serif text-3xl font-normal italic leading-snug text-bone md:text-[2.2rem]">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-mute">
                  {r.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <EmberLine className="mt-16 max-w-[160px]" />
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-mute">
            See every review on{" "}
            <a
              href={BUSINESS.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ember-hi underline-offset-4 hover:underline"
            >
              Google Maps
              <ArrowUpRight size={13} />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
