import { galleryItems, categoryLabels } from "./gallery-data.js";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

function closeMenu({ restoreFocus = false } = {}) {
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "باز کردن منو");
  navigation?.classList.remove("is-open");
  if (restoreFocus) menuButton?.focus();
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "باز کردن منو" : "بستن منو");
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    closeMenu({ restoreFocus: true });
  }
});

const desktopNavigation = window.matchMedia("(min-width: 621px)");
desktopNavigation.addEventListener?.("change", (event) => {
  if (event.matches) closeMenu();
});

const gallery = document.querySelector("#gallery");
const filters = document.querySelectorAll("[data-filter]");

function createGalleryCard(item) {
  const article = document.createElement("article");
  article.className = item.featured ? "gallery-card gallery-card-large" : "gallery-card";
  article.dataset.category = item.category;
  article.dataset.imageId = item.id;

  const button = document.createElement("button");
  button.className = "photo-button";
  button.type = "button";
  button.setAttribute("aria-label", `نمایش تصویر بزرگ: ${item.title}`);

  const image = document.createElement("img");
  image.src = item.thumbnail;
  image.alt = item.alt;
  image.loading = "lazy";
  image.decoding = "async";

  const openIcon = document.createElement("span");
  openIcon.className = "photo-open";
  openIcon.setAttribute("aria-hidden", "true");
  openIcon.textContent = "↗";

  button.append(image, openIcon);

  const meta = document.createElement("div");
  meta.className = "photo-meta";
  const title = document.createElement("h3");
  title.textContent = item.title;
  const detail = document.createElement("span");
  detail.textContent = `${categoryLabels[item.category]} · ${item.year}`;
  meta.append(title, detail);
  article.append(button, meta);
  return article;
}

if (gallery) {
  const fragment = document.createDocumentFragment();
  galleryItems.forEach((item) => fragment.append(createGalleryCard(item)));
  gallery.append(fragment);
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    filters.forEach((button) => {
      const active = button === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    gallery?.querySelectorAll(".gallery-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector("figcaption");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
let lastFocusedPhoto = null;

gallery?.addEventListener("click", (event) => {
  const button = event.target.closest(".photo-button");
  if (!button || !lightbox || !lightboxImage) return;

  const card = button.closest(".gallery-card");
  const item = galleryItems.find((entry) => entry.id === card?.dataset.imageId);
  if (!item) return;

  lastFocusedPhoto = button;
  lightboxImage.src = item.full;
  lightboxImage.alt = item.alt;
  if (lightboxCaption) lightboxCaption.textContent = item.title;
  lightbox.showModal();
  lightboxClose?.focus();
});

lightboxClose?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener("close", () => {
  if (lightboxImage) lightboxImage.src = "";
  lastFocusedPhoto?.focus();
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
