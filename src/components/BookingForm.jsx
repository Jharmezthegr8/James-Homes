import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { TIME_SLOTS } from '../data/properties.js';

const iso = (d) => d.toISOString().slice(0, 10);

export default function BookingForm({ property }) {
  const today = useMemo(() => iso(new Date()), []);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', slot: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.phone.replace(/\D/g, '').length < 8) e.phone = 'Enter a valid phone number.';
    if (!form.date) e.date = 'Choose a date.';
    else if (form.date < today) e.date = 'Date must be today or later.';
    if (!form.slot) e.slot = 'Select a time.';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setDone(true);
  };

  if (done) {
    const d = new Date(form.date + 'T00:00:00').toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    return (
      <div className="animate-fade-in border border-line bg-sand p-8">
        <div className="flex h-9 w-9 items-center justify-center border border-bronze text-bronze">
          <Check size={16} strokeWidth={1.5} />
        </div>
        <h4 className="mt-5 font-display text-3xl">Inspection requested</h4>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thank you, {form.name.split(' ')[0]}. We have provisionally reserved{' '}
          <span className="text-ink">{property.name}</span> for you on{' '}
          <span className="font-mono text-ink">
            {d} at {form.slot}
          </span>
          . An advisor will confirm by email at {form.email} within four working hours.
        </p>
        <button
          onClick={() => {
            setDone(false);
            setForm({ name: '', email: '', phone: '', date: '', slot: '' });
          }}
          className="mt-6 text-sm underline underline-offset-4 hover:text-bronze"
        >
          Book another time
        </button>
      </div>
    );
  }

  const Err = ({ k }) =>
    errors[k] ? <p className="mt-1 text-xs text-bronze">{errors[k]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="label">Full name</span>
          <input className="field mt-1.5" value={form.name} onChange={set('name')} />
          <Err k="name" />
        </label>
        <label className="block">
          <span className="label">Email</span>
          <input type="email" className="field mt-1.5" value={form.email} onChange={set('email')} />
          <Err k="email" />
        </label>
        <label className="block">
          <span className="label">Phone</span>
          <input type="tel" className="field mt-1.5" value={form.phone} onChange={set('phone')} placeholder="+234" />
          <Err k="phone" />
        </label>
        <label className="block">
          <span className="label">Preferred date</span>
          <input type="date" min={today} className="field mt-1.5 font-mono" value={form.date} onChange={set('date')} />
          <Err k="date" />
        </label>
      </div>

      <div>
        <span className="label">Time</span>
        <div className="mt-1.5 grid grid-cols-3 gap-px border border-line bg-line sm:grid-cols-6">
          {TIME_SLOTS.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setForm((f) => ({ ...f, slot: t }))}
              aria-pressed={form.slot === t}
              className={`py-2.5 font-mono text-xs transition-colors ${
                form.slot === t ? 'bg-ink text-alabaster' : 'bg-alabaster hover:bg-sand'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <Err k="slot" />
      </div>

      <button
        type="submit"
        className="w-full bg-bronze px-5 py-3.5 text-[13px] text-alabaster transition-colors hover:bg-ink"
      >
        Book a Private Inspection
      </button>
    </form>
  );
}
