import { motion, useScroll, useSpring } from "framer-motion";

// 2px ember hairline tracing reading progress, pinned to the top edge.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-ember-deep via-ember to-ember-hi"
      style={{ scaleX }}
    />
  );
}
