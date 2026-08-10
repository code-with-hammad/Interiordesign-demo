import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PORTFOLIO, BUSINESS } from "../data.js";
import Reveal from "./Reveal.jsx";
import EmberLine from "./EmberLine.jsx";
import SectionHeading from "./SectionHeading.jsx";

function PortfolioCard({ p, index }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [36, -36]);

  const fine =
    typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

  const tilt = (e) => {
    if (reduce || !fine || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${px * 5}deg) rotateX(${
      py * -5
    }deg)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Reveal delay={(index % 3) * 0.07} className="break-inside-avoid">
      <figure
        ref={ref}
        onMouseMove={tilt}
        onMouseLeave={reset}
        className="group relative overflow-hidden rounded-tile will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.img
          src={`${p.src}?w=900&q=80`}
          alt={p.alt}
          loading="lazy"
          style={reduce ? undefined : { y }}
          className={`w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] ${
            p.ratio === "4/5" ? "aspect-[4/5]" : "aspect-[4/3]"
          }`}
        />
        <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-ink/20 to-transparent p-6 opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
          <div className="w-full">
            <span className="mb-3 block h-px w-10 bg-ember-hi transition-all duration-500 md:w-0 md:group-hover:w-10" />
            <span className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-bone">
                {p.caption}
              </span>
              <ArrowUpRight size={18} className="shrink-0 text-ember-hi" />
            </span>
          </div>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function Portfolio() {
  return (
    <section id="work" className="section-y bg-ink-900">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading index="04" eyebrow="Selected work">
            Rooms we have <span className="serif-accent">brought to life.</span>
          </SectionHeading>
          <Reveal delay={0.1}>
            <EmberLine className="w-24" />
          </Reveal>
        </div>

        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {PORTFOLIO.map((p, i) => (
            <PortfolioCard key={p.src} p={p} index={i} />
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-12 text-center font-mono text-xs uppercase tracking-[0.2em] text-mute">
            Want the full set of recent projects?{" "}
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ember-hi underline-offset-4 hover:underline"
            >
              Send us a WhatsApp
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
