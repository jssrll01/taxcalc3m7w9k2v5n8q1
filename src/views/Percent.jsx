import { useState } from 'react';
import { Field } from '../components/ui';
import { num, pct } from '../lib/format';

const n2 = (n) => new Intl.NumberFormat('en-PH', { maximumFractionDigits: 4 }).format(n);

export default function Percent() {
  const [a, setA] = useState({ x: '', y: '' });
  const [b, setB] = useState({ x: '', y: '' });
  const [c, setC] = useState({ x: '', y: '' });
  const up = (st, set, k) => (e) => set({ ...st, [k]: e.target.value });
  const ch = num(c.x) ? ((num(c.y) - num(c.x)) / num(c.x)) * 100 : null;
  return (
    <>
      <div className="card">
        <h2>What is X% of Y</h2>
        <div className="two"><Field label="Percent" suffix="%" value={a.x} onChange={up(a, setA, 'x')} /><Field label="Of" value={a.y} onChange={up(a, setA, 'y')} /></div>
        <p className="res">{a.x && a.y ? n2((num(a.x) / 100) * num(a.y)) : '-'}</p>
      </div>
      <div className="card">
        <h2>X is what % of Y</h2>
        <div className="two"><Field label="X" value={b.x} onChange={up(b, setB, 'x')} /><Field label="Y" value={b.y} onChange={up(b, setB, 'y')} /></div>
        <p className="res">{b.x && num(b.y) ? pct((num(b.x) / num(b.y)) * 100) : '-'}</p>
      </div>
      <div className="card">
        <h2>Percent change</h2>
        <div className="two"><Field label="From" value={c.x} onChange={up(c, setC, 'x')} /><Field label="To" value={c.y} onChange={up(c, setC, 'y')} /></div>
        <p className="res">{ch === null || !c.y ? '-' : (ch > 0 ? 'Up ' : ch < 0 ? 'Down ' : '') + pct(Math.abs(ch))}</p>
      </div>
    </>
  );
}
