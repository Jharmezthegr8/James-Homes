import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const submit = (e) => {
    e.preventDefault();
    setState(/^\S+@\S+\.\S+$/.test(email) ? 'ok' : 'err');
  };
  return (
    <footer id="journal" className="bg-sand">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10 md:py-20">
        <div className="md:col-span-4">
          <p className="font-display text-2xl tracking-[0.14em]">
            JAMES HOMES
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Brokerage and property advisory for architecture-led homes in Nigeria.
          </p>
          <a href="tel:08081279231" className="mt-6 block font-mono text-xs">
            08081279231
          </a>
          <a href="mailto:emmaokoye100x@gmail.com" className="mt-1 block font-mono text-xs">
            emmaokoye100x@gmail.com
          </a>
        </div>

        <div className="space-y-6 text-sm md:col-span-4">
          <div>
            <p className="label">Lagos</p>
            <p className="mt-1 leading-relaxed">14 Glover Road, Ikoyi, Lagos</p>
          </div>
          <div>
            <p className="label">Abuja</p>
            <p className="mt-1 leading-relaxed">Plot 22, Aguiyi Ironsi Street, Maitama, Abuja</p>
          </div>
        </div>

        <form onSubmit={submit} className="md:col-span-4">
          <p className="label">The Journal — monthly</p>
          <div className="mt-3 flex items-center border-b border-ink">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setState('idle');
              }}
              placeholder="Email address"
              className="w-full bg-transparent py-2.5 text-sm placeholder:text-muted focus:outline-none"
              aria-label="Email address"
            />
            <button type="submit" aria-label="Subscribe" className="hover:text-bronze">
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
          {state === 'ok' && <p className="mt-2 text-xs text-bronze">Thank you — you are on the list.</p>}
          {state === 'err' && <p className="mt-2 text-xs text-bronze">Please enter a valid email.</p>}
        </form>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-5 py-5 text-xs text-muted md:px-10">
          <span>© {new Date().getFullYear()} James Homes Limited. RC 1184422.</span>
          <span className="flex gap-6">
            <a href="#top" className="hover:text-ink">Privacy</a>
            <a href="#top" className="hover:text-ink">Terms</a>
            <a href="#top" className="hover:text-ink">Cookies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
