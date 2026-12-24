// Defer the viewer and model until the visitor approaches the artwork.
const viewer = document.querySelector("model-viewer");
function loadViewer() {
  if (customElements.get("model-viewer")) return;
  import("https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js")
    .catch(() => {
      const retry = document.createElement("button");
      retry.textContent = "Retry loading 3D model";
      retry.onclick = () => { retry.remove(); loadViewer(); };
      viewer.replaceChildren(retry);
    });
}
if (viewer && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    loadViewer();
  }, { rootMargin: "500px 0px" });
  observer.observe(viewer);
} else if (viewer) loadViewer();

/* =======================================================
   HEADER SHOW / HIDE  (scroll up = show, scroll down = hide)
======================================================= */

window.addEventListener("load", () => {
  // headerLoader로 include된 헤더 잡기
  const header =
    document.querySelector("header.pp-header") ||
    document.querySelector(".pp-header") ||
    document.querySelector("header");
  const listToggle = document.querySelector(".list-toggle");

  if (!header) return;

  function applyHidden(isHidden) {
    if (isHidden) {
      header.classList.add("header-hidden");
      if (listToggle) listToggle.classList.add("header-hidden");
    } else {
      header.classList.remove("header-hidden");
      if (listToggle) listToggle.classList.remove("header-hidden");
    }
  }

  let lastY = window.scrollY;

  // 첫 로딩 시 상태
  if (window.scrollY > 10) applyHidden(true);
  else applyHidden(false);

  window.addEventListener("scroll", () => {
    const y = window.scrollY;

    // 맨 위 근처면 항상 보이게
    if (y < 10) {
      applyHidden(false);
      lastY = y;
      return;
    }

    // 스크롤 방향에 따라 토글
    if (y < lastY - 2) {
      // 위로 스크롤 = 보이기
      applyHidden(false);
    } else if (y > lastY + 2) {
      // 아래로 스크롤 = 숨기기
      applyHidden(true);
    }

    lastY = y;
  });
});




// Measure once per frame, including after slow image downloads.
const panel = document.querySelector(".left-panel");
const images = [...panel.querySelectorAll(".image-track img")];
const counter = document.querySelector(".photo-counter");
const mobile = matchMedia("(max-width: 1000px)");
let pending = false;
function updateCounter() {
  pending = false;
  const bounds = panel.getBoundingClientRect();
  let best = 0, index = 0, rect;
  images.forEach((image, i) => {
    const r = image.getBoundingClientRect();
    const overlap = Math.min(r.right, bounds.right) - Math.max(r.left, bounds.left);
    if (overlap > best) {
      best = overlap;
      index = i;
      rect = r;
    }
  });
  if (!rect) return;
  const label = `${index + 1} / ${images.length}`;
  if (counter.textContent !== label) counter.textContent = label;
  if (mobile.matches) {
    counter.style.removeProperty("left");
    counter.style.removeProperty("top");
  } else {
    counter.style.left = Math.min(bounds.right, rect.right) - 16 + "px";
    counter.style.top = rect.bottom - 12 + "px";
  }
}
function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateCounter);
}
panel.addEventListener("scroll", schedule, {passive:true});
window.addEventListener("resize", schedule);
images.forEach(img => img.addEventListener("load", schedule));
if ("ResizeObserver" in window) {
  const observer = new ResizeObserver(schedule);
  observer.observe(panel);
  images.forEach(img => observer.observe(img));
}
schedule();
