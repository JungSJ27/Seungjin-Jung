// /Front/headerLoader.js — header + cart panel robust boot (idempotent)
(function () {
  // ---------- tiny utils ----------
  const ready = (fn) =>
    document.readyState !== "loading"
      ? fn()
      : document.addEventListener("DOMContentLoaded", fn);

  async function fetchText(url) {
    const res = await fetch(url, { credentials: "same-origin", cache: "no-store" });
    if (!res.ok) throw new Error(res.status + " " + res.statusText);
    return res.text();
  }

  // <head>에 CSS 중복 없이 보장
  function ensureCSS(href) {
    const abs = new URL(href, location.origin).href;
    if ([...document.styleSheets].some(s => s.href === abs)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }

  // keep your partial registry (dev fallback)
  window.PP_PARTIALS = Object.assign(window.PP_PARTIALS || {}, {
    cart: "/front/cartpanel.html",
  });

  // ---------- header height css var ----------
  function setHeaderVar() {
    const h = document.querySelector("body > header, body header")?.offsetHeight || 56;
    document.documentElement.style.setProperty("--header-h", h + "px");
  }
  function wireResizeFontEvents() {
    setHeaderVar();
    window.addEventListener("resize", setHeaderVar, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setHeaderVar).catch(() => {});
    }
    window.addEventListener("load", setHeaderVar, { passive: true });
  }


// ---------- make sure icons are self-owned (FA->SVG) ----------
function hardenHeaderIcons() {
  const si = document.querySelector("header .search-icon");
  if (!si) return;

  // SVG 자식은 이벤트 비활성화, 컨테이너만 활성
  si.querySelectorAll("svg, svg *").forEach(n => n.style.pointerEvents = "none");
  si.style.pointerEvents = "auto";

  // 접근성(역할/탭) 보강
  si.setAttribute("role", "button");
  si.setAttribute("tabindex", "0");
  si.setAttribute("aria-label", "Open search");
}


  // 헤더 HTML과 검색 파일을 동시에 요청한다.
  const root = location.pathname.startsWith('/PublicPixels/') ? '/PublicPixels' : '';
  const searchUrl = root + '/front/search.js';
  function prepareSearch() {
    ensureCSS(root + '/front/search.css');
    return import(searchUrl).catch(error => {
      console.error('Search module failed:', error);
      return null;
    });
  }

  async function bindSearch(moduleReady) {
    const icon = document.querySelector('header .search-icon');
    if (!icon) return;
    const visibility = icon.style.visibility;
    // 버튼 공간은 유지하고 실제 클릭 시점에 바로 포커스할 수 있게 한다.
    icon.style.visibility = 'hidden';
    try {
      const mod = await moduleReady;
      if (!mod) throw new Error('Search module unavailable');
      const ready = await mod.ensureSearchPanel();
      if (ready === false) throw new Error('Missing search controls');
    } catch (error) {
      console.error('Search panel boot failed:', error);
      icon.addEventListener('click', async function retry() {
        try {
          const mod = await import(searchUrl + '?retry=' + Date.now());
          if (await mod.ensureSearchPanel() !== false) {
            icon.removeEventListener('click', retry);
            if (icon.getAttribute('aria-expanded') !== 'true') icon.click();
          }
        } catch (err) { console.error('Search retry failed:', err); }
      });
    } finally {
      icon.style.visibility = visibility;
    }
  }

  // ---------- cart opener (header only; drawer is owned by CartPanel.js) ----------
  function wireCartButton() {
    const bag = document.querySelector("header .shop-toggle");
    if (!bag || bag.dataset.bound) return;
    bag.dataset.bound = "1";

    bag.setAttribute("data-cart-open", "");
    bag.setAttribute("role", "button");
    bag.setAttribute("aria-controls", "cart");

    window.closeCart = window.closeCart || (() => {
      window.dispatchEvent(new CustomEvent("pp:cart:close"));
    });
  }

  // ---------- DEV-ONLY: auto-insert CartPanel.html if missing ----------
  async function ensureCartPartialDev() {
    const hasPanel = document.getElementById("cart") && document.getElementById("cart-backdrop");
    if (hasPanel) return;
    try {
      const url = (window.PP_PARTIALS && window.PP_PARTIALS.cart) || "/front/cartpanel.html";
      const html = await fetchText(url);
      document.body.insertAdjacentHTML("beforeend", html);
       // ★ order fix: #cart 다음에 #cart-backdrop이 오도록 재배치
      const cart = document.getElementById("cart");
      const backdrop = document.getElementById("cart-backdrop");
      if (cart && backdrop && backdrop.previousElementSibling !== cart) {
        cart.after(backdrop);
      }
    } catch (e) {
      console.warn("CartPanel partial not found. Make sure /front/cartpanel.html is present.");
    }
  }

  // ---------- boot panels (CSS 보장 → partial 보장 → 모듈 import → init) ----------
  async function bootPanels() {
    // 1) 스타일 보장 (대소문자: Cart.css)
    ensureCSS("/front/cart.css");

    // 2) 패널 마크업 보장
    await ensureCartPartialDev();

    (function normalizeCartOrder(){
      const cart = document.getElementById("cart");
      const backdrop = document.getElementById("cart-backdrop");
      if (cart && backdrop && backdrop.previousElementSibling !== cart) cart.after(backdrop);
    })();

    // 3) 모듈 import (순서: CartPanel 먼저)
    try {
      const cartMod = await import("/front/cartpanel.js");
      if (cartMod?.ensureCartPanel) cartMod.ensureCartPanel();
    } catch (e) {
      console.error("Cart panel boot failed:", e);
    }

    // (선택) 인보이스 패널도 쓰면 이어서 로드
    try {
      const invMod = await import("/front/invoicepanel.js");
      if (invMod?.ensureInvoicePanel) invMod.ensureInvoicePanel();
    } catch (e) {
      /* optional, ignore if not present */
    }
  }


  async function injectHeader() {
    const searchModule = prepareSearch();
    const anchor = document.querySelector('[data-include="header"]');
    if (anchor && !anchor.querySelector('header') && !document.querySelector('body > header')) {
      const candidates = [root + '/front/header.html','front/header.html','../front/header.html','../../front/header.html'];
      let html, lastErr;
      for (const url of candidates) {
        try { html = await fetchText(url); break; }
        catch (error) { lastErr = error; }
      }
      if (!html) {
        console.error('Header injection failed:', lastErr);
        await bootPanels();
        return;
      }
      anchor.insertAdjacentHTML('afterbegin', html);
    }
    wireResizeFontEvents();
    hardenHeaderIcons();
    const searchReady = bindSearch(searchModule);
    document.dispatchEvent(new CustomEvent('header-loaded'));
    await bootPanels();
    wireCartButton();
    await searchReady;
    window.dispatchEvent(new CustomEvent('header:ready'));
  }

  ready(injectHeader);
})();

import('./mobile-menu.js').catch(error => console.error('Mobile menu:', error));
