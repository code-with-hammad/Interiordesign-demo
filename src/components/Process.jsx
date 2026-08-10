import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { PROCESS } from "../data.js";
import Reveal from "./Reveal.jsx";
import EmberLine from "./EmberLine.jsx";
import SectionHeading from "./SectionHeading.jsx";

// A thread runs down the left edge and draws itself in as the user
// scrolls through the four steps. Each step docks onto the thread.
export default function Process() {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.85", "end 0.7"],
  });
  const thread = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="process" className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading index="05" eyebrow="How we work">
            Four steps, <span className="serif-accent">no black boxes.</span>
          </SectionHeading>
          <EmberLine className="mt-9 max-w-[160px]" />
          <p className="mt-8 max-w-[44ch] text-sand">
            From the first walk-through to the walk-in handover, you always
            know what is happening and what it costs.
          </p>
        </div>

        <div ref={listRef} className="relative">
          {/* the thread */}
          <div
            className="pointer-events-none absolute bottom-4 left-[39px] top-2 hidden w-px sm:block"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-line" />
            <motion.div
              className="absolute inset-0 origin-top bg-gradient-to-b from-ember-hi via-ember to-ember-deep"
              style={reduce ? { scaleY: 1 } : { scaleY: thread }}
            />
          </div>

          <ol className="flex flex-col">
            {PROCESS.map((step, i) => (
              <li key={step.index} className="relative">
                <Reveal delay={i * 0.06}>
                  <div className="relative grid gap-5 pb-14 last:pb-0 sm:grid-cols-[80px_1fr] sm:gap-10">
                    <div className="relative z-10 flex sm:block">
                      <span className="grid size-20 place-items-center rounded-full border border-line bg-ink font-mono text-xl text-ember-hi shadow-[0_0_0_6px_var(--color-ink)]">
                        {step.index}
                      </span>
                    </div>
                    <div className="pt-1">
                      <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                      <p className="mt-3 max-w-[52ch] text-sand">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
