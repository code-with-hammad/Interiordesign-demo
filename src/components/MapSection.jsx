import { MapPin, Clock, Phone, NavigationArrow, WhatsappLogo } from "@phosphor-icons/react";
import { BUSINESS } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const MAP_EMBED =
  "https://www.google.com/maps?q=Gulzar-e-Hijri%2C%20Scheme%2033%2C%20Karachi%2C%20Pakistan&z=13&output=embed";

export default function MapSection() {
  return (
    <section id="visit" className="section-y">
      <div className="container-x">
        <SectionHeading index="07" eyebrow="Find us">
          Based in <span className="serif-accent">Gulzar-e-Hijri.</span>
        </SectionHeading>

        <Reveal delay={0.1}>
          <div className="relative mt-14 overflow-hidden rounded-tile border border-line">
            {/* the map, framed */}
            <iframe
              title="Map showing Gulzar-e-Hijri, Scheme 33, Karachi"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[420px] w-full grayscale-[0.35] contrast-[1.05]"
            />
            {/* quiet frame treatment so it never reads as a raw iframe */}
            <div className="pointer-events-none absolute inset-0 border-[10px] border-ink/20" aria-hidden="true" />

            {/* address card, docked over the map corner */}
            <div className="absolute bottom-5 left-5 right-5 max-w-sm rounded-tile border border-line bg-ink/92 p-6 backdrop-blur-md sm:bottom-6 sm:left-6">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-ember-hi" />
                <div>
                  <p className="font-display font-bold leading-snug">{BUSINESS.addressShort}</p>
                  <p className="mt-1 text-sm text-mute">Gulzar-e-Hijri, Karachi 75330</p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-line pt-5 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="shrink-0 text-mute" />
                  <div>
                    <dt className="sr-only">Opening hours</dt>
                    <dd className="text-bone">{BUSINESS.hours}</dd>
                    <dd className="text-mute">{BUSINESS.hoursNote}</dd>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone size={16} className="shrink-0 text-mute" />
                  <div>
                    <dt className="sr-only">Phone</dt>
                    <dd>
                      <a href={BUSINESS.phoneHref} className="text-bone hover:text-ember-hi">
                        {BUSINESS.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex-1 px-5 py-3 text-sm"
                >
                  <NavigationArrow size={16} weight="fill" />
                  Get Directions
                </a>
                <a
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost flex-1 px-5 py-3 text-sm"
                >
                  <WhatsappLogo size={16} weight="fill" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
