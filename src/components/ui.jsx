import { useEffect, useRef, useState } from 'react';
import { Copy, Share2, Bookmark, RotateCcw, ChevronDown, Check } from 'lucide-react';
import { useApp } from '../lib/store.jsx';
import { n2, pct, copy, share } from '../lib/format';

export function useCount(target, on = true) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (!on || !Number.isFinite(target) || from.current === target) { setV(target); from.current = target; return undefined; }
    const a = from.current; const b = target; const t0 = performance.now(); let id;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 280); const e = 1 - Math.pow(1 - k, 3); const x = a + (b - a) * e;
      setV(x); from.current = x; if (k < 1) id = requestAnimationFrame(step); else from.current = b;
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [target, on]);
  return v;
}

export const fmtKind = (k, v, fmt) => (k === 'm' ? fmt(v) : k === 'p' ? pct(v) : n2(v));

export function Field({ label, prefix, suffix, ...p }) {
  return (
    <label className="field"><span>{label}</span>
      <div className="inp">{prefix && <i>{prefix}</i>}
        <input inputMode="decimal" autoComplete="off" enterKeyHint="done" onFocus={(e) => e.target.select()} onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }} {...p} />
        {suffix && <i>{suffix}</i>}
      </div>
    </label>
  );
}
export function Seg({ label, value, onChange, options }) {
  return (
    <div className="field"><span>{label}</span>
      <div className="seg">{options.map(([v, l]) => <button type="button" key={v} className={v === value ? 'on' : ''} onClick={() => onChange(v)}>{l}</button>)}</div>
    </div>
  );
}
export function Select({ label, value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const box = useRef(null);
  const cur = options.find((o) => o[0] === value) || options[0];
  useEffect(() => {
    if (!open) return undefined;
    const down = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key); };
  }, [open]);
  const toggle = () => {
    if (!open && box.current) { const r = box.current.getBoundingClientRect(); const below = window.innerHeight - r.bottom; setUp(below < 290 && r.top > below); }
    setOpen(!open);
  };
  return (
    <div className="field">{label && <span>{label}</span>}
      <div className="dd-wrap" ref={box}>
        <button type="button" className="dd-btn" aria-haspopup="listbox" aria-expanded={open} onClick={toggle}><b>{cur[1]}</b><ChevronDown size={18} /></button>
        {open && (
          <ul className={up ? 'dd-menu up' : 'dd-menu'} role="listbox">
            {options.map(([v, l]) => (
              <li key={v}><button type="button" role="option" aria-selected={v === value} className={v === value ? 'on' : ''} onClick={() => { onChange(v); setOpen(false); }}><span>{l}</span>{v === value && <Check size={16} />}</button></li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
export function Quick({ value, options, onPick }) {
  return <div className="quick">{options.map(([v, l]) => <button type="button" key={v + l} className={String(value) === String(v) ? 'qc on' : 'qc'} onClick={() => onPick(v)}>{l}</button>)}</div>;
}
export function Toggle({ label, sub, on, onChange }) {
  return <button type="button" role="switch" aria-checked={on} className="tog" onClick={() => onChange(!on)}><span><b>{label}</b>{sub && <small>{sub}</small>}</span><i className="sw" /></button>;
}
export function Hero({ label, value, kind = 'm', chip }) {
  const { fmt, set } = useApp();
  const v = useCount(value, set.anim);
  return <section className="hero"><small>{label}</small><b>{fmtKind(kind, v, fmt)}</b>{chip && <span className="chip">{chip}</span>}</section>;
}
export const Rows = ({ items, title }) => (
  <div className="card rows">{title && <h2>{title}</h2>}
    {items.filter(Boolean).map(([l, v, c], i) => <div key={l + i} className={c || ''}><span>{l}</span><b>{v}</b></div>)}
  </div>
);
export function Actions({ title, hero, rows, onClear }) {
  const { toast, addHistory } = useApp();
  const text = () => title + '\n' + hero[0] + ': ' + hero[1] + '\n' + rows.filter(Boolean).map(([l, v]) => l + ': ' + v).join('\n') + '\nTaxCalc';
  return (
    <div className="acts">
      <button type="button" onClick={async () => toast((await copy(text())) ? 'Copied' : 'Copy failed')}><Copy size={18} />Copy</button>
      <button type="button" onClick={() => share(title, text())}><Share2 size={18} />Share</button>
      <button type="button" onClick={() => { addHistory({ title, label: hero[0], value: hero[1], text: text() }); toast('Saved to history'); }}><Bookmark size={18} />Save</button>
      {onClear && <button type="button" onClick={onClear}><RotateCcw size={18} />Clear</button>}
    </div>
  );
}
