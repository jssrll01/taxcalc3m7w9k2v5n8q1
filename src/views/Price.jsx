import { useState } from 'react';
import { Field, Seg, Quick, Hero, Rows, Actions } from '../components/ui';
import { price } from '../lib/calc';
import { num, pct, SYM } from '../lib/format';
import { useApp, usePersist } from '../lib/store.jsx';

const init = { amount: '', qty: '1', disc: 'none', d1: '', d2: '', tip: '', people: '1' };

export default function Price() {
  const { set, fmt } = useApp();
  const [vat, setVat] = usePersist('tc-vat', { mode: 'add', rate: '12' });
  const [s, setS] = useState(init);
  const up = (k) => (e) => setS({ ...s, [k]: e.target.value });
  const q = Math.max(1, num(s.qty));
  const sym = SYM[set.cur] || '';
  const r = price({ amount: num(s.amount), qty: q, vatMode: vat.mode, vatRate: num(vat.rate), disc: s.disc, d1: num(s.d1), d2: num(s.d2), tip: num(s.tip), people: num(s.people), round: set.round });
  const rows = [
    ['Price before VAT', fmt(r.base)],
    r.dsc > 0 && ['Discount', '-' + fmt(r.dsc), 'neg'],
    [r.exempt ? 'VAT' : 'VAT (' + pct(r.rate) + ')', r.exempt ? 'Exempt' : fmt(r.vat)],
    r.tip > 0 && ['Tip / service', fmt(r.tip)],
    Math.abs(r.roundAdj) > 0.0001 && ['Rounding', fmt(r.roundAdj)],
    ['Total', fmt(r.grand)],
    q > 1 && ['Per unit', fmt(r.perUnit)],
    r.people > 1 && ['Per person (' + r.people + ')', fmt(r.perPerson)],
  ];
  return (
    <div className="cols">
      <div className="col">
        <div className="card">
          <h2>Price</h2>
          <Field label="Amount" prefix={sym} placeholder="0.00" value={s.amount} onChange={up('amount')} />
          <Field label="Quantity" placeholder="1" value={s.qty} onChange={up('qty')} />
          <Seg label="VAT" value={vat.mode} onChange={(mode) => setVat({ ...vat, mode })} options={[['add', 'Add VAT'], ['incl', 'VAT included'], ['none', 'No VAT']]} />
          {vat.mode !== 'none' && <Field label="VAT rate" suffix="%" value={vat.rate} onChange={(e) => setVat({ ...vat, rate: e.target.value })} />}
          {vat.mode !== 'none' && <Quick value={vat.rate} options={[['12', '12%'], ['10', '10%'], ['5', '5%'], ['0', '0%']]} onPick={(x) => setVat({ ...vat, rate: x })} />}
        </div>
        <div className="card">
          <h2>Discount</h2>
          <Seg label="Type" value={s.disc} onChange={(disc) => setS({ ...s, disc })} options={[['none', 'None'], ['percent', '%'], ['fixed', sym.trim() || '#'], ['stack', '% + %'], ['pwd', 'PWD/Senior']]} />
          {s.disc === 'percent' && <Field label="Discount" suffix="%" value={s.d1} onChange={up('d1')} />}
          {s.disc === 'percent' && <Quick value={s.d1} options={['5', '10', '15', '20', '30', '50'].map((x) => [x, x + '%'])} onPick={(x) => setS({ ...s, d1: x })} />}
          {s.disc === 'fixed' && <Field label="Discount amount" prefix={sym} value={s.d1} onChange={up('d1')} />}
          {s.disc === 'stack' && <div className="two"><Field label="First" suffix="%" value={s.d1} onChange={up('d1')} /><Field label="Second" suffix="%" value={s.d2} onChange={up('d2')} /></div>}
          {s.disc === 'pwd' && <p className="note" style={{ marginTop: 0 }}>20% off the VAT-exclusive price, and the sale is VAT exempt.</p>}
        </div>
        <div className="card">
          <h2>Tip and split</h2>
          <div className="two"><Field label="Tip / service" suffix="%" value={s.tip} onChange={up('tip')} /><Field label="People" value={s.people} onChange={up('people')} /></div>
          <Quick value={s.tip} options={[['', '0%'], ['5', '5%'], ['10', '10%'], ['15', '15%']]} onPick={(x) => setS({ ...s, tip: x })} />
        </div>
      </div>
      <div className="col">
        <Hero label="Total to pay" value={r.grand} chip={r.saved > 0.004 ? 'You save ' + fmt(r.saved) : null} />
        <Rows items={rows} />
        <Actions title="Price" hero={['Total to pay', fmt(r.grand)]} rows={rows} onClear={() => setS(init)} />
        <p className="note">Discounts are applied to the VAT-exclusive price before VAT. Rounding is set in Settings.</p>
      </div>
    </div>
  );
}
