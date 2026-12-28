import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export const Mark = ({ size }) => (
  <svg viewBox="0 0 44 44" fill="none" width={size} height={size} aria-hidden="true">
    <circle cx="22" cy="25" r="8.6" fill="#e0231c" fillOpacity=".9" />
    <path d="M5 13h34M9 18.4h26M22 8.5v27" stroke="#dfe7e0" strokeWidth="1.5" />
    <path d="M14 35.5h16" stroke="#dfe7e0" strokeWidth="1.2" strokeOpacity=".6" />
  </svg>
);

export const Arrow = () => (
  <svg viewBox="0 0 14 14" fill="none" width="13" height="13" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" stroke="#dfe7e0" strokeWidth="1.3" />
  </svg>
);

/* file: [intrinsic width, intrinsic height] */
const SIZES = {
  'temple-wall': [1536, 884], 'pine-tree': [1024, 1438], 'tall-grass': [1717, 916],
  'sakura-branch': [1536, 1024], 'maple-leaves': [1536, 1024], 'stone-lantern': [1024, 1499],
  'garden-bush': [1717, 876], 'basalt-stones': [1536, 996], hill: [1774, 887], 'shrine-ruins': [1536, 1001],
};

/* The cut-out plants and stones that slide in over each section.
   items: [file, css class, entry direction] */
export const Foreground = ({ stage, items }) => (
  <div className="fg" data-fg={stage} aria-hidden="true">
    {items.map(([file, cls, from]) => (
      <span key={file} className={`fg-el ${cls}`} data-fg-in={from}>
        <img src={`/scene/foreground/${file}.webp`} alt="" width={SIZES[file][0]} height={SIZES[file][1]} loading="lazy" decoding="async" />
      </span>
    ))}
  </div>
);

export const SectionHead = ({ num, title, jp, children }) => (
  <div className="sec-head" data-rv="fade">
    <span className="k"><b>{num}</b> · {title}</span>
    <span className="rule"></span>
    {children}
    <span className="k jp" aria-hidden="true">{jp}</span>
  </div>
);

export const Modal = ({ label, onClose, className = 'kage-modal-inner', eyebrow, title, small, children }) => {
  useEffect(() => {
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  /* on <body>, so the nav and the foreground plants cannot stack above it */
  return createPortal(
    <div className="kage-modal-backdrop" onClick={onClose}>
      <div className={className} role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()}>
        <div className="kage-modal-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>{eyebrow}</div>
            <h2 className="display h-sec" style={small ? { fontSize: 'clamp(24px, 3vw, 42px)' } : undefined}>{title}</h2>
          </div>
          <button type="button" className="kage-modal-close" onClick={onClose} aria-label="Close" autoFocus>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
};

/* Enter / Space activation for clickable cards */
export const press = (fn) => ({
  role: 'button', tabIndex: 0, onClick: fn,
  onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } },
});
