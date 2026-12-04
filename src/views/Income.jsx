import { useState } from 'react';
import { Field, Seg, Toggle, Hero, Rows, Actions } from '../components/ui';
import { income, bracketRows, marginal, contrib } from '../lib/calc';
import { num, money, pct } from '../lib/format';
import { useApp } from '../lib/store.jsx';

const P = (n) => money(n, 'PHP');
const init = { amount: '', period: 'month', ded: '', regime: 'grad', b13: false, other: '' };

export default function Income() {
  const { toast } = useApp();
  const [s, setS] = useState(init);
  const mo = s.period === 'month';
  const k = mo ? 12 : 1;
  const gross = num(s.amount) * k;
  const monthly = gross / 12;
  const bonus = (s.b13 ? monthly : 0) + num(s.other);
  const ded = num(s.ded) * k;
  const r = income({ gross, ded, regime: s.regime, bonus });
  const rg = income({ gross, ded, regime: 'grad', bonus });
  const re = income({ gross, ded, regime: 'eight', bonus });
  const eff = gross + bonus ? (r.tax / (gross + bonus)) * 100 : 0;
  const diff = Math.abs(rg.tax - re.tax);
  const est = () => { const c = contrib(monthly); setS({ ...s, ded: String(Math.round((mo ? c.total : c.total * 12) * 100) / 100) }); toast('Contributions estimated'); };
  const per = mo ? 'month' : 'year';
  const rows = [
    ['Gross income per year', P(gross)],
    bonus > 0 && ['13th month and bonuses', P(bonus)],
    bonus > 0 && ['Tax-free part of bonuses', P(r.exempt)],
    s.regime === 'grad' && ['Contributions per year', '-' + P(r.ded), 'neg'],
    [s.regime === 'eight' ? 'Taxable (over ₱250,000)' : 'Taxable income', P(r.taxable)],
    s.regime === 'grad' && ['Highest tax rate reached', pct(marginal(r.taxable))],
    ['Tax per month', P(r.tax / 12)],
    ['Take-home per month', P(r.take / 12)],
    ['Take-home twice a month', P(r.take / 24)],
    ['Take-home per day (22 days)', P(r.take / 12 / 22)],
    ['Take-home per year', P(r.take)],
  ];
  const cmp = [['Graduated rates', P(rg.tax)], ['8% flat', P(re.tax)], ['Cheaper option', rg.tax <= re.tax ? 'Graduated rates' : '8% flat'], diff > 0.5 && ['You would save', P(diff) + ' a year', 'neg']];
  const br = s.regime === 'grad' ? bracketRows(r.taxable).filter((b) => b.amt > 0).map((b) => [P(b.from) + ' to ' + (isFinite(b.to) ? P(b.to) : 'above') + ' at ' + b.rate + '%', P(b.tax)]) : [];
  return (
    <div className="cols">
      <div className="col">
        <div className="card">
          <h2>Income tax (Philippines)</h2>
          <Seg label="Income is" value={s.period} onChange={(period) => setS({ ...s, period })} options={[['month', 'Monthly'], ['year', 'Yearly']]} />
          <Field label={'Gross income per ' + per} prefix="₱" placeholder="0.00" value={s.amount} onChange={(e) => setS({ ...s, amount: e.target.value })} />
          <Seg label="Tax option" value={s.regime} onChange={(regime) => setS({ ...s, regime })} options={[['grad', 'Graduated rates'], ['eight', '8% flat']]} />
          {s.regime === 'grad' && <Field label={'SSS, PhilHealth, Pag-IBIG per ' + per} prefix="₱" placeholder="0.00" value={s.ded} onChange={(e) => setS({ ...s, ded: e.target.value })} />}
          {s.regime === 'grad' && <button type="button" className="mini" onClick={est}>Estimate SSS, PhilHealth, Pag-IBIG</button>}
        </div>
        <div className="card">
          <h2>Bonuses</h2>
          <Toggle label="Include 13th month pay" sub="Equal to one month of gross" on={s.b13} onChange={(b13) => setS({ ...s, b13 })} />
          <Field label="Other bonuses per year" prefix="₱" placeholder="0.00" value={s.other} onChange={(e) => setS({ ...s, other: e.target.value })} />
        </div>
      </div>
      <div className="col">
        <Hero cur="PHP" label="Income tax per year" value={r.tax} chip={'Effective rate ' + pct(eff)} />
        <Rows items={rows} />
        <Rows title="Compare tax options" items={cmp} />
        {br.length > 0 && <Rows title="Tax by bracket" items={br} />}
        <Actions title="Income tax" hero={['Income tax per year', P(r.tax)]} rows={rows} onClear={() => setS(init)} />
        <p className="note">Estimate only. Graduated rates use the 2023 onward table (0% up to ₱250,000, then 15% to 35%). The 8% option is for self-employed people and professionals with gross income up to ₱3 million. Contribution estimates use simplified 2025 rates. Confirm with the BIR.</p>
      </div>
    </div>
  );
}
