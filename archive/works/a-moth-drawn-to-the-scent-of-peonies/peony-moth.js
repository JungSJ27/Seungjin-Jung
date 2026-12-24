/* =======================================================
   PAGE INIT
======================================================= */

window.addEventListener("DOMContentLoaded", () => {
  // headerLoader로 헤더가 늦게 들어올 수 있으니 존재 체크
  requestAnimationFrame(() => {
    if (typeof initHeaderScroll === "function") initHeaderScroll();
  });

  // 비디오 초기화
  initVideoPlayback();
});

/* =======================================================
   HEADER SHOW / HIDE  (scroll up = show, scroll down = hide)
======================================================= */

window.addEventListener("load", () => {
  const header =
    document.querySelector("header.pp-header") ||
    document.querySelector(".pp-header") ||
    document.querySelector("header");

  const listToggle = document.querySelector(".list-toggle");
  if (!header) return;

  function applyHidden(isHidden) {
    header.classList.toggle("header-hidden", isHidden);
    if (listToggle) listToggle.classList.toggle("header-hidden", isHidden);
  }

  let lastY = window.scrollY;

  // 첫 로딩 시 상태
  applyHidden(window.scrollY > 10);

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;

      // 맨 위 근처면 항상 보이게
      if (y < 10) {
        applyHidden(false);
        lastY = y;
        return;
      }

      // 스크롤 방향에 따라 토글
      if (y < lastY - 2) applyHidden(false);      // 위로
      else if (y > lastY + 2) applyHidden(true);  // 아래로

      lastY = y;
    },
    { passive: true }
  );
});

// Cloudflare R2 video sources.
function initVideoPlayback() {
  const video = document.querySelector('#peonyVideo');
  const mobile = matchMedia('(max-width: 900px), (pointer: coarse)').matches;
  const vp9 = video.canPlayType('video/webm; codecs="vp9"');
  const videoURLs = {
    mp4: 'https://pub-7ab3678ff1cb45fd9bc95ef16f0d8b39.r2.dev/archive/peony-smelling%20moth/peony.mp4',
    webm: 'https://pub-7ab3678ff1cb45fd9bc95ef16f0d8b39.r2.dev/archive/peony-smelling%20moth/peony.webm'
  };
  const sources = mobile || !vp9 ? ['mp4','webm'] : ['webm','mp4'];
  let source = 0;
  video.muted = true;

  function resume() {
    if (!document.hidden && video.paused && video.src) {
      video.play().catch(() => {
        // If autoplay is blocked, retry on the next user gesture.
      });
    }
  }

  function loadSource() {
    video.src = videoURLs[sources[source]];
    resume();
  }

  video.addEventListener('error', () => {
    if (++source < sources.length) loadSource();
    else {
      video.removeAttribute('src');
      video.load();
    }
  });
  document.addEventListener('visibilitychange', resume);
  document.addEventListener('click', resume, { passive: true });
  window.addEventListener('pageshow', resume);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) resume();
    }).observe(video);
  }
  loadSource();
}
