import { press } from './bits';

const CHIPS = [
  ['#gate', 'Flutter First', 'Apps taken from data model to Google Play release.'],
  ['#pathways', 'Full Stack', 'Node.js and Firebase backends behind the apps I ship.'],
  ['#lessons', 'Web Developer', 'Next.js, React and TypeScript, built and deployed.'],
  ['#experience', '3 Internships', 'LEAD, Yenew Technologies and IIT Jammu.'],
];

const go = (id) => {
  const el = document.querySelector(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40, behavior: 'smooth' });
};

export default function Hero() {
  return (
    <section className="hero" id="hero" data-cam="0">
      <div className="hero-top">
        <div className="eyebrow" data-rv="fade"><span className="dot"></span> Open to Full Stack Roles</div>
        <h1 className="display h-hero">
          <span className="mask-line"><span>Built to ship.</span></span>
          <span className="mask-line"><span>Made to be</span></span>
          <span className="mask-line"><span>used.</span></span>
        </h1>
        <p className="hero-sub body" data-rv="up">
          Hi, I’m Gautam Lasgotra, a full stack developer who builds and ships end to end. Flutter first, with Node.js &amp; Firebase behind, and Next.js &amp; React on the web.
        </p>
      </div>

      <div className="hero-spacer"></div>

      <div className="hero-foot">
        <div className="hero-cue" data-rv="fade"><span>Scroll to enter</span><span className="track"><i></i></span></div>
        <div className="chapters" id="chips">
          {CHIPS.map(([id, title, text], i) => (
            <div key={id} className="chip" data-chip={i} data-rv="up" data-cursor {...press(() => go(id))}>
              <span className="num">0{i + 1}</span>
              <span className="tx"><b>{title}</b><p>{text}</p></span>
            </div>
          ))}
        </div>
      </div>

      <a className="peek" href="#pathways" data-rv="fade" data-cursor aria-label="See my work: LEAD Sangam">
        <span className="peek-fr" data-frame></span>
        <span className="peek-play">
          <svg viewBox="0 0 22 22" fill="none"><path d="M8 5.6 16.4 11 8 16.4z" fill="#dfe7e0" /></svg>
        </span>
        <span className="peek-cap"><b className="jp">作品</b><i>LEAD Sangam</i></span>
      </a>

      <div className="word-fb" aria-hidden="true">GAUTAM</div>
      <div className="hero-side" data-rv="up" aria-hidden="true"><span className="v jp">影の道</span></div>
    </section>
  );
}
