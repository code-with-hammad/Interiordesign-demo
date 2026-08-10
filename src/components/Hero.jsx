import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, WhatsappLogo, Star } from "@phosphor-icons/react";
import { BUSINESS } from "../data.js";
import Magnetic from "./Magnetic.jsx";
import { EASE } from "../lib/motion.js";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80";

function Line({ children, delay, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={reduce ? { opacity: 0 } : { y: "112%" }}
        animate={reduce ? { opacity: 1 } : { y: 0 }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const bgRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: bgRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section id="top" className="relative flex min-h-[100dvh] flex-col overflow-hidden">
      {/* backdrop with scroll parallax */}
      <div ref={bgRef} className="absolute inset-0" aria-hidden="true">
        <motion.div
          className="absolute inset-0"
          style={reduce ? undefined : { y: bgY, scale: bgScale }}
        >
          <motion.div
            className="absolute inset-0"
            initial={reduce ? { scale: 1 } : { scale: 1.16 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
          >
            <img
              src={HERO_IMG}
              alt=""
              className="h-full w-full object-cover"
              fetchpriority="high"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      </div>

      {/* content */}
      <div className="container-x relative z-10 flex flex-1 flex-col justify-end pb-24 pt-40">
        <p className="eyebrow mb-6">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            Islam Din Interior &middot; Karachi
          </motion.span>
        </p>

        <h1 className="h-display text-[clamp(3rem,9.5vw,8rem)]">
          <Line delay={0.18}>Rooms that feel</Line>
          <Line delay={0.3}>
            <span className="serif-accent text-[0.98em] leading-none">settled,</span>
          </Line>
          <Line delay={0.42}>not just built.</Line>
        </h1>

        <div className="mt-8 flex max-w-[64ch] flex-col gap-6">
          <motion.p
            className="max-w-[46ch] text-lg text-sand md:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
          >
            Full interior fit-out, custom joinery and renovation in Karachi. One
            fixed quote, one on-site crew, and a handover date we keep.
          </motion.p>

          <motion.div
            className="flex flex-col items-start gap-5 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.72 }}
          >
            <Magnetic>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary px-7 py-4 text-base"
              >
                <WhatsappLogo size={18} weight="fill" />
                Book a Free Consultation
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#work" className="btn btn-ghost px-7 py-4 text-base">
                See Our Work
                <ArrowRight size={18} />
              </a>
            </Magnetic>
          </motion.div>

          <motion.p
            className="font-mono text-xs uppercase tracking-[0.18em] text-mute"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            Free site visit across Karachi &middot; Fixed quote before we start
            &middot; Our own crew on site
          </motion.p>
        </div>
      </div>

      {/* glass rating chip */}
      <motion.div
        className="absolute bottom-24 right-6 z-10 hidden items-center gap-3 rounded-full border border-line bg-ink-900/55 px-5 py-3 backdrop-blur-md lg:flex"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1 }}
      >
        <span className="flex gap-0.5" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} weight="fill" className="text-ember-hi" />
          ))}
        </span>
        <span className="font-mono text-xs tracking-[0.14em] text-sand">
          {BUSINESS.rating} on Google &middot; {BUSINESS.reviewCount} reviews
        </span>
      </motion.div>

      {/* scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8" aria-hidden="true">
        <div className="flex flex-col items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">
            Scroll
          </span>
          <span className="relative block h-14 w-px bg-line">
            <motion.span
              className="absolute left-1/2 top-0 size-1 -translate-x-1/2 rounded-full bg-ember-hi"
              animate={
                reduce ? { opacity: 0.6 } : { y: [0, 52], opacity: [0, 1, 0] }
              }
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
