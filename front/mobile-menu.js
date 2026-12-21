// Mobile floating navigation — use the same four links as the desktop header.
;(() => {
  function init() {
    // 공통 헤더 한 곳에서만 메뉴를 가져옵니다.
    const nav = document.querySelector('[data-include="header"] header .main-nav')
      || document.querySelector('header .main-nav');
    if (!nav) return false;
    const links = nav.querySelectorAll(':scope > a[href]');
    if (!links.length) return false;
    if (document.querySelector('.sj-float')) return true;

    const root = document.createElement('div');
    root.className = 'sj-float';
    root.innerHTML = `
      <button type="button" class="sj-toggle" aria-controls="sj-links"
        aria-label="Open menu" aria-expanded="false"></button>
      <nav class="sj-links" id="sj-links" aria-label="Mobile navigation" hidden></nav>`;
    const button = root.querySelector('button');
    const panel = root.querySelector('nav');
    // 같은 메뉴 안에 중복된 주소가 있어도 처음 한 번만 추가합니다.
    const seen = new Set();
    for (const link of links) {
      const key = link.href.replace(/\/$/, '');
      if (seen.has(key)) continue;
      seen.add(key);
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.textContent.trim().replace(/^studiolog$/i, 'Studio Log');
      panel.append(a);
    }
    document.body.append(root);
    document.body.classList.add('sj-menu-ready');

    function setOpen(open) {
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    button.addEventListener('click', () => setOpen(panel.hidden));
    panel.addEventListener('click', () => setOpen(false));
    function outside(event) {
      if (!panel.hidden && !root.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        setOpen(false);
        button.focus();
      }
    });
    window.addEventListener('pageshow', () => setOpen(false));
    matchMedia('(max-width: 640px)').addEventListener('change', () => setOpen(false));
    return true;
  }
  if (!init()) {
    const observer = new MutationObserver(() => { if (init()) observer.disconnect(); });
    observer.observe(document.querySelector('[data-include="header"]') || document.documentElement,
      {childList:true, subtree:true});
  }
})();
