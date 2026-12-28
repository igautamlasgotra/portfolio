import { useState } from 'react';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { profile } from '../content';
import { Modal } from './bits';

export default function ContactModal({ defaultSubject, onClose }) {
  const [tab, setTab] = useState('mail');
  const [name, setName] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const mail = tab === 'mail';

  const send = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(`${message}\n\n— ${name}`);
    if (mail) window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${text}`;
    else window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, '_blank', 'noopener');
  };

  return (
    <Modal label="Get in touch" className="kage-contact-panel" eyebrow="Direct Channel" title="Get in Touch" small onClose={onClose}>
      <p className="body" style={{ marginBottom: 8 }}>Choose how you’d like to reach me.</p>
      <div className="kage-tabs">
        <button type="button" className={`kage-tab${mail ? ' active' : ''}`} aria-pressed={mail} onClick={() => setTab('mail')}><Mail size={14} /> Mail</button>
        <button type="button" className={`kage-tab${mail ? '' : ' active'}`} aria-pressed={!mail} onClick={() => setTab('whatsapp')}><MessageCircle size={14} /> WhatsApp</button>
      </div>
      <form onSubmit={send} className="kage-form">
        <div className="kage-field">
          <label htmlFor="c-to">To</label>
          <input id="c-to" type="text" value={mail ? `${profile.name} (${profile.email})` : profile.name} disabled />
        </div>
        <div className="kage-field">
          <label htmlFor="c-name">Your name *</label>
          <input id="c-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        {mail && (
          <div className="kage-field">
            <label htmlFor="c-subject">Subject</label>
            <input id="c-subject" type="text" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
        )}
        <div className="kage-field">
          <label htmlFor="c-msg">Message *</label>
          <textarea id="c-msg" rows="4" placeholder="Hi Gautam, I’d like to discuss…" value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
        </div>
        <button type="submit" className="kage-submit-btn">
          {mail ? <>Open in Mail <Send size={14} /></> : <>Send via WhatsApp <MessageCircle size={14} /></>}
        </button>
      </form>
    </Modal>
  );
}
