(() => {
  const key = 'cognitive-exam-desk.theme.v1';
  const preference = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  let toggle;
  let chosen = readTheme();

  function readTheme() {
    try {
      const value = localStorage.getItem(key);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  function applyTheme() {
    const theme = chosen ?? (preference.matches ? 'dark' : 'light');
    const dark = theme === 'dark';
    root.dataset.theme = theme;
    chromeColor?.setAttribute('content',dark ? '#22252d' : '#f7f8fd');
    if (toggle) {
      toggle.setAttribute('aria-pressed',String(dark));
      toggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    }
  }

  applyTheme();
  document.addEventListener('DOMContentLoaded',()=>{
    toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    applyTheme();
    toggle.addEventListener('click',()=>{
      chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key,chosen); } catch {}
      applyTheme();
    });
  },{once:true});

  preference.addEventListener('change',()=>{
    if (!chosen) applyTheme();
  });
  window.addEventListener('storage',event=>{
    if (event.key !== key && event.key !== null) return;
    chosen = readTheme();
    applyTheme();
  });
})();
