import { Bookmark } from 'lucide-react';
import SmartImage from './SmartImage.jsx';
import { formatCompact, formatArea } from '../utils.js';

export default function PropertyCard({ p, saved, onToggleSave, onOpen, aspect = 'aspect-[4/3]', wide = false }) {
  return (
    <article className={`group ${wide ? 'grid gap-6 md:grid-cols-12 md:gap-10' : ''}`}>
      <div className={`relative ${wide ? 'md:col-span-8' : ''}`}>
        <button onClick={() => onOpen(p)} className="block w-full" aria-label={`View ${p.name}`}>
          <SmartImage
            src={p.images[0].url}
            alt={p.name}
            className={`${wide ? 'aspect-[16/10]' : aspect} w-full`}
            imgClassName="transition-transform duration-500 ease-slow group-hover:scale-[1.02]"
          />
        </button>
        <button
          onClick={() => onToggleSave(p.id)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved' : 'Save property'}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-line bg-alabaster transition-colors hover:border-bronze"
        >
          <Bookmark
            size={15}
            strokeWidth={1.5}
            className={saved ? 'fill-bronze text-bronze' : 'text-ink'}
          />
        </button>
        <span className="label absolute left-3 top-3 bg-alabaster px-2 py-1 text-ink">
          {p.category}
        </span>
      </div>

      <div className={wide ? 'flex flex-col justify-between md:col-span-4' : 'pt-4'}>
        <div>
          <p className="label">
            {p.neighborhood}, {p.city}
          </p>
          <h3
            onClick={() => onOpen(p)}
            className={`mt-2 cursor-pointer font-display leading-tight transition-colors group-hover:text-bronze ${
              wide ? 'text-4xl md:text-[44px]' : 'text-[28px]'
            }`}
          >
            {p.name}
          </h3>
          <p className={`mt-3 text-sm leading-relaxed text-muted ${wide ? '' : 'max-w-md'}`}>
            {p.summary}
          </p>
        </div>
        <div className={`${wide ? 'mt-8' : 'mt-4'} border-t border-line pt-3`}>
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-sm">{formatCompact(p.price)}</span>
            <span className="font-mono text-xs text-muted">
              {formatArea(p.area)}
              {p.beds > 0 && ` · ${p.beds} bd · ${p.baths} ba`}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
