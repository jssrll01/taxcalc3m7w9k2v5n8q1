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
  return { base, dsc, net, vat, total, exempt, rate: rate * 100, saved: Math.max(0, base * (1 + rate) - total) };
}

const BRACKETS = [[0, 0, 0], [250000, 0, 0.15], [400000, 22500, 0.2], [800000, 102500, 0.25], [2000000, 402500, 0.3], [8000000, 2202500, 0.35]];
export function graduated(taxable) {
  if (taxable <= 250000) return 0;
  let b = BRACKETS[0];
  for (const x of BRACKETS) if (taxable > x[0]) b = x;
  return b[1] + (taxable - b[0]) * b[2];
}

export function income({ gross, ded, regime }) {
  if (regime === 'eight') {
    const taxable = Math.max(0, gross - 250000);
    const tax = taxable * 0.08;
    return { taxable, tax, take: gross - tax, ded: 0 };
  }
  const taxable = Math.max(0, gross - ded);
  const tax = graduated(taxable);
  return { taxable, tax, take: gross - ded - tax, ded };
}
