import { useState } from 'react';
import { Receipt, Landmark, Percent as PercentIcon } from 'lucide-react';
import Price from './views/Price';
import Income from './views/Income';
import Percent from './views/Percent';

const TABS = [['price', 'Price', Receipt, Price], ['tax', 'Income tax', Landmark, Income], ['pct', 'Percent', PercentIcon, Percent]];

export default function App() {
  const [t, setT] = useState('price');
  const View = TABS.find((x) => x[0] === t)[3];
  return (
    <div className="app">
      <header className="top">
        <img className="logo" src="/icon.svg" alt="" />
        <div><h1>TaxCalc</h1><small>VAT, discounts and income tax</small></div>
      </header>
      <main className="view" key={t}><View /></main>
      <nav className="nav" aria-label="Calculators"><div>
        {TABS.map(([id, l, I]) => <button type="button" key={id} className={id === t ? 'on' : ''} aria-current={id === t ? 'page' : undefined} onClick={() => setT(id)}><I size={22} />{l}</button>)}
      </div></nav>
    </div>
  );
}
