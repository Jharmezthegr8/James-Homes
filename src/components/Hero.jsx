import { ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage.jsx';
import { formatCompact } from '../utils.js';

const LOCATIONS = ['Any location', 'Lagos', 'Abuja'];
const TYPES = ['Any type', 'Waterfront', 'Modernist Villas', 'Penthouses', 'Land & Development'];
export const PRICE_RANGES = [
  { label: 'Any price', min: 0, max: Infinity },
  { label: 'Under ₦1bn', min: 0, max: 1e9 },
  { label: '₦1bn – ₦2bn', min: 1e9, max: 2e9 },
  { label: 'Above ₦2bn', min: 2e9, max: Infinity },
];

function Select({ label, value, onChange, options }) {
  return (
    <label className="flex-1 px-4 py-3">
      <span className="label block">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full cursor-pointer appearance-none bg-transparent text-sm focus:outline-none"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export default function Hero({ filters, setFilters, onSearch, featured, onOpen }) {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-10">
        {/* Left — 40% */}
        <div className="flex flex-col justify-between px-5 py-12 md:px-10 lg:col-span-4 lg:py-20 lg:pr-14">
          <div>
            <p className="label mb-8">Brokerage &amp; Property Advisory — Est. 2011</p>
            <h1 className="font-display text-[44px] font-normal leading-[1.02] tracking-[-0.01em] md:text-[60px] xl:text-[68px]">
              Architecture-led homes across Lagos, Abuja &amp;{' '}
              <em className="text-bronze">coastal retreats.</em>
            </h1>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted">
              We represent a small number of exceptionally designed houses, apartments and sites —
              each chosen for its architecture, its title, and its setting.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
            className="mt-12 lg:mt-16"
          >
            <div className="flex flex-col divide-y divide-line border border-line bg-alabaster sm:flex-row sm:divide-x sm:divide-y-0">
              <Select
                label="Location"
                value={filters.location}
                onChange={(v) => setFilters((f) => ({ ...f, location: v }))}
                options={LOCATIONS}
              />
              <Select
                label="Property Type"
                value={filters.typeLabel}
                onChange={(v) =>
                  setFilters((f) => ({ ...f, typeLabel: v, category: v === 'Any type' ? 'All' : v }))
                }
                options={TYPES}
              />
              <Select
                label="Price Range"
                value={filters.priceLabel}
                onChange={(v) => setFilters((f) => ({ ...f, priceLabel: v }))}
                options={PRICE_RANGES.map((p) => p.label)}
              />
            </div>
            <button
              type="submit"
              className="mt-3 flex w-full items-center justify-between bg-ink px-5 py-3.5 text-[13px] text-alabaster transition-colors duration-300 hover:bg-bronze"
            >
              View matching residences
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </button>
          </form>
        </div>

        {/* Right — 60% */}
        <div className="lg:col-span-6">
          <button
            onClick={() => onOpen(featured)}
            className="group block w-full text-left"
            aria-label={`Open ${featured.name}`}
          >
            <SmartImage
              src={featured.images[0].url}
              alt={featured.name}
              className="aspect-[4/3] w-full lg:aspect-auto lg:h-[calc(100vh-64px-48px)] lg:min-h-[520px]"
              imgClassName="transition-transform duration-[900ms] ease-slow group-hover:scale-[1.02]"
            />
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line px-5 py-3 md:px-10 lg:px-6">
              <div>
                <span className="font-display text-lg">{featured.name}</span>
                <span className="ml-3 text-xs text-muted">
                  {featured.architect}, {featured.year}
                </span>
              </div>
              <span className="font-mono text-xs">Asking {formatCompact(featured.price)}</span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
