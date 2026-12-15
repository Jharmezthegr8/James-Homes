import { NEIGHBORHOODS } from '../data/properties.js';
import { formatNaira } from '../utils.js';

export default function Neighborhoods() {
  return (
    <section id="neighborhoods" className="border-t border-line bg-alabaster">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="mb-10 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label mb-4">Index</p>
            <h2 className="font-display text-5xl leading-none md:text-6xl">Neighborhoods</h2>
          </div>
          <p className="self-end text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
            Indicative average asking prices per square metre, compiled from our own transactions and
            active register.
          </p>
        </div>

        <div className="border-t border-ink">
          <div className="hidden grid-cols-12 gap-4 border-b border-line py-3 md:grid">
            <span className="label col-span-1">No.</span>
            <span className="label col-span-3">Neighborhood</span>
            <span className="label col-span-2">Avg. ₦ / m²</span>
            <span className="label col-span-1 text-right">Stock</span>
            <span className="label col-span-5 pl-8">Character</span>
          </div>
          {NEIGHBORHOODS.map((n, i) => (
            <div
              key={n.name}
              className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-1 border-b border-line py-5 transition-colors hover:bg-sand"
            >
              <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="col-span-10 md:col-span-3">
                <span className="font-display text-2xl">{n.name}</span>
                <span className="ml-2 text-xs text-muted">{n.city}</span>
              </div>
              <span className="col-span-6 col-start-3 font-mono text-sm md:col-span-2 md:col-start-auto">
                {formatNaira(n.psqm)}
              </span>
              <span className="col-span-4 text-right font-mono text-sm md:col-span-1">
                {n.stock}
              </span>
              <p className="col-span-10 col-start-3 text-sm text-muted md:col-span-5 md:col-start-auto md:pl-8">
                {n.note}
              </p>
            </div>
          ))}
        </div>

        {/* Credibility strip */}
        <div id="advisory" className="mt-20 grid divide-line border-y border-line md:grid-cols-3 md:divide-x">
          {[
            {
              k: 'In the press',
              big: 'Architectural Digest Africa',
              t: 'Named among the region’s leading advisories for design-led residential property.',
            },
            {
              k: 'Track record',
              big: '₦48.6bn',
              t: 'Residential and land transactions concluded since 2011 across 142 mandates.',
            },
            {
              k: 'Advisory',
              big: '94%',
              t: 'Of mandates sold within seven months at or above 96% of the first asking price.',
            },
          ].map((c) => (
            <div key={c.k} className="border-b border-line px-0 py-10 last:border-b-0 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="label">{c.k}</p>
              <p className="mt-4 font-display text-4xl leading-tight">{c.big}</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{c.t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
