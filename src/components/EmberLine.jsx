import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../lib/motion.js";

// Signature ember line: a hairline that draws in with scroll
// and ends in a glowing ember. Used as the brand's section divider.
export default function EmberLine({ className = "" }) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative h-px w-full overflow-visible ${className}`} aria-hidden="true">
      <motion.div
        className="absolute inset-0 origin-left bg-gradient-to-r from-ember-hi via-ember to-ember-deep"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      {!reduce && (
        <motion.span
          className="absolute -right-0.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-ember-hi shadow-[0_0_14px_3px_rgba(217,165,20,0.7)]"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.95, duration: 0.4, ease: EASE }}
        />
      )}
    </div>
  );
}
