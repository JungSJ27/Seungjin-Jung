// /front/favicons.js

(function ensureFavicons() {
  const HEAD = document.head;

  // 파비콘 변경할 때마다 버전 변경
  const VERSION = "2026-12-21";

  const defs = [
    // 기본 파비콘
    { rel:"icon", type:"image/png",  sizes:"16x16",   href:"/front/favicon-16x16.png" },
    { rel:"icon", type:"image/webp", sizes:"32x32",   href:"/front/favicon-32x32.webp" },
    { rel:"icon", type:"image/webp", sizes:"48x48",   href:"/front/favicon-48x48.webp" },
    { rel:"icon", type:"image/webp", sizes:"64x64",   href:"/front/favicon-64x64.webp" },
    { rel:"icon", type:"image/webp", sizes:"128x128", href:"/front/favicon-128x128.webp" },
    { rel:"icon", type:"image/webp", sizes:"192x192", href:"/front/favicon-192x192.webp" },
    { rel:"icon", type:"image/webp", sizes:"256x256", href:"/front/favicon-256x256.webp" },
    { rel:"icon", type:"image/webp", sizes:"512x512", href:"/front/favicon-512.webp" },

    // Android
    { rel:"icon", type:"image/webp", sizes:"192x192", href:"/front/android-chrome-192x192.webp" },
    { rel:"icon", type:"image/webp", sizes:"512x512", href:"/front/android-chrome-512x512.webp" },

    // Apple
    { rel:"apple-touch-icon", sizes:"180x180", href:"/front/apple-touch-icon.webp" },

    // ICO
    { rel:"shortcut icon", href:"/front/favicon.ico" },

    // Manifest
    { rel:"manifest", href:"/front/site.webmanifest" }
  ];

  // 기존 파비콘 제거
  HEAD.querySelectorAll(
    'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"], link[rel="manifest"]'
  ).forEach(el => el.remove());

  // 새로운 파비콘 등록
  defs.forEach(d => {
    const el = document.createElement("link");

    el.rel = d.rel;

    if (d.type) el.type = d.type;
    if (d.sizes) el.setAttribute("sizes", d.sizes);

    const url = new URL(d.href, location.origin);
    url.searchParams.set("v", VERSION);

    el.href = url.href;
    HEAD.appendChild(el);
  });

  // 모바일 설정
  const meta = (name, content) => {
    let m = HEAD.querySelector(`meta[name="${name}"]`);

    if (!m) {
      m = document.createElement("meta");
      m.setAttribute("name", name);
      HEAD.appendChild(m);
    }

    m.setAttribute("content", content);
  };

  meta("theme-color", "#ffffff");
  meta("apple-mobile-web-app-capable", "yes");
  meta("apple-mobile-web-app-status-bar-style", "default");
})();