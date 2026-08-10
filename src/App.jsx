import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Problem from "./components/Problem.jsx";
import Services from "./components/Services.jsx";
import Founder from "./components/Founder.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Process from "./components/Process.jsx";
import Reviews from "./components/Reviews.jsx";
import MapSection from "./components/MapSection.jsx";
import Faq from "./components/Faq.jsx";
import FinalCta from "./components/FinalCta.jsx";
import Footer from "./components/Footer.jsx";
import StickyCta from "./components/StickyCta.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import { initSmoothScroll, destroySmoothScroll } from "./lib/smooth.js";

export default function App() {
  useEffect(() => {
    initSmoothScroll();
    return destroySmoothScroll;
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] rounded-tile bg-ember px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <div className="grain" aria-hidden="true" />
      <ScrollProgress />

      <Nav />

      <main id="main">
        <Hero />
        <Problem />
        <Services />
        <Founder />
        <Portfolio />
        <Process />
        <Reviews />
        <MapSection />
        <Faq />
        <FinalCta />
      </main>

      <div id="site-footer">
        <Footer />
      </div>

      <StickyCta />
    </>
  );
}
