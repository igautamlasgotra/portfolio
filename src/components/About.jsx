import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { profile, projects } from '../content';
import { Arrow, Foreground, SectionHead } from './bits';

const Count = ({ end, duration = 1600 }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let t0;
      const step = (t) => {
        t0 ??= t;
        const p = Math.min((t - t0) / duration, 1);
        setValue(Math.round(end * (1 - (1 - p) ** 4)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [end, duration]);
  /* `display: inline` keeps the scene's block-span rule off the digits */
  return <span ref={ref} style={{ display: 'inline', font: 'inherit', color: 'inherit', letterSpacing: 'inherit' }}>{value}</span>;
};

const STATS = [[3, '', 'Internships'], [projects.length, '', 'Projects Built'], [20, '+', 'Technologies'], [2, '', 'Years Coding']];

export default function About() {
  return (
    <section className="sec" id="gate" data-cam="1">
      <Foreground stage="gate" items={[['temple-wall', 'fg-wall', 'left'], ['pine-tree', 'fg-pine', 'right'], ['tall-grass', 'fg-grass', 'up']]} />
      <SectionHead num="01" title="About Me" jp="案内" />

      <div className="gate-grid">
        <h2 className="display h-sec" data-rv="up">I build things that ship and get used.</h2>
        <div className="gate-copy">
          <p className="lead" data-rv="up">
            B.Tech CSE student (graduating June 2027) at Shri Mata Vaishno Devi University and full stack developer who mainly ships Flutter &amp; Firebase apps end to end.
          </p>
          <p className="body" data-rv="up">
            Most recently shipped LEAD Sangam, a meeting &amp; member-management platform for a ~200-member organisation, and built the Flutter app for Market Bell, an online learning marketplace live on Google Play. I also build and deploy web projects with Next.js, React &amp; TypeScript, and I’m happiest taking a feature from data model to Google Play release. Experience with Gemini API, WhatsApp and Razorpay integrations.
          </p>

          <div className="kage-about-media" data-rv="up">
            <div className="kage-portrait-frame"><img src="/assets/profile.webp" alt="Gautam Lasgotra" width="720" height="960" /></div>
            <div className="kage-portrait-meta">
              <b>{profile.name}</b>
              <span>Full Stack Developer · Flutter, Firebase, Node.js</span>
              <span>SMVDU · CSE 2027</span>
              <span className="about-status">Looking for a full stack developer role</span>
            </div>
          </div>

          <div className="kage-resume-wrap" data-rv="fade">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="about-btn" data-cursor>
              <span className="about-btn-content"><Download size={14} /> Download Resume <ArrowRight size={15} className="arrow-anim" /></span>
            </a>
            <a className="arrowlink" href="#pathways" style={{ marginTop: 0 }} data-cursor>
              <span>Selected works</span><span className="ar"><Arrow /></span>
            </a>
          </div>
        </div>
      </div>

      <div className="gate-stats" data-rv="up">
        {STATS.map(([n, suffix, label]) => (
          <div key={label}><b><Count end={n} />{suffix}</b><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}
