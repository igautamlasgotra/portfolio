import { learning } from '../content';
import { SectionHead } from './bits';

export default function Learning() {
  return (
    <section className="sec" id="learning">
      <SectionHead num="04" title="Education & Certification" jp="学歴" />
      <div className="ach-kage-grid learn-grid">
        {learning.map((l) => (
          <article key={l.title} className="ach-kage-card" data-rv="up" data-cursor>
            <div className="learn-thumb jp" aria-hidden="true">{l.jp}</div>
            <div className="ach-kage-body">
              <span className="ach-kage-k">{l.tag}</span>
              <h4>{l.title}</h4>
              <span className="learn-place">{l.place}</span>
              <p>{l.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
