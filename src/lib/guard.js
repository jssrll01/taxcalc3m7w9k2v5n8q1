const stop = (e) => { e.preventDefault(); return false; };
const editing = (t) => !!(t && t.closest && t.closest('input,textarea,select'));
export function guard() {
  const o = { passive: false };
  document.addEventListener('contextmenu', stop);
  document.addEventListener('dragstart', stop);
  document.addEventListener('selectstart', (e) => { if (!editing(e.target)) e.preventDefault(); });
  document.addEventListener('copy', (e) => { if (!editing(e.target)) e.preventDefault(); });
  document.addEventListener('cut', (e) => { if (!editing(e.target)) e.preventDefault(); });
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((n) => document.addEventListener(n, stop, o));
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, o);
  document.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, o);
  document.addEventListener('keydown', (e) => {
    const k = (e.key || '').toLowerCase();
    const c = e.ctrlKey || e.metaKey;
    const bad = e.key === 'F12'
      || (c && e.shiftKey && ['i', 'j', 'c', 'k'].includes(k))
      || (c && ['u', 's', 'p'].includes(k))
      || (c && k === 'a' && !editing(e.target))
      || (e.metaKey && e.altKey && ['i', 'j', 'u', 'c'].includes(k))
      || (c && ['+', '=', '-', '_', '0'].includes(e.key));
    if (bad) { e.preventDefault(); e.stopPropagation(); return false; }
    return true;
  }, true);
}
