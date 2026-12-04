import { useEffect, useState } from 'react';

export function usePersist(key, init) {
  const [v, setV] = useState(() => { try { return { ...init, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch (e) { return init; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }, [key, v]);
  return [v, setV];
}
export function Field({ label, prefix, suffix, ...p }) {
  return <label className="field"><span>{label}</span><div className="inp">{prefix && <i>{prefix}</i>}<input inputMode="decimal" autoComplete="off" {...p} />{suffix && <i>{suffix}</i>}</div></label>;
}
export function Seg({ label, value, onChange, options }) {
  return (
    <div className="field"><span>{label}</span>
      <div className="seg">{options.map(([v, l]) => <button type="button" key={v} className={v === value ? 'on' : ''} onClick={() => onChange(v)}>{l}</button>)}</div>
    </div>
  );
}
export const Hero = ({ label, value, chip }) => <section className="hero"><small>{label}</small><b>{value}</b>{chip && <span className="chip">{chip}</span>}</section>;
export const Rows = ({ items }) => <div className="card rows">{items.filter(Boolean).map(([l, v, c]) => <div key={l} className={c || ''}><span>{l}</span><b>{v}</b></div>)}</div>;
