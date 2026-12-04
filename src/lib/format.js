export const num = (v) => { const n = parseFloat(String(v).replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
export const php = (n) => new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(Number.isFinite(n) ? n : 0);
export const pct = (n) => (Number.isFinite(n) ? Math.round(n * 100) / 100 : 0) + '%';
