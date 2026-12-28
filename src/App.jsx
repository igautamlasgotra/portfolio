import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Craft from './components/Craft';
import Learning from './components/Learning';
import Contact from './components/Contact';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';
import { mountKageEngine } from './scene/engine';

const LAYOUTS = ['hero', 'story', 'gallery', 'curriculum', 'closing', 'footer'];

export default function App() {
  const [subject, setSubject] = useState(null);
  const closeContact = useCallback(() => setSubject(null), []);

  useEffect(() => {
    LAYOUTS.forEach((l) => document.body.setAttribute(`data-layout-${l}`, 'b'));
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const engine = mountKageEngine({
      wordmark: 'GAUTAM',
      sectionNames: ['Home', 'About Me', 'Selected Works', 'Craft & Career', 'Contact', 'Footer'],
    });
    return () => engine.destroy();
  }, []);

  return (
    <>
      <canvas id="gl" aria-hidden="true"></canvas>
      <div id="vignette"></div>
      <div id="grain"></div>
      <div className="cur-dot" id="cursor"></div>

      <div id="pre">
        <div className="pre-in">
          <div className="pre-mark">
            <svg viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="25" r="9.5" fill="#e0231c" fillOpacity=".88" />
              <path d="M6 12h32M9.5 17h25M22 8v28" stroke="#dfe7e0" strokeWidth="1.2" />
            </svg>
          </div>
          <div className="pre-jp jp">影の道 · GAUTAM</div>
          <div className="pre-bar"><i id="pre-fill"></i></div>
          <div className="pre-meta">
            <span>Lighting the lanterns</span>
            <b><span id="pre-pct">0</span>%</b>
          </div>
        </div>
      </div>

      <Navbar onOpenContact={setSubject} />
      <main className="page" id="top">
        <Hero />
        <About />
        <Projects />
        <Craft />
        <Learning />
        <Contact onOpenContact={setSubject} />
        <Footer />
      </main>
      <div id="fg-sky" aria-hidden="true"></div>
      <div className="rail" id="rail"></div>

      {subject !== null && <ContactModal defaultSubject={subject} onClose={closeContact} />}
    </>
  );
}
