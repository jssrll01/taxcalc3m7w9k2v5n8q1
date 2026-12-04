import { useState } from 'react';
import { Receipt, Landmark, Wrench, History as HistoryIcon, Settings as Cog, WifiOff } from 'lucide-react';
import Price from './views/Price';
import Income from './views/Income';
import Tools from './views/Tools';
import History from './views/History';
import Settings from './views/Settings';
import { useApp } from './lib/store.jsx';

const TABS = [['price', 'Price', Receipt, Price], ['tax', 'Income', Landmark, Income], ['tools', 'Tools', Wrench, Tools], ['hist', 'History', HistoryIcon, History], ['set', 'Settings', Cog, Settings]];

export default function App() {
  const { online, hist, set } = useApp();
  const [t, setT] = useState('price');
  const [dir, setDir] = useState('r');
  const idx = TABS.findIndex((x) => x[0] === t);
  const View = TABS[idx][3];
  const go = (id) => {
    if (id === t) return;
    setDir(TABS.findIndex((x) => x[0] === id) > idx ? 'r' : 'l');
    setT(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <div className="shell">
      <nav className="nav" aria-label="Sections"><div>
        {TABS.map(([id, l, I]) => (
          <button type="button" key={id} className={id === t ? 'on' : ''} aria-current={id === t ? 'page' : undefined} onClick={() => go(id)}>
            <I size={22} />{l}{id === 'hist' && hist.length > 0 && <em className="badge">{hist.length}</em>}
          </button>
        ))}
      </div></nav>
      <div className="app">
        <header className="top">
          <img className="logo" src="/icon.svg" alt="" />
          <div><h1>TaxCalc</h1><small>VAT, discounts and income tax</small></div>
          <span className="sp" />
          {!online && <span className="pill warn"><WifiOff size={14} />Offline</span>}
          <button type="button" className="pill" onClick={() => go('set')}>{set.cur}</button>
        </header>
        <main className={'view ' + dir} key={t}><View /></main>
      </div>
    </div>
  );
}
