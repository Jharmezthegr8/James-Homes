import { Bookmark } from 'lucide-react';
import PropertyCard from './PropertyCard.jsx';
import { CATEGORIES } from '../data/properties.js';

const BEDS = [
  { label: 'Any beds', v: 0 },
  { label: '3+', v: 3 },
  { label: '4+', v: 4 },
  { label: '5+', v: 5 },
];
const SORTS = ['Featured', 'Price: Low to High', 'Price: High to Low'];

export default function Listings({ results, filters, setFilters, saved, onToggleSave, onOpen, onReset }) {
  const [first, ...rest] = results;
  const pairs = [];
  for (let i = 0; i < rest.length; i += 2) pairs.push(rest.slice(i, i + 2));

  return (
    <section id="listings" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
      <div className="mb-10 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label mb-4">The Register</p>
          <h2 className="font-display text-5xl leading-none md:text-6xl">Selected residences</h2>
        </div>
        <p className="self-end text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
          Each property is inspected, title-checked and photographed by our own team before it is
          listed.
        </p>
      </div>

      {/* Filter bar */}
      <div className="border-y border-line">
        <div className="flex flex-wrap items-center gap-x-1 gap-y-1 py-3">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilters((f) => ({ ...f, category: c, typeLabel: c === 'All' ? 'Any type' : c }))}
              className={`px-3 py-1.5 text-[13px] transition-colors ${
                filters.category === c
                  ? 'bg-ink text-alabaster'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-stretch divide-x divide-line border-t border-line text-[13px]">
          <label className="flex items-center gap-2 py-3 pr-4">
            <span className="label">Beds</span>
            <select
              value={filters.beds}
              onChange={(e) => setFilters((f) => ({ ...f, beds: Number(e.target.value) }))}
              className="cursor-pointer bg-transparent focus:outline-none"
            >
              {BEDS.map((b) => (
                <option key={b.v} value={b.v}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 px-4 py-3">
            <span className="label">Sort</span>
            <select
              value={filters.sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
              className="cursor-pointer bg-transparent focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button
            onClick={() => setFilters((f) => ({ ...f, savedOnly: !f.savedOnly }))}
            aria-pressed={filters.savedOnly}
            className={`flex items-center gap-2 px-4 py-3 transition-colors ${
              filters.savedOnly ? 'text-bronze' : 'hover:text-bronze'
            }`}
          >
            <Bookmark size={14} strokeWidth={1.5} className={filters.savedOnly ? 'fill-bronze' : ''} />
            Saved
          </button>
          <span className="ml-auto flex items-center px-4 py-3 font-mono text-xs text-muted">
            {String(results.length).padStart(2, '0')} results
          </span>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-3xl">Nothing matches those criteria.</p>
          <button onClick={onReset} className="mt-4 text-sm underline underline-offset-4 hover:text-bronze">
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="mt-12 space-y-16 md:space-y-24">
          <PropertyCard
            wide
            p={first}
            saved={saved.includes(first.id)}
            onToggleSave={onToggleSave}
            onOpen={onOpen}
          />
          {pairs.map((pair, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={pair[0].id} className="grid gap-x-10 gap-y-14 md:grid-cols-12">
                {pair.map((p, j) => {
                  const big = (j === 0) !== flip;
                  return (
                    <div
                      key={p.id}
                      className={`${big ? 'md:col-span-7' : 'md:col-span-5 md:mt-24'}`}
                    >
                      <PropertyCard
                        p={p}
                        saved={saved.includes(p.id)}
                        onToggleSave={onToggleSave}
                        onOpen={onOpen}
                        aspect={big ? 'aspect-[4/3]' : 'aspect-[4/5]'}
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
