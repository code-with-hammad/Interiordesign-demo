import { MapPin, Clock, Phone, WhatsappLogo, ArrowUp } from "@phosphor-icons/react";
import { BUSINESS, NAV_LINKS } from "../data.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-x pb-10 pt-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-3" aria-label="Islam Din Interior, back to top">
              <span className="grid size-11 place-items-center rounded-tile border border-line font-mono text-xs font-medium tracking-widest text-ember-hi">
                ID
              </span>
              <span>
                <span className="block font-display text-base font-bold leading-tight">ISLAM DIN</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.32em] text-mute">
                  Interior
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-[40ch] text-sm text-mute">
              Interior fit-out, custom joinery and renovation across Karachi.
              One crew, one fixed quote, one accountable owner.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5 text-sm">
              <li className="flex items-start gap-2.5 text-mute">
                <MapPin size={16} className="mt-0.5 shrink-0 text-ember-hi" />
                {BUSINESS.address}
              </li>
              <li className="flex items-start gap-2.5 text-mute">
                <Clock size={16} className="mt-0.5 shrink-0 text-ember-hi" />
                {BUSINESS.hours} &middot; {BUSINESS.hoursNote}
              </li>
              <li className="flex items-start gap-2.5 text-mute">
                <Phone size={16} className="mt-0.5 shrink-0 text-ember-hi" />
                <a href={BUSINESS.phoneHref} className="text-mute transition-colors hover:text-bone">
                  {BUSINESS.phone}
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-mute">Explore</p>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-sand transition-colors hover:text-bone">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="text-sm text-sand transition-colors hover:text-bone">
                  FAQ
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-mute">Talk to us</p>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-sand transition-colors hover:text-bone"
                >
                  <WhatsappLogo size={16} className="text-ember-hi" />
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sand transition-colors hover:text-bone"
                >
                  View on Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="font-mono text-xs text-mute">
            &copy; {year} {BUSINESS.name}. Karachi, Pakistan.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-sand transition-colors hover:text-bone"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
