export function fx() {
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (!b || b.disabled) return;
    try { if (JSON.parse(localStorage.getItem('tc-set') || '{}').haptic !== false && navigator.vibrate) navigator.vibrate(8); } catch (err) { /* ignore */ }
    if (document.documentElement.dataset.anim === '0') return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', e.clientX - r.left + 'px');
    b.style.setProperty('--y', e.clientY - r.top + 'px');
    b.removeAttribute('data-rip');
    void b.offsetWidth;
    b.setAttribute('data-rip', '1');
    setTimeout(() => b.removeAttribute('data-rip'), 650);
  }, { passive: true });
}
