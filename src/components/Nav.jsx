import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsappLogo } from "@phosphor-icons/react";
import { BUSINESS, NAV_LINKS } from "../data.js";
import Magnetic from "./Magnetic.jsx";
import { EASE } from "../lib/motion.js";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-line bg-ink-900/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Islam Din Interior, back to top" onClick={close}>
          <span className="grid size-10 place-items-center rounded-tile border border-line font-mono text-xs font-medium tracking-widest text-ember-hi">
            ID
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-sm font-bold leading-tight tracking-wide">
              ISLAM DIN
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.32em] text-mute">
              Interior
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-[0.18em] text-sand transition-colors hover:text-bone"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Magnetic>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-5 py-3 text-sm"
            >
              <WhatsappLogo size={16} weight="fill" />
              Book a Free Consultation
            </a>
          </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-tile border border-line lg:hidden"
        >
          <span className="flex w-5 flex-col gap-[5px]">
            <span
              className={`h-px w-full bg-bone transition-transform duration-300 ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-bone transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-bone transition-transform duration-300 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="lg:hidden"
          >
            <nav
              className="container-x flex max-h-[calc(100dvh-76px)] flex-col overflow-y-auto border-t border-line pb-10 pt-4"
              aria-label="Mobile"
            >
              {NAV_LINKS.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="flex items-center justify-between border-b border-line-soft py-4 font-display text-2xl font-bold"
                >
                  {l.label}
                  <span className="font-mono text-xs text-mute">0{i + 1}</span>
                </a>
              ))}
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="btn btn-primary mt-6 w-full px-5 py-4 text-sm"
              >
                <WhatsappLogo size={16} weight="fill" />
                Book a Free Consultation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
