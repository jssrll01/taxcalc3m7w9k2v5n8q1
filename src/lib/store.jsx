import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { money } from './format';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const DEF = { theme: 'auto', accent: 'blue', anim: true, haptic: true, size: 'md', round: 'none' };
const read = (k, init) => { try { const s = localStorage.getItem(k); return s ? JSON.parse(s) : init; } catch (e) { return init; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* blocked */ } };
const fmt = (n) => money(n, 'PHP');

export function usePersist(key, init) {
  const [v, setV] = useState(() => { const s = read(key, null); return s && typeof s === 'object' && !Array.isArray(s) ? { ...init, ...s } : init; });
  useEffect(() => { write(key, v); }, [key, v]);
  return [v, setV];
}

export function AppProvider({ children }) {
  const [set, setS] = useState(() => ({ ...DEF, anim: !window.matchMedia('(prefers-reduced-motion: reduce)').matches, ...read('tc-set', {}) }));
  const [hist, setHist] = useState(() => { const h = read('tc-hist', []); return Array.isArray(h) ? h : []; });
  const [msg, setMsg] = useState(null);
  const [online, setOnline] = useState(navigator.onLine);
  const [ready, setReady] = useState(false);
  const [inst, setInst] = useState(null);
  const tm = useRef();

  const upd = useCallback((p) => setS((s) => ({ ...s, ...p })), []);
  const toast = useCallback((t) => { setMsg({ t, id: Date.now() }); clearTimeout(tm.current); tm.current = setTimeout(() => setMsg(null), 1900); }, []);
  const addHistory = useCallback((h) => setHist((x) => [{ ...h, id: Date.now() + '' + Math.random(), t: Date.now() }, ...x].slice(0, 200)), []);
  const delHistory = useCallback((id) => setHist((x) => x.filter((h) => h.id !== id)), []);
  const clearHistory = useCallback(() => setHist([]), []);
  const reset = useCallback(() => { try { Object.keys(localStorage).filter((k) => k.startsWith('tc-')).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ } location.reload(); }, []);
  const install = useCallback(async () => { if (!inst) return; inst.prompt(); try { await inst.userChoice; } catch (e) { /* ignore */ } setInst(null); }, [inst]);

  useEffect(() => { write('tc-set', set); }, [set]);
  useEffect(() => { write('tc-hist', hist); }, [hist]);
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      root.dataset.dark = set.theme === 'dark' || (set.theme === 'auto' && mq.matches) ? '1' : '0';
      const m = document.querySelector('meta[name=theme-color]');
      if (m) m.content = getComputedStyle(root).getPropertyValue('--a').trim() || '#2563eb';
    };
    root.dataset.accent = set.accent; root.dataset.anim = set.anim ? '1' : '0'; root.dataset.size = set.size; root.dataset.haptic = set.haptic ? '1' : '0';
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
    return () => { if (mq.removeEventListener) mq.removeEventListener('change', apply); };
  }, [set]);
  useEffect(() => {
    const on = () => { setOnline(true); toast('Back online'); };
    const off = () => { setOnline(false); toast('Offline mode: everything still works'); };
    const bip = (e) => { e.preventDefault(); setInst(e); };
    window.addEventListener('online', on); window.addEventListener('offline', off); window.addEventListener('beforeinstallprompt', bip);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); window.removeEventListener('beforeinstallprompt', bip); };
  }, [toast]);
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then(() => setReady(true)).catch(() => {});
  }, []);

  const value = useMemo(() => ({ set, upd, hist, addHistory, delHistory, clearHistory, toast, fmt, online, ready, inst, install, reset }), [set, upd, hist, addHistory, delHistory, clearHistory, toast, online, ready, inst, install, reset]);
  return <Ctx.Provider value={value}>{children}{msg && <div className="toast" key={msg.id}>{msg.t}</div>}</Ctx.Provider>;
}
