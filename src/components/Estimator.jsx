import { useState } from 'react';
import { formatNaira, monthlyPayment } from '../utils.js';

function Slider({ label, value, display, min, max, step, onChange }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="label">{label}</span>
        <span className="font-mono text-sm">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-px w-full cursor-pointer appearance-none bg-line"
        aria-label={label}
      />
    </div>
  );
}

export default function Estimator({ price }) {
  const [down, setDown] = useState(30);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(18);

  const downAmt = (price * down) / 100;
  const principal = price - downAmt;
  const monthly = monthlyPayment(principal, rate, years);
  const total = monthly * years * 12;

  return (
    <div className="border border-line p-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-7">
          <Slider label="Down payment" value={down} display={`${down}%`} min={10} max={80} step={5} onChange={setDown} />
          <Slider label="Tenure" value={years} display={`${years} yrs`} min={5} max={25} step={1} onChange={setYears} />
          <Slider label="Interest rate" value={rate} display={`${rate.toFixed(1)}%`} min={6} max={30} step={0.5} onChange={setRate} />
        </div>
        <div className="flex flex-col justify-between bg-sand p-5">
          <div>
            <p className="label">Estimated monthly payment</p>
            <p className="mt-2 font-mono text-2xl md:text-[28px]" aria-live="polite">
              {formatNaira(monthly)}
            </p>
          </div>
          <dl className="mt-6 space-y-2 border-t border-line pt-4 font-mono text-xs">
            <div className="flex justify-between">
              <dt className="text-muted">Down payment</dt>
              <dd>{formatNaira(downAmt)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Amount financed</dt>
              <dd>{formatNaira(principal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Total repayable</dt>
              <dd>{formatNaira(total)}</dd>
            </div>
          </dl>
        </div>
      </div>
      <p className="mt-4 text-[11px] text-muted">
        Indicative only. Actual terms depend on lender, credit assessment and prevailing rates.
      </p>
    </div>
  );
}
