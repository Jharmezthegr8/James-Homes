import { useEffect, useState } from 'react';
import { X, Bookmark } from 'lucide-react';
import SmartImage from './SmartImage.jsx';
import Estimator from './Estimator.jsx';
import BookingForm from './BookingForm.jsx';
import { formatNaira, formatArea, sqft } from '../utils.js';

function Spec({ label, value }) {
  return (
    <div className="px-4 py-4">
      <p className="label">{label}</p>
      <p className="mt-1.5 font-mono text-[13px] leading-snug">{value}</p>
    </div>
  );
}

export default function PropertyDrawer({ property: p, saved, onToggleSave, onClose }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [p?.id]);

  useEffect(() => {
    if (!p) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [p, onClose]);

  if (!p) return null;
  const land = p.beds === 0;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={p.name}>
      <div className="absolute inset-0 animate-fade-in bg-ink/40" onClick={onClose} />
      <aside className="animate-slide-in absolute right-0 top-0 h-full w-full overflow-y-auto bg-alabaster md:w-[86%] lg:w-[960px]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-alabaster px-5 py-3 md:px-10">
          <span className="label">Dossier · {p.neighborhood}, {p.city}</span>
          <div className="flex items-center gap-5">
            <button
              onClick={() => onToggleSave(p.id)}
              className="flex items-center gap-2 text-[13px] hover:text-bronze"
              aria-pressed={saved}
            >
              <Bookmark size={15} strokeWidth={1.5} className={saved ? 'fill-bronze text-bronze' : ''} />
              {saved ? 'Saved' : 'Save'}
            </button>
            <button onClick={onClose} aria-label="Close" className="hover:text-bronze">
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div>
          <SmartImage
            key={p.images[idx].url}
            src={p.images[idx].url}
            alt={`${p.name} — ${p.images[idx].label}`}
            className="aspect-[16/10] w-full animate-fade-in"
          />
          <div className="grid grid-cols-4 gap-px border-b border-line bg-line">
            {p.images.map((im, i) => (
              <button
                key={im.label}
                onClick={() => setIdx(i)}
                className={`bg-alabaster px-3 py-3 text-left text-[12px] transition-colors ${
                  i === idx ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
                aria-pressed={i === idx}
              >
                <span className="font-mono text-[10px] text-bronze">{String(i + 1).padStart(2, '0')}</span>
                <span className={`mt-0.5 block ${i === idx ? 'border-b border-ink pb-0.5' : ''} w-fit`}>
                  {im.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 py-10 md:px-10">
          <p className="label">{p.category} · {p.architect}</p>
          <h2 className="mt-3 font-display text-5xl leading-none md:text-6xl">{p.name}</h2>
          <p className="mt-2 font-mono text-[11px] text-muted">{p.coords}</p>

          {/* Spec strip */}
          <div className="mt-8 grid grid-cols-2 divide-line border border-line sm:grid-cols-3 md:grid-cols-6 md:divide-x [&>*]:border-b [&>*]:border-line md:[&>*]:border-b-0">
            <Spec label="Price" value={formatNaira(p.price)} />
            <Spec label="Area" value={land ? formatArea(p.area) : `${formatArea(p.area)} / ${sqft(p.area)} sf`} />
            <Spec label="Beds" value={land ? '—' : p.beds} />
            <Spec label="Baths" value={land ? '—' : p.baths} />
            <Spec label="Year" value={p.year} />
            <Spec label="Title" value={p.title} />
          </div>

          {/* Narrative */}
          <div className="mt-14 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="font-display text-3xl">The Space</h3>
              <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-ink/85">
                {p.space.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <h3 className="font-display text-3xl">The Neighborhood</h3>
              <div className="mt-4 space-y-4 border-l border-line pl-5 text-sm leading-[1.75] text-muted">
                {p.hood.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Estimator */}
          <div className="mt-16">
            <h3 className="mb-5 font-display text-3xl">Payment estimator</h3>
            <Estimator price={p.price} />
          </div>

          {/* Booking */}
          <div id="booking" className="mt-16 border-t border-line pt-10">
            <h3 className="font-display text-3xl">Book a private inspection</h3>
            <p className="mb-6 mt-2 text-sm text-muted">
              Inspections are accompanied by a senior advisor and last approximately forty-five minutes.
            </p>
            <BookingForm property={p} key={p.id} />
          </div>
        </div>
      </aside>
    </div>
  );
}
