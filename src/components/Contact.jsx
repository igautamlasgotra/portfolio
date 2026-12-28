import { Arrow, Foreground } from './bits';

export default function Contact({ onOpenContact }) {
  return (
    <section className="sec fin" id="eternity" data-cam="4">
      <Foreground stage="eternity" items={[['hill', 'fg-hill', 'up'], ['shrine-ruins', 'fg-ruins', 'left'], ['tall-grass', 'fg-grass', 'up'], ['sakura-branch', 'fg-sakura', 'left']]} />
      <div className="eyebrow" data-rv="fade">Chapter 05 · Got an idea?</div>
      <h2 className="display" data-rv="up">Connect</h2>
      <p className="body-lg" data-rv="up">
        Let’s build it. Whether you have a project in mind, a developer role, or just want to say hi, my inbox is always open.
      </p>
      <div className="cta-row" data-rv="fade">
        {[['Get in Touch', 'Let’s build it.'], ['Hire Me', 'Full stack developer role']].map(([label, subject]) => (
          <button key={label} type="button" className="cta" data-cursor onClick={() => onOpenContact(subject)}>
            <i></i><span>{label}</span><Arrow />
          </button>
        ))}
      </div>
    </section>
  );
}
