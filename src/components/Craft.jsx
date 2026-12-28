import { crafts, experience } from '../content';
import { Foreground, SectionHead } from './bits';

export default function Craft() {
  return (
    <section className="sec" id="lessons" data-cam="3">
      <Foreground stage="lessons" items={[['temple-wall', 'fg-wall fg-el--flip', 'right'], ['basalt-stones', 'fg-stones', 'up'], ['tall-grass', 'fg-grass', 'up']]} />
      <SectionHead num="03" title="Craft & Toolkit" jp="手業" />

      <div className="cur-head">
        <h2 className="display h-sec" data-rv="up">Flutter first. Full stack throughout.</h2>
        <p className="body-lg" data-rv="up">
          The stack I build with: led by Flutter and Firebase for end-to-end apps, with Next.js and React on the web, Node.js behind it, and the tools I ship with day to day.
        </p>
      </div>

      <div className="cur" id="cur">
        {crafts.map((c, i) => (
          <div key={c.title} className="les" data-les={i} data-cursor>
            <span className="k">0{i + 1}</span>
            <h3>{c.title}<em className="jp" aria-hidden="true">{c.jp}</em></h3>
            <div>
              <p>{c.desc}</p>
              <div className="les-tags">{c.tags.map((t) => <span key={t} className="les-tag">{t}</span>)}</div>
            </div>
            <span className="t">{c.time}</span>
            <i className="bar"></i>
          </div>
        ))}
      </div>

      <div id="experience" className="kage-subblock">
        <SectionHead num="03B" title="Career & Experience" jp="経歴" />
        <div className="exp-table">
          {experience.map((e) => (
            <div key={e.company} className="exp-row" data-rv="up" data-cursor>
              <div className="exp-yr">{e.period}</div>
              <div className="exp-role"><h4>{e.title}</h4><span>{e.company}</span></div>
              <p className="exp-copy">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
