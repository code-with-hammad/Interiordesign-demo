import { WhatsappLogo, Phone } from "@phosphor-icons/react";
import { BUSINESS } from "../data.js";
import Reveal from "./Reveal.jsx";
import EmberLine from "./EmberLine.jsx";
import Magnetic from "./Magnetic.jsx";

const CTA_IMG =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80";

export default function FinalCta() {
  return (
    <section id="cta" className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={CTA_IMG} alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      </div>

      <div className="container-x section-y relative z-10 flex flex-col items-center text-center">
        <Reveal>
          <p className="eyebrow mb-6">Your move</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="h-display max-w-[15ch] text-[clamp(2.4rem,6vw,5rem)]">
            Your home, finished the way you{" "}
            <span className="serif-accent">imagined it.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <EmberLine className="mt-10 w-28" />
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-[46ch] text-lg text-sand">
            Send us a message today. You will have a fixed quote, a timeline and
            a crew who show up, before the week is out.
          </p>
        </Reveal>

        <Reveal delay={0.26}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Magnetic>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary px-8 py-4 text-base"
              >
                <WhatsappLogo size={18} weight="fill" />
                Book a Free Consultation
              </a>
            </Magnetic>
            <a
              href={BUSINESS.phoneHref}
              className="btn btn-ghost px-8 py-4 text-base"
            >
              <Phone size={18} />
              {BUSINESS.phone}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-mute">
            Free site visit across Karachi &middot; Sunday closed
          </p>
        </Reveal>
      </div>
    </section>
  );
}
