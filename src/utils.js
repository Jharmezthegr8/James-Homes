export const formatNaira = (n) => '₦' + Math.round(n).toLocaleString('en-NG');

export const formatCompact = (n) => {
  if (n >= 1e9) return '₦' + (n / 1e9).toFixed(n % 1e9 === 0 ? 0 : 2).replace(/\.?0+$/, '') + 'bn';
  if (n >= 1e6) return '₦' + (n / 1e6).toFixed(0) + 'm';
  return '₦' + n.toLocaleString('en-NG');
};

export const formatArea = (sqm) => {
  if (sqm >= 10000) return (sqm / 10000).toFixed(1) + ' ha';
  return sqm.toLocaleString() + ' m²';
};
export const sqft = (sqm) => Math.round(sqm * 10.7639).toLocaleString();

export function monthlyPayment(principal, annualRatePct, years) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (principal <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}
