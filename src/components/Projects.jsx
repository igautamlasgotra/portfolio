import { useCallback, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../content';
import { Arrow, Foreground, Modal, SectionHead, press } from './bits';

const GLOWS = [
  { '--gx': '80.2%', '--gy': '23.9%', '--gr': '22%', '--gt': '6.1s', '--gt2': '9.7s', '--gc1': 'rgba(255,142,108,.50)', '--gc2': 'rgba(212,56,38,.24)' },
  { '--gx': '70.5%', '--gy': '47.2%', '--gr': '14%', '--gt': '3.7s', '--gt2': '5.3s', '--gc1': 'rgba(255,198,124,.62)', '--gc2': 'rgba(226,118,40,.30)' },
  { '--gx': '48.0%', '--gy': '16.8%', '--gr': '20%', '--gt': '7.3s', '--gt2': '11.2s', '--gc1': 'rgba(255,138,104,.52)', '--gc2': 'rgba(208,54,36,.24)' },
];

const internship = projects.filter((p) => p.group === 'internship');
const personal = projects.filter((p) => p.group === 'personal');

const Cards = ({ items, from, onOpen }) => (
  <div className="cards pair">
    {items.map((p, n) => {
      const i = from + n;
      return (
        <article key={p.id} className="card" data-rv="up" data-view={i} data-cursor>
          <div className="card-fr" data-frame aria-label={`${p.title}: details`} {...press(() => onOpen(p))} style={{
            background: `linear-gradient(180deg, rgba(3,6,9,.05) 36%, rgba(3,6,9,.74) 100%), url('${p.image}') center / cover no-repeat`,
          }}>
            <span className="card-ar"><Arrow /></span>
            <i className={`glow${i === 1 ? ' glow--flame' : ''}`} style={GLOWS[i % GLOWS.length]}></i>
            <div className="card-lab"><b>{p.title}</b><span className="jp" aria-hidden="true">{p.jp}</span></div>
          </div>
          <div className="card-meta">
            <span>{p.tag}</span>
            <span className="card-links">
              {p.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.name} ↗</a>)}
            </span>
          </div>
        </article>
      );
    })}
  </div>
);

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const closeAll = useCallback(() => setShowAll(false), []);
  const closeOne = useCallback(() => setSelected(null), []);

  return (
    <>
      <section className="sec" id="pathways" data-cam="2">
        <Foreground stage="pathways" items={[
          ['sakura-branch', 'fg-sakura fg-el--sway', 'left'], ['maple-leaves', 'fg-leaves fg-el--sway', 'right'],
          ['stone-lantern', 'fg-lantern', 'up'], ['garden-bush', 'fg-bush', 'up'],
        ]} />
        <SectionHead num="02" title="Internship Work" jp="作品">
          <button type="button" className="sec-head-action" onClick={() => setShowAll(true)} data-cursor>
            <span className="sec-head-action-inner">View All ({projects.length}) <ArrowUpRight size={14} /></span>
          </button>
        </SectionHead>
        <p className="body-lg works-note" data-rv="up">Products I built and shipped for the teams I interned with.</p>

        <Cards items={internship} from={0} onOpen={setSelected} />

        <div id="personal" className="kage-subblock">
          <SectionHead num="02B" title="Personal Projects" jp="作品" />
          <p className="body-lg works-note" data-rv="up">One Flutter app and one web app, each built full stack from interface to database.</p>
          <Cards items={personal} from={internship.length} onOpen={setSelected} />
        </div>
      </section>

      {showAll && !selected && (
        <Modal label="All works" eyebrow={`Archive · ${projects.length} Works`} title="All Selected Works" onClose={closeAll}>
          <div className="kage-all-projects-grid">
            {projects.map((p) => (
              <div key={p.id} className="kage-proj-tile" {...press(() => setSelected(p))}>
                <img src={p.image} alt="" loading="lazy" />
                <div className="kage-proj-tile-foot">
                  <div><span>{p.tag}</span><b>{p.title}</b></div>
                  <ArrowUpRight size={15} color="#aab4ad" />
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {selected && (
        <Modal label={selected.title} eyebrow={selected.tag} title={selected.title} small onClose={closeOne}>
          <div className="kage-ach-detail">
            <img src={selected.image} alt={`${selected.title} preview`} />
            <div>
              <p className="lead" style={{ color: '#c2cdc5', fontSize: 'clamp(15px, 1.15vw, 19px)', lineHeight: 1.7 }}>{selected.desc}</p>
              {selected.tech && <div className="les-tags">{selected.tech.map((t) => <span key={t} className="les-tag">{t}</span>)}</div>}
              <div className="detail-links">
                {selected.links.map((l) => (
                  <a key={l.url} className="kage-nav-cta" href={l.url} target="_blank" rel="noopener noreferrer">{l.name} ↗</a>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
