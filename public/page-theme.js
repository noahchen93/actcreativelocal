// Run before first paint. Keep the preference shared with src/lib/homeTheme.ts.
(() => {
  const key = 'act-home-theme-v1';
  const root = document.documentElement;
  let timer;
  function sync() {
    clearTimeout(timer);
    let mode;
    try { mode = localStorage.getItem(key); } catch { /* Private browsing */ }
    if (mode !== 'light' && mode !== 'dark') {
      const now = new Date();
      const hour = now.getHours();
      mode = hour >= 7 && hour < 19 ? 'light' : 'dark';
      const next = new Date(now);
      next.setHours(hour < 7 ? 7 : hour < 19 ? 19 : 31, 0, 0, 0);
      timer = setTimeout(sync, next - now);
    }
    root.dataset.homeTheme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',
      mode === 'light' ? '#f4f2ec' : '#171d1a');
  }
  sync();
  window.addEventListener('pageshow', sync);
  window.addEventListener('storage', e => { if (!e.key || e.key === key) sync(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
})();
