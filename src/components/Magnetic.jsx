import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Magnetic hover pull for fine pointers. Disabled for touch and
// reduced-motion users so it never fights the user.
export default function Magnetic({ children, strength = 0.25, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const fine =
    typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

  const handleMove = (e) => {
    if (reduce || !fine || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    ref.current.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
