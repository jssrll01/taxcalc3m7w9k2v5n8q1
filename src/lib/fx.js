export function fx() {
  const root = document.documentElement;
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (!b || b.disabled) return;
    if (root.dataset.haptic !== '0' && navigator.vibrate) navigator.vibrate(8);
    if (root.dataset.anim === '0') return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', e.clientX - r.left + 'px');
    b.style.setProperty('--y', e.clientY - r.top + 'px');
    b.removeAttribute('data-rip');
    requestAnimationFrame(() => {
      b.setAttribute('data-rip', '1');
      setTimeout(() => b.removeAttribute('data-rip'), 500);
    });
  }, { passive: true });
}
