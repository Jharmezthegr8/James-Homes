import { useEffect } from 'react';
import { X } from 'lucide-react';
import SmartImage from './SmartImage.jsx';
import { formatCompact } from '../utils.js';

export default function SavedDrawer({ open, items, onClose, onOpenProperty, onRemove }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Saved dossiers">
      <div className="absolute inset-0 animate-fade-in bg-ink/40" onClick={onClose} />
      <aside className="animate-slide-in absolute right-0 top-0 flex h-full w-full flex-col bg-alabaster sm:w-[440px]">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <p className="label">Your shortlist</p>
            <h2 className="font-display text-3xl">Saved Dossiers</h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="hover:text-bronze">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <p className="p-6 text-sm leading-relaxed text-muted">
              Nothing saved yet. Use the bookmark on any listing to build a shortlist.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((p) => (
                <li key={p.id} className="flex gap-4 p-6">
                  <SmartImage src={p.images[0].url} alt={p.name} className="h-24 w-28 shrink-0" />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <p className="label">{p.neighborhood}</p>
                      <button
                        onClick={() => onOpenProperty(p)}
                        className="text-left font-display text-2xl leading-tight hover:text-bronze"
                      >
                        {p.name}
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs">{formatCompact(p.price)}</span>
                      <button
                        onClick={() => onRemove(p.id)}
                        className="text-xs text-muted underline underline-offset-4 hover:text-bronze"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
