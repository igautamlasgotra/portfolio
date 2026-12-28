import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { createAmbience } from '../ambience';
import { Mark } from './bits';

const LINKS = [
  ['#gate', 'About', '案内'], ['#pathways', 'Projects', '作品'], ['#lessons', 'Craft', '手業'],
  ['#experience', 'Experience', '経歴'], ['#eternity', 'Contact', '連絡'],
];

export default function Navbar({ onOpenContact }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [touched, setTouched] = useState(false);
  const sound = useRef(null);

  useEffect(() => () => { sound.current?.destroy(); sound.current = null; }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('nav-open', menuOpen);
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 820) setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.documentElement.classList.remove('nav-open');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const toggleSound = async () => {
    setTouched(true);
    sound.current ??= createAmbience();
    if (playing) sound.current.pause();
    else await sound.current.play();
    setPlaying(!playing);
  };
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav${menuOpen ? ' menu-open' : ''}`} id="nav">
      <a className="brand" href="#top" data-cursor onClick={closeMenu}>
        <Mark />
        <span className="brand-tx"><b>GAUTAM LASGOTRA</b><i>FULL STACK · FLUTTER FIRST</i></span>
      </a>

      <nav className="nav-links" id="navlinks" aria-label="Main navigation">
        {LINKS.map(([href, label, jp]) => (
          <a key={href} className="nav-link" href={href} data-cursor onClick={closeMenu}>
            <span>{label}</span><span className="alt" aria-hidden="true">{jp}</span>
          </a>
        ))}
      </nav>

      <div className="kage-nav-actions">
        <div className="kage-music-wrap">
          <div className="kage-song-tooltip">Night ambience</div>
          <button type="button" onClick={toggleSound} className={`kage-music-btn${touched ? '' : ' needs-attention'}`}
            aria-label={playing ? 'Pause ambient sound' : 'Play ambient sound'} data-cursor>
            {playing ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
          </button>
        </div>
        <button type="button" className="kage-nav-cta" onClick={() => onOpenContact('Let’s build it.')} data-cursor>
          Get in Touch
        </button>
      </div>

      <button type="button" className={`nav-burger${menuOpen ? ' active' : ''}`} aria-label="Menu" aria-controls="navlinks"
        aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)} data-cursor>
        <i></i><i></i>
      </button>
    </header>
  );
}
