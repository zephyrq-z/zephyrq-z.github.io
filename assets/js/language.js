(() => {
  const root = document.documentElement;
  const button = document.getElementById('language');
  const nav = button.closest('nav');
  const title = document.title;
  const key = 'homepage-language';
  const translations = Array.from(document.querySelectorAll('[data-zh]'),
    node => ({ node, en: node.textContent, zh: node.dataset.zh }));

  function render(chinese) {
    root.lang = chinese ? 'zh-CN' : 'en';
    document.title = chinese ? '庄正奇 · 个人主页' : title;
    nav.setAttribute('aria-label', chinese ? '页面导航' : 'Sections');
    for (const { node, en, zh } of translations) node.textContent = chinese ? zh : en;
    button.textContent = chinese ? 'EN' : '中文';
    button.lang = chinese ? 'en' : 'zh-CN';
    button.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到中文');
  }

  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  render(saved === 'zh-CN');
  button.hidden = false;
  button.addEventListener('click', () => {
    const line = nav.getBoundingClientRect().bottom;
    const anchor = scrollY > 0 && Array.from(document.querySelectorAll(
      'article h2, .pub-entry, .experience, article ul'
    )).find(node => node.getBoundingClientRect().bottom > line);
    const before = anchor && anchor.getBoundingClientRect().top;
    render(root.lang === 'en');
    if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - before);
    try { localStorage.setItem(key, root.lang); } catch {}
  });
})();
