import { portfolioImages } from "../data/portfolio-images.js";
export function initGallery() {
  const gallery = document.getElementById("grid"), lightbox = document.getElementById("lb");
  if (!gallery || !lightbox) return;
  let index = 0, visible = [], lastPhoto = null;
  const image = lightbox.querySelector("img"), close = document.getElementById("lbx");
  function filter(value) {
    document.querySelectorAll(".chip").forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.f === value)));
    gallery.querySelectorAll(".pic").forEach((photo) => photo.style.display = value === "all" || photo.dataset.c === value ? "" : "none");
  }
  document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => filter(chip.dataset.f)));
  document.querySelectorAll("[data-go]").forEach((item) => item.addEventListener("click", () => filter(item.dataset.go)));
  function show(next) {
    if (!visible.length || !image) return;
    index = (next + visible.length) % visible.length;
    const photo = visible[index];
    image.src = portfolioImages[photo.dataset.k] || "";
    image.alt = photo.querySelector("img.m")?.alt || "تصویر پرتفولیو";
  }
  function open(photo) {
    lastPhoto = photo;
    visible = [...gallery.querySelectorAll(".pic")].filter((item) => item.style.display !== "none");
    show(visible.indexOf(photo));
    lightbox.classList.add("on");
    lightbox.setAttribute("aria-hidden", "false");
    close?.focus();
  }
  function dismiss() { lightbox.classList.remove("on"); lightbox.setAttribute("aria-hidden", "true"); lastPhoto?.focus(); }
  gallery.querySelectorAll(".pic").forEach((photo) => photo.addEventListener("click", () => open(photo)));
  close?.addEventListener("click", dismiss);
  document.getElementById("lbp")?.addEventListener("click", (event) => { event.stopPropagation(); show(index + 1); });
  document.getElementById("lbn")?.addEventListener("click", (event) => { event.stopPropagation(); show(index - 1); });
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) dismiss(); });
  document.addEventListener("keydown", (event) => {
    if (lightbox.classList.contains("on")) {
      if (event.key === "Escape") { dismiss(); return; }
      if (event.key === "ArrowLeft") { show(index - 1); return; }
      if (event.key === "ArrowRight") { show(index + 1); return; }
      if (event.key === "Tab") {
        const controls = lightbox.querySelectorAll("button"), first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    } else if ((event.key === "Enter" || event.key === " ") && event.target.dataset?.c) {
      event.preventDefault(); open(event.target);
    }
  });
}
