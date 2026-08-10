import { useState } from "react";
import {
  HouseLine,
  Hammer,
  CookingPot,
  PencilSimpleLine,
  Check,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { SERVICES, BUSINESS } from "../data.js";
import Reveal from "./Reveal.jsx";
import EmberLine from "./EmberLine.jsx";
import SectionHeading from "./SectionHeading.jsx";

const ICONS = {
  fitout: HouseLine,
  joinery: Hammer,
  kitchen: CookingPot,
  renovation: PencilSimpleLine,
};

// Each service card is deliberately different ("siblings, not twins"):
// index placement, background furniture and icon treatment vary per card.
export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="section-y">
      <div className="container-x">
        <div className="section-panel px-5 py-14 sm:px-8 md:px-12 md:py-20">
          <div className="panel-glow" aria-hidden="true" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading index="02" eyebrow="What we build">
              Four trades, one crew,{" "}
              <span className="serif-accent">zero hand-offs.</span>
            </SectionHeading>
            <Reveal delay={0.1}>
              <EmberLine className="w-24" />
            </Reveal>
          </div>

          <div className="relative mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.key];
            return (
              <Reveal key={s.index} delay={(i % 2) * 0.08}>
                <article
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-tile border p-8 transition-colors duration-500 md:p-10 ${
                    active === i ? "border-ember/50" : "border-line"
                  } ${i % 2 === 1 ? "md:translate-y-8" : ""}`}
                >
                  {/* per-card furniture */}
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    {i === 0 && (
                      <span className="absolute right-0 top-0 size-28 bg-ember/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-0" />
                    )}
                    {i === 1 && (
                      <span className="absolute -right-4 -top-6 select-none font-display text-[9rem] font-extrabold leading-none text-line-soft/40 transition-colors duration-500 group-hover:text-ember/20">
                        {s.index}
                      </span>
                    )}
                    {i === 2 && (
                      <span className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: "linear-gradient(var(--color-line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--color-line-soft) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
                    )}
                    {i === 3 && (
                      <span className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-ember-hi to-transparent" />
                    )}
                  </div>

                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <span className="grid size-12 place-items-center rounded-tile border border-line text-ember-hi transition-transform duration-500 group-hover:scale-110 group-hover:border-ember/40">
                        <Icon size={22} weight="regular" />
                      </span>
                      <span className="font-mono text-xs tracking-[0.2em] text-mute">
                        {s.index}
                      </span>
                    </div>

                    <h3 className="mt-8 font-display text-2xl font-bold md:text-3xl">
                      {s.name}
                    </h3>
                    <p className="mt-4 max-w-[48ch] text-sand">{s.blurb}</p>

                    <ul className="mt-7 flex flex-col gap-2.5">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-bone/80">
                          <Check size={14} weight="bold" className="text-ember-hi" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={BUSINESS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-9 inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.18em] text-sand transition-colors group-hover:text-bone"
                    aria-label={`Ask about ${s.name} on WhatsApp`}
                  >
                    Ask about this
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
