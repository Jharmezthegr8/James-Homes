import { useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';

const links = [
  { label: 'Listings', href: '#listings' },
  { label: 'Neighborhoods', href: '#neighborhoods' },
  { label: 'Private Advisory', href: '#advisory' },
  { label: 'Journal', href: '#journal' },
];

export default function Header({ savedCount, onOpenSaved, onSchedule }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-alabaster/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-display text-[22px] font-medium tracking-[0.14em]">
          JAMES HOMES
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[13px] text-ink/80 transition-colors hover:text-bronze"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            onClick={onSchedule}
            className="hidden text-[13px] underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:decoration-bronze sm:block"
          >
            Schedule Viewing
          </button>
          <button
            onClick={onOpenSaved}
            className="flex items-center gap-2 text-[13px] transition-colors hover:text-bronze"
            aria-label="Open saved properties"
          >
            <Bookmark size={16} strokeWidth={1.5} />
            <span className="font-mono text-xs">{String(savedCount).padStart(2, '0')}</span>
          </button>
          <button
            className="lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-fade-in border-t border-line bg-alabaster px-5 py-4 lg:hidden">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-display text-xl last:border-0"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onSchedule();
            }}
            className="block py-3 text-left font-display text-xl text-bronze"
          >
            Schedule Viewing
          </button>
        </nav>
      )}
    </header>
  );
}
