(() => {
  'use strict';

  // Works even when the shared header is inserted after page initialization.
  let lastY = Math.max(0, window.scrollY);
  function hideHeader(hidden) {
    document.body.classList.toggle('ey-scrolled-down', hidden);
  }
  hideHeader(lastY > 10);
  window.addEventListener('scroll', () => {
    const y = Math.max(0, window.scrollY);
    if (y > 10 && Math.abs(y - lastY) < 3) return;
    hideHeader(y > 10 && y > lastY);
    lastY = y;
  }, { passive: true });

  const strip = document.getElementById('eyTickerInner');
  if (!strip) return;

  const speed = 20; // 패턴 이동 속도 (px/초)
  const image = new Image();
  image.onload = () => {
    const aspect = image.naturalWidth / image.naturalHeight;
    if (!Number.isFinite(aspect) || aspect <= 0) return;

    const resize = () => {
      const height = strip.parentElement.clientHeight;
      if (!height) return;
      const width = Math.max(1, Math.round(height * aspect));
      strip.style.setProperty('--tile', width + 'px');
      strip.style.setProperty('--period', width / speed + 's');
    };

    resize();
    strip.style.backgroundImage = 'url("' + image.src + '")';
    strip.classList.add('is-running');
    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(strip.parentElement);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }
  };
  image.src = 'https://pub-7ab3678ff1cb45fd9bc95ef16f0d8b39.r2.dev/archive/egyptian-yuldong/EY13.webp';
})();
