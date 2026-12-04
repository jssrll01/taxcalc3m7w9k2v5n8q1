export const SYM = { PHP: '₱', USD: '$', EUR: '€', GBP: '£', JPY: '¥', SGD: 'S$', AUD: 'A$', CAD: 'C$', KRW: '₩', AED: 'AED ' };
export const num = (v) => { const n = parseFloat(String(v).replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
export const money = (n, cur = 'PHP') => { try { return new Intl.NumberFormat('en-PH', { style: 'currency', currency: cur }).format(Number.isFinite(n) ? n : 0); } catch (e) { return String(n); } };
export const pct = (n) => (Number.isFinite(n) ? Math.round(n * 100) / 100 : 0) + '%';
export const n2 = (n) => new Intl.NumberFormat('en-PH', { maximumFractionDigits: 4 }).format(Number.isFinite(n) ? n : 0);
export const rnd = (n, m) => (m === 'peso' ? Math.round(n) : m === 'up' ? Math.ceil(n - 1e-9) : m === 'cent5' ? Math.round(n * 20) / 20 : n);
export const when = (t) => new Date(t).toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' });
export const copy = async (t) => {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {
    try { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e2) { return false; }
  }
};
export const share = async (title, text) => {
  if (navigator.share) { try { await navigator.share({ title, text }); return true; } catch (e) { return false; } }
  return copy(text);
};
export const download = (name, text, type = 'text/csv') => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
