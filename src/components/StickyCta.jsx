import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsappLogo, Phone } from "@phosphor-icons/react";
import { BUSINESS } from "../data.js";
import { EASE } from "../lib/motion.js";

// Appears after the hero scrolls away, hides once the footer is on screen.
export default function StickyCta() {
  const [show, setShow] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.isIntersecting),
      { threshold: 0.1 },
    );
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const visible = show && !nearFooter;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6 sm:pb-6"
        >
          {/* mobile */}
          <div className="mx-auto flex max-w-xl gap-2.5 rounded-tile border border-line bg-ink-900/95 p-2.5 shadow-2xl backdrop-blur-md sm:hidden">
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary flex-1 px-3 py-3.5 text-[13px] sm:px-4 sm:text-sm"
            >
              <WhatsappLogo size={18} weight="fill" />
              Book a Free Consultation
            </a>
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call ${BUSINESS.name}`}
              className="btn btn-ghost size-12 shrink-0"
            >
              <Phone size={18} />
            </a>
          </div>

          {/* desktop */}
          <div className="mx-auto hidden max-w-md items-center justify-center gap-3 rounded-full border border-line bg-ink-900/90 px-5 py-3 shadow-2xl backdrop-blur-md sm:flex">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sand">
              Need a fixed quote?
            </p>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-5 py-2.5 text-sm"
            >
              <WhatsappLogo size={16} weight="fill" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
