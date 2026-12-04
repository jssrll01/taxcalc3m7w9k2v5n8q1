import { useState } from 'react';
import { Field, Seg, Hero, Rows } from '../components/ui';
import { income } from '../lib/calc';
import { num, php, pct } from '../lib/format';

export default function Income() {
  const [s, setS] = useState({ amount: '', period: 'month', ded: '', regime: 'grad' });
  const k = s.period === 'month' ? 12 : 1;
  const gross = num(s.amount) * k;
  const r = income({ gross, ded: num(s.ded) * k, regime: s.regime });
  const eff = gross ? (r.tax / gross) * 100 : 0;
  return (
    <>
      <div className="card">
        <h2>Income tax (Philippines)</h2>
        <Seg label="Income is" value={s.period} onChange={(period) => setS({ ...s, period })} options={[['month', 'Monthly'], ['year', 'Yearly']]} />
        <Field label={'Gross income per ' + (s.period === 'month' ? 'month' : 'year')} prefix="₱" placeholder="0.00" value={s.amount} onChange={(e) => setS({ ...s, amount: e.target.value })} />
        <Seg label="Tax option" value={s.regime} onChange={(regime) => setS({ ...s, regime })} options={[['grad', 'Graduated rates'], ['eight', '8% flat']]} />
        {s.regime === 'grad' && <Field label={'SSS, PhilHealth, Pag-IBIG per ' + (s.period === 'month' ? 'month' : 'year')} prefix="₱" placeholder="0.00" value={s.ded} onChange={(e) => setS({ ...s, ded: e.target.value })} />}
      </div>
      <Hero label="Income tax per year" value={php(r.tax)} chip={'Effective rate ' + pct(eff)} />
      <Rows items={[
        ['Gross income per year', php(gross)],
        s.regime === 'grad' && ['Contributions per year', '-' + php(r.ded), 'neg'],
        [s.regime === 'eight' ? 'Taxable (over ₱250,000)' : 'Taxable income', php(r.taxable)],
        ['Tax per month', php(r.tax / 12)],
        ['Take-home per month', php(r.take / 12)],
        ['Take-home per year', php(r.take)],
      ]} />
      <p className="note">Estimate only. Graduated rates use the 2023 onward table (0% up to ₱250,000, then 15% to 35%). The 8% option is for self-employed people and professionals with gross income up to ₱3 million. 13th month pay and other benefits are not handled. Confirm with the BIR.</p>
    </>
  );
}
