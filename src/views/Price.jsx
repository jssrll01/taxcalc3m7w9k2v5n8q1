import { useState } from 'react';
import { Field, Seg, Hero, Rows, usePersist } from '../components/ui';
import { price } from '../lib/calc';
import { num, php, pct } from '../lib/format';

export default function Price() {
  const [vat, setVat] = usePersist('tc-vat', { mode: 'add', rate: '12' });
  const [s, setS] = useState({ amount: '', qty: '1', disc: 'none', d1: '', d2: '' });
  const set = (k) => (e) => setS({ ...s, [k]: e.target.value });
  const r = price({ amount: num(s.amount), qty: Math.max(1, num(s.qty)), vatMode: vat.mode, vatRate: num(vat.rate), disc: s.disc, d1: num(s.d1), d2: num(s.d2) });
  return (
    <>
      <div className="card">
        <h2>Price</h2>
        <Field label="Amount" prefix="₱" placeholder="0.00" value={s.amount} onChange={set('amount')} />
        <Field label="Quantity" placeholder="1" value={s.qty} onChange={set('qty')} />
        <Seg label="VAT" value={vat.mode} onChange={(mode) => setVat({ ...vat, mode })} options={[['add', 'Add VAT'], ['incl', 'VAT included'], ['none', 'No VAT']]} />
        {vat.mode !== 'none' && <Field label="VAT rate" suffix="%" value={vat.rate} onChange={(e) => setVat({ ...vat, rate: e.target.value })} />}
      </div>
      <div className="card">
        <h2>Discount</h2>
        <Seg label="Type" value={s.disc} onChange={(disc) => setS({ ...s, disc })} options={[['none', 'None'], ['percent', '%'], ['fixed', '₱'], ['stack', '% + %'], ['pwd', 'PWD/Senior']]} />
        {s.disc === 'percent' && <Field label="Discount" suffix="%" value={s.d1} onChange={set('d1')} />}
        {s.disc === 'fixed' && <Field label="Discount amount" prefix="₱" value={s.d1} onChange={set('d1')} />}
        {s.disc === 'stack' && <div className="two"><Field label="First" suffix="%" value={s.d1} onChange={set('d1')} /><Field label="Second" suffix="%" value={s.d2} onChange={set('d2')} /></div>}
        {s.disc === 'pwd' && <p className="note" style={{ marginTop: 0 }}>20% off the VAT-exclusive price, and the sale is VAT exempt.</p>}
      </div>
      <Hero label="Total to pay" value={php(r.total)} chip={r.saved > 0.004 ? 'You save ' + php(r.saved) : null} />
      <Rows items={[
        ['Price before VAT', php(r.base)],
        r.dsc > 0 && ['Discount', '-' + php(r.dsc), 'neg'],
        [r.exempt ? 'VAT' : 'VAT (' + pct(r.rate) + ')', r.exempt ? 'Exempt' : php(r.vat)],
        ['Total', php(r.total)],
      ]} />
      <p className="note">Discounts are applied to the VAT-exclusive price before VAT. Results are rounded for display only.</p>
      <button type="button" className="clear" onClick={() => setS({ amount: '', qty: '1', disc: 'none', d1: '', d2: '' })}>Clear</button>
    </>
  );
}
