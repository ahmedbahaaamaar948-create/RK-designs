import { useEffect } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

export default function DetailModal({ item, kind, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;
  const title = item.title;
  const description = item.detail || item.description;
  const tags = item.tags || [];
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="modal-head"><span className="modal-kicker">RK Designs / {kind === 'service' ? 'Engineering service' : item.category}</span><button className="modal-close" onClick={onClose} aria-label="Close details"><X size={19} /></button></div>
        <div className="modal-body">
          {item.imageUrl && <img className="modal-image" src={item.imageUrl} alt={title} />}
          <h2 id="detail-title">{title}</h2><p>{description}</p>
          <div className="modal-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="modal-actions"><Button href="#contact" onClick={onClose}>Discuss a project</Button><button className="btn btn-outline" onClick={onClose}>Keep exploring</button></div>
        </div>
      </section>
    </div>
  );
}
