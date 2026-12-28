import { profile } from '../content';
import { Foreground, Mark } from './bits';

const COLS = [
  ['Chapters', [['About Me', '#gate'], ['Internship Work', '#pathways'], ['Personal Projects', '#personal'], ['Craft & Toolkit', '#lessons'], ['Experience', '#experience'], ['Education', '#learning']]],
  ['Connect', [['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['WhatsApp', `https://wa.me/${profile.whatsapp}`], ['Email', `mailto:${profile.email}`]]],
  ['More', [['Download Resume', profile.resume], ['Back to Top', '#top']]],
];

export default function Footer() {
  return (
    <footer className="foot" data-cam="5">
      <Foreground stage="foot" items={[['garden-bush', 'fg-bush', 'up'], ['tall-grass', 'fg-grass', 'up'], ['basalt-stones', 'fg-stones', 'up']]} />
      <div className="foot-grid">
        <div className="foot-brand">
          <Mark size={34} />
          <p>Gautam Lasgotra · building things that ship and get used.</p>
        </div>
        {COLS.map(([title, links]) => (
          <div key={title}>
            <h4>{title}</h4>
            <ul>
              {links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} data-cursor {...(/^(https|\/)/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} Gautam Lasgotra</span>
        <span className="jp" lang="ja">静けさは一つの技である</span>
        <span>Full Stack Developer</span>
      </div>
    </footer>
  );
}
