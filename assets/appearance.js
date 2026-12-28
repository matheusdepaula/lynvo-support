(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let theme;
  let language;
  try { theme = localStorage.getItem('lynvo-theme'); language = localStorage.getItem('lynvo-language'); } catch {}
  if (!['light', 'dark'].includes(theme)) theme = null;
  root.dataset.theme = theme || (system.matches ? 'dark' : 'light');
  root.classList.add('js');
  // Explicit language pages keep their URL and language. Only the directory entry adapts.
  if (location.pathname.endsWith('/')) {
    const preferred = ['en', 'pt-BR', 'es'].includes(language) ? language
      : (/^pt(-|$)/i.test(navigator.languages?.[0] || navigator.language) ? 'pt-BR' : 'en');
    if (preferred !== 'en') location.replace((preferred === 'es' ? 'es.html' : 'pt-br.html') + location.search + location.hash);
  }
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('#theme');
    const setTheme = dark => {
      root.dataset.theme = dark ? 'dark' : 'light';
      button.setAttribute('aria-pressed', String(dark));
      document.querySelector('meta[name="theme-color"]').content = dark ? '#10141c' : '#1565c0';
    };
    setTheme(root.dataset.theme === 'dark');
    button.addEventListener('click', () => {
      theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(theme === 'dark');
      try { localStorage.setItem('lynvo-theme', theme); } catch {}
    });
    system.addEventListener('change', () => { if (!theme) setTheme(system.matches); });
    document.querySelectorAll('[data-language]').forEach(link => {
      link.addEventListener('click', () => { try { localStorage.setItem('lynvo-language', link.dataset.language); } catch {} });
    });
  });
})();
