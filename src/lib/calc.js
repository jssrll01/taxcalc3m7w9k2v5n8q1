import { rnd } from './format';
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

export function price(o) {
  const rate = o.vatMode === 'none' ? 0 : clamp(o.vatRate, 0, 100) / 100;
  const gross = o.amount * o.qty;
  const base = o.vatMode === 'incl' ? gross / (1 + rate) : gross;
  const p1 = clamp(o.d1, 0, 100);
  const p2 = clamp(o.d2, 0, 100);
  let dsc = 0;
  let exempt = false;
  if (o.disc === 'percent') dsc = (base * p1) / 100;
  else if (o.disc === 'fixed') dsc = Math.min(Math.max(o.d1, 0), base);
  else if (o.disc === 'stack') dsc = base * (1 - (1 - p1 / 100) * (1 - p2 / 100));
  else if (o.disc === 'pwd') { dsc = base * 0.2; exempt = true; }
  const net = base - dsc;
  const vat = exempt ? 0 : net * rate;
  const total = net + vat;
  const tip = (total * clamp(o.tip, 0, 100)) / 100;
  const grand = rnd(total + tip, o.round);
  const people = Math.max(1, Math.floor(o.people) || 1);
  return { base, dsc, net, vat, total, tip, grand, exempt, rate: rate * 100, saved: Math.max(0, base * (1 + rate) - total), perUnit: o.qty ? grand / o.qty : 0, perPerson: grand / people, people, roundAdj: grand - (total + tip) };
}

const E = [0, 250000, 400000, 800000, 2000000, 8000000, Infinity];
const R = [0, 0.15, 0.2, 0.25, 0.3, 0.35];
export function graduated(t) { let x = 0; for (let i = 0; i < 6; i++) x += clamp(t - E[i], 0, E[i + 1] - E[i]) * R[i]; return x; }
export function bracketRows(t) { return R.map((r, i) => { const amt = clamp(t - E[i], 0, E[i + 1] - E[i]); return { from: E[i], to: E[i + 1], rate: r * 100, amt, tax: amt * r }; }); }
export function marginal(t) { let m = 0; for (let i = 0; i < 6; i++) if (t > E[i]) m = R[i]; return m * 100; }

export function income({ gross, ded, regime, bonus = 0 }) {
  const ex = Math.min(bonus, 90000);
  const extra = bonus - ex;
  if (regime === 'eight') {
    const taxable = Math.max(0, gross + extra - 250000);
    const tax = taxable * 0.08;
    return { taxable, tax, take: gross + bonus - tax, ded: 0, exempt: ex };
  }
  const taxable = Math.max(0, gross + extra - ded);
  const tax = graduated(taxable);
  return { taxable, tax, take: gross + bonus - ded - tax, ded, exempt: ex };
}

export function contrib(m) {
  const sss = m > 0 ? clamp(Math.round(m / 500) * 500, 5000, 35000) * 0.05 : 0;
  const ph = m > 0 ? clamp(m, 10000, 100000) * 0.025 : 0;
  const pi = m > 0 ? Math.min(m, 10000) * 0.02 : 0;
  return { sss, ph, pi, total: sss + ph + pi };
}
